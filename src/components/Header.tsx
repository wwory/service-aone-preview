"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck, RefreshCw, Gift, Wrench } from "lucide-react";
import { FamilyDropdown } from "./FamilyDropdown";

// Updated navItems with specific icons
const navItems = [
    { name: "정품등록", href: "/registration", icon: ShieldCheck },
    { name: "카시트 무상교환", href: "/exchange", icon: RefreshCw },
    { name: "이벤트", href: "/event", icon: Gift },
    { name: "AS 접수", href: "/as", icon: Wrench },
];

export function Header() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Toggle menu handler
    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    // Close menu handler
    const closeMenu = () => setIsMobileMenuOpen(false);

    // Close on ESC key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") closeMenu();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobileMenuOpen]);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8 relative z-50 bg-background/0">
                {/* Left: Logo */}
                <div className="flex justify-start">
                    <Link href="/" className="flex items-center gap-1" onClick={closeMenu}>
                        {/* AONE 로고 (service.aone.co.kr 기본) */}
                        <Image
                            src="/aone_logo_color.png"
                            alt="AONE"
                            width={90}
                            height={28}
                            className="h-7 w-auto object-contain"
                            priority
                        />
                        {/* AONEWORLD 로고 (service.aoneworld.co.kr 전용) */}
                        {/* <Image
                            src="/aoneworld_logo_color.png"
                            alt="AONEWORLD"
                            width={90}
                            height={28}
                            className="h-7 w-auto object-contain"
                            priority
                        /> */}
                        <span className="text-lg text-muted-foreground font-normal tracking-tight pt-0.5">Service</span>
                    </Link>
                </div>

                {/* Center: Desktop GNB */}
                {/* Hidden on md and below, visible on lg and up if needed, or stick to md breakpoint */}
                {/* Existing code used hidden md:flex. md is 768px. */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary",
                                pathname === item.href ? "text-primary font-semibold" : "text-muted-foreground"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Right: Family Dropdown & Mobile Toggle */}
                <div className="flex items-center gap-4 justify-end min-w-[44px]">
                    {/* Desktop Family Dropdown */}
                    <div className="hidden md:block">
                        <FamilyDropdown variant="header" />
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden flex items-center justify-center w-[44px] h-[44px] text-foreground focus:outline-none"
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop - keeping interaction local to menu but closing on outside click */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeMenu}
                            className="fixed inset-0 top-[64px] bg-black/20 z-40 md:hidden"
                        />

                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="absolute top-[64px] left-0 w-full bg-background border-b border-border/40 overflow-hidden shadow-lg md:hidden z-50 max-h-[calc(100vh-64px)] overflow-y-auto"
                        >
                            <nav className="flex flex-col p-4 bg-background">
                                {navItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={closeMenu}
                                            className={cn(
                                                "flex items-center gap-3 h-[52px] px-2 rounded-md transition-colors",
                                                "hover:bg-muted/40 active:bg-muted/60",
                                                pathname === item.href ? "text-primary font-medium bg-muted/20" : "text-foreground"
                                            )}
                                        >
                                            <Icon className="w-5 h-5 opacity-70" />
                                            <span className="text-base">{item.name}</span>
                                        </Link>
                                    );
                                })}

                                {/* Mobile Family Dropdown */}
                                <div className="mt-2">
                                    <FamilyDropdown variant="mobileMenu" />
                                </div>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
