"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type FamilyDropdownProps = {
    variant: "header" | "footer" | "mobileMenu";
};

const FAMILY_SITES = [
    {
        name: "에이원 서비스",
        url: "https://service.aone.co.kr/",
        domainKeyword: "aone.co.kr", // Matches service.aone.co.kr
    },
    {
        name: "에이원월드 서비스",
        url: "https://service.aoneworld.co.kr/",
        domainKeyword: "aoneworld", // Matches service.aoneworld.co.kr
    },
];

export function FamilyDropdown({ variant }: FamilyDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentDomain, setCurrentDomain] = useState("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Initial check for domain to set active state
    useEffect(() => {
        if (typeof window !== "undefined") {
            setCurrentDomain(window.location.hostname);
        }
    }, []);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    // Accessibility: Close on Escape
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            window.addEventListener("keydown", handleEsc);
        }
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isOpen]);

    const toggleDropdown = () => setIsOpen(!isOpen);

    // Helper to check if a site is active
    const isActive = (siteKeyword: string) => {
        // Simple includes check as per requirements (aone vs aoneworld)
        // Note: 'aoneworld' check should be specific to avoid matching 'aone' if not careful, 
        // but 'aoneworld' contains 'aone'. 
        // Logic: if current is 'service.aoneworld.co.kr', it has 'aoneworld'.
        // if current is 'service.aone.co.kr', it does NOT have 'aoneworld'.

        if (siteKeyword === "aoneworld") {
            return currentDomain.includes("aoneworld");
        }
        // Fallback for default 'aone.co.kr'
        return !currentDomain.includes("aoneworld");
    };

    // Styling configurations based on variant
    const containerClasses = cn(
        "relative inline-block text-left",
        variant === "mobileMenu" ? "w-full mt-4 border-t border-border/50 pt-4" : ""
    );

    const buttonClasses = cn(
        "flex items-center justify-between gap-2 px-4 py-2 text-sm font-medium transition-colors border rounded-full bg-white hover:bg-gray-50",
        variant === "mobileMenu" ? "w-full h-[52px] rounded-md border-border/40" : "h-10 border-border/60 shadow-sm",
        isOpen ? "ring-2 ring-primary/20 border-primary" : ""
    );

    const dropdownClasses = cn(
        "absolute z-50 w-48 mt-2 origin-top-right bg-white border border-border/60 rounded-xl shadow-lg ring-1 ring-black/5 focus:outline-none overflow-hidden",
        variant === "mobileMenu" ? "w-full static mt-2 shadow-none border-border/40" : "right-0" // Mobile menu pushes content down
    );

    return (
        <div className={containerClasses} ref={dropdownRef}>
            {/* Label for Mobile Menu (Optional, or just part of flow) */}
            {variant === "mobileMenu" && (
                <div className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Family Site
                </div>
            )}

            <button
                type="button"
                onClick={toggleDropdown}
                className={buttonClasses}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <span className="text-foreground/80">에이원 패밀리</span>
                <ChevronDown
                    className={cn(
                        "w-4 h-4 text-muted-foreground transition-transform duration-200",
                        isOpen && "transform rotate-180"
                    )}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={variant === "mobileMenu" ? { height: 0, opacity: 0 } : { opacity: 0, y: -10, scale: 0.95 }}
                        animate={variant === "mobileMenu" ? { height: "auto", opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                        exit={variant === "mobileMenu" ? { height: 0, opacity: 0 } : { opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className={dropdownClasses}
                    >
                        <div className="p-1">
                            {FAMILY_SITES.map((site) => {
                                const active = isActive(site.domainKeyword);
                                return (
                                    <Link
                                        key={site.name}
                                        href={site.url}
                                        className={cn(
                                            "flex items-center justify-between w-full px-4 py-2.5 text-sm rounded-lg transition-colors mb-0.5 last:mb-0",
                                            active
                                                ? "bg-primary text-primary-foreground font-medium"
                                                : "text-foreground/70 hover:bg-muted"
                                        )}
                                        role="menuitem"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <span>{site.name}</span>
                                        {active && <Check className="w-4 h-4" />}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
