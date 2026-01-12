"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface TextModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: string;
}

export function TextModal({ isOpen, onClose, title, content }: TextModalProps) {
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
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
                    />
                    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="relative bg-white rounded-xl shadow-2xl border border-border pointer-events-auto max-w-2xl max-h-[80vh] w-full overflow-hidden"
                        >
                            <div className="flex items-center justify-between p-5 border-b border-border bg-white sticky top-0">
                                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                                <button
                                    onClick={onClose}
                                    aria-label="Close modal"
                                    className="text-muted-foreground hover:text-foreground p-1"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
                                <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                                    {content}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
