"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ExchangeSearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface ExchangeData {
    requestId: string;
    name: string;
    product: string;
    status: string;
    requestDate: string;
}

export function ExchangeSearchModal({ isOpen, onClose }: ExchangeSearchModalProps) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<ExchangeData[] | null>(null);

    // Escape key and scroll lock
    useEffect(() => {
        if (!isOpen) return;
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEsc);

        // Auto-focus first input when modal opens
        const timer = setTimeout(() => {
            const firstInput = document.querySelector<HTMLInputElement>('#exchange-search-name');
            if (firstInput) firstInput.focus();
        }, 100);

        return () => {
            document.body.style.overflow = "unset";
            window.removeEventListener("keydown", handleEsc);
            clearTimeout(timer);
        };
    }, [isOpen, onClose]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch(`/api/exchange/lookup?name=${name}&phone=${phone}`);

            // Check if response is JSON
            const contentType = res.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                // Got HTML or other non-JSON response (likely a 404 or error page)
                const text = await res.text();
                console.error('Expected JSON but got:', text.substring(0, 100));
                setResults([]);
                return;
            }

            const data = await res.json();

            if (data.success) {
                setResults(data.data);
            } else {
                // API returned error
                console.error('API error:', data.message);
                setResults([]);
            }
        } catch (error) {
            console.error('Lookup error:', error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm"
                    />
                    <div className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.24, ease: "easeOut" }}
                            className="bg-white w-full max-w-2xl rounded-xl shadow-xl border border-border pointer-events-auto overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-border bg-white sticky top-0">
                                <h3 className="text-xl font-bold text-foreground">신청 조회</h3>
                                <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto">
                                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-8 bg-muted/20 p-6 rounded-lg">
                                    <div className="flex-1 space-y-1">
                                        <label className="text-sm font-medium">이름</label>
                                        <input
                                            id="exchange-search-name"
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                            placeholder="이름 입력"
                                            required
                                        />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <label className="text-sm font-medium">연락처</label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                            placeholder="휴대폰 번호 입력 (-없이)"
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-col justify-end">
                                        <Button type="submit" disabled={isLoading} className="w-full md:w-auto min-w-[100px]">
                                            {isLoading ? "조회중..." : "조회"}
                                        </Button>
                                    </div>
                                </form>

                                {results && (
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-lg">조회 결과 <span className="text-primary">{results.length}</span>건</h4>
                                        {results.length > 0 ? (
                                            <div className="overflow-x-auto border border-border rounded-lg">
                                                <table className="w-full text-sm text-left">
                                                    <thead className="bg-muted/50 text-muted-foreground font-medium">
                                                        <tr>
                                                            <th className="px-4 py-3">접수번호</th>
                                                            <th className="px-4 py-3">신청자명</th>
                                                            <th className="px-4 py-3">제품명</th>
                                                            <th className="px-4 py-3">상태</th>
                                                            <th className="px-4 py-3">접수일</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-border">
                                                        {results.map((item, idx) => (
                                                            <tr key={idx} className="hover:bg-muted/10">
                                                                <td className="px-4 py-3 font-mono">{item.requestId}</td>
                                                                <td className="px-4 py-3">{item.name}</td>
                                                                <td className="px-4 py-3">{item.product}</td>
                                                                <td className="px-4 py-3">
                                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                                                        {item.status}
                                                                    </span>
                                                                </td>
                                                                <td className="px-4 py-3 text-muted-foreground">{item.requestDate}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        ) : (
                                            <div className="text-center py-10 text-muted-foreground bg-muted/10 rounded-lg">
                                                조회된 무상교환 신청 내역이 없습니다.
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
