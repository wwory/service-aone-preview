"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EventHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface EntryData {
    eventName: string;
    entryDate: string;
    status: string; // e.g. "접수완료", "당첨", "미당첨"
}

export function EventHistoryModal({ isOpen, onClose }: EventHistoryModalProps) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<EntryData[] | null>(null);

    // Escape key and scroll lock
    useEffect(() => {
        if (!isOpen) return;
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEsc);
        return () => {
            document.body.style.overflow = "unset";
            window.removeEventListener("keydown", handleEsc);
        };
    }, [isOpen, onClose]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation (Matches existing Registration Search Modal rules)
        if (!name.trim()) {
            alert("이름을 입력해주세요.");
            return;
        }
        if (!phone.trim()) {
            alert("휴대폰 번호를 입력해주세요.");
            return;
        }
        // Simple numeric check for phone
        if (!/^\d+$/.test(phone)) {
            alert("휴대폰 번호는 숫자만 입력해주세요.");
            return;
        }

        setIsLoading(true);
        // Mock API Call
        try {
            // Emulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));

            // Mock Data
            // Logic: if phone ends in "0000", return 0 results. Else return mock results.
            if (phone.endsWith("0000")) {
                setResults([]);
            } else {
                setResults([
                    { eventName: "리안 브리즈핏 포토후기", entryDate: "2024.12.15", status: "접수완료" },
                    { eventName: "조이 카시트 무상교환 이벤트", entryDate: "2024.10.05", status: "당첨" }
                ]);
            }
        } catch (error) {
            console.error(error);
            alert("조회 중 오류가 발생했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.24, ease: "easeOut" }}
                            className="bg-white w-full max-w-2xl rounded-xl shadow-xl border border-border pointer-events-auto overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-5 border-b border-border bg-white sticky top-0">
                                <h3 className="text-xl font-bold text-foreground">응모내역 조회</h3>
                                <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1">
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 overflow-y-auto">
                                {/* Search Form */}
                                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-8 bg-muted/20 p-6 rounded-lg">
                                    <div className="flex-1 space-y-1">
                                        <label className="text-sm font-medium">이름</label>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                            placeholder="이름 입력"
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
                                        />
                                    </div>
                                    <div className="flex flex-col justify-end">
                                        <Button type="submit" disabled={isLoading} className="w-full md:w-auto min-w-[100px] bg-[#8B5E3C] hover:bg-[#724C31] text-white">
                                            {isLoading ? "조회중..." : "조회"}
                                        </Button>
                                    </div>
                                </form>

                                {/* Results */}
                                {results && (
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-lg">조회 결과 <span className="text-primary">{results.length}</span>건</h4>
                                        {results.length > 0 ? (
                                            <div className="overflow-x-auto border border-border rounded-lg">
                                                <table className="w-full text-sm text-left">
                                                    <thead className="bg-muted/50 text-muted-foreground font-medium">
                                                        <tr>
                                                            <th className="px-4 py-3">이벤트명</th>
                                                            <th className="px-4 py-3 text-center">응모일자</th>
                                                            <th className="px-4 py-3 text-center">상태</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-border">
                                                        {results.map((item, idx) => (
                                                            <tr key={idx} className="hover:bg-muted/10">
                                                                <td className="px-4 py-3 font-medium">{item.eventName}</td>
                                                                <td className="px-4 py-3 text-center text-muted-foreground">{item.entryDate}</td>
                                                                <td className="px-4 py-3 text-center">
                                                                    <span className={
                                                                        `inline-flex items-center px-2 py-0.5 rounded text-xs font-medium 
                                                                        ${item.status === "당첨" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`
                                                                    }>
                                                                        {item.status}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        ) : (
                                            <div className="text-center py-10 text-muted-foreground bg-muted/10 rounded-lg">
                                                조회된 응모 내역이 없습니다.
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
