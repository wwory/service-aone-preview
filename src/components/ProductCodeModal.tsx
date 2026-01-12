"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";

interface ProductCodeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TABS = [
    { id: "ryan", label: "리안 (Ryan)" },
    { id: "joie", label: "조이 (Joie)" },
];

export function ProductCodeModal({ isOpen, onClose }: ProductCodeModalProps) {
    const [activeTab, setActiveTab] = useState("ryan");

    // Escape listener and scroll lock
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

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none p-4"
                    >
                        <div className="bg-background w-full max-w-lg max-h-[85vh] flex flex-col rounded-xl shadow-xl border border-border pointer-events-auto overflow-hidden">

                            {/* Header - Fixed */}
                            <div className="flex-none flex items-center justify-between p-4 border-b border-border bg-background z-10">
                                <h3 className="text-lg font-semibold text-foreground">정품코드 확인 방법</h3>
                                <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Content - Scrollable */}
                            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                                <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} className="mb-6 sticky top-0 bg-background/95 backdrop-blur-sm py-2 z-10" />

                                <div className="flex justify-center">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeTab}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -5 }}
                                            transition={{ duration: 0.2 }}
                                            className="text-center w-full"
                                        >
                                            {activeTab === "ryan" && (
                                                <div>
                                                    <p className="font-semibold text-primary mb-3">리안</p>
                                                    <div className="w-full rounded-lg overflow-hidden border border-border">
                                                        <img
                                                            src="/ryan_genuine_number_check.jpg"
                                                            alt="리안 정품코드 위치"
                                                            className="w-full h-auto block"
                                                        />
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mt-3">프레임 하단 또는 시트 뒷면의 바코드를 확인하세요.</p>
                                                </div>
                                            )}
                                            {activeTab === "joie" && (
                                                <div>
                                                    <p className="font-semibold text-primary mb-3">조이</p>
                                                    <div className="w-full rounded-lg overflow-hidden border border-border">
                                                        <img
                                                            src="/joie_genuine_number_check.jpg"
                                                            alt="조이 정품코드 위치"
                                                            className="w-full h-auto block"
                                                        />
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mt-3">제품 바닥면 또는 후면의 시리얼 넘버를 확인하세요.</p>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Footer - Fixed */}
                            <div className="flex-none p-4 bg-muted/20 flex justify-end border-t border-border">
                                <Button variant="outline" onClick={onClose}>닫기</Button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
