"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/Button";
import { Search, MapPin, Calendar, ArrowRight, X } from "lucide-react";
import { EventHistoryModal } from "@/components/EventHistoryModal";
import { cn } from "@/lib/utils";

// --- Types ---
type EventStatus = "active" | "ended";
type EventType = "online" | "offline" | "fair";
type BrandType = "all" | "ryan" | "joie";

interface EventItem {
    id: number;
    title: string;
    subtitle?: string;
    date: string;
    status: EventStatus;
    type: EventType;
    brand: BrandType;
    image?: string;
    link?: string;
}

// --- Dummy Data ---
const EVENTS: EventItem[] = [
    {
        id: 1,
        title: "리안 브리즈핏 온라인 구매자 포토후기",
        subtitle: "구매 인증하고 사은품 받아가세요!",
        date: "2025.11.01 ~ 2025.12.31",
        status: "active",
        type: "online",
        brand: "ryan",
        image: "/ryan_main_01.jpg" // Using existing image as placeholder
    },
    {
        id: 2,
        title: "조이 카시트 온라인 구매자 포토후기",
        subtitle: "안전의 기준 조이, 후기 이벤트",
        date: "2025.12.01 ~ 2026.01.31",
        status: "active",
        type: "online",
        brand: "joie",
        image: "/joie_main_01.jpg" // Using existing image
    },
    {
        id: 3,
        title: "리안 드림콧 오프라인 구매자 포토후기",
        subtitle: "구매 인증하고 사은품 받아가세요!",
        date: "2025.10.01 ~ 2025.11.30",
        status: "ended",
        type: "offline",
        brand: "ryan",
        image: "/ryan_mo_main_01.jpg"
    },
    {
        id: 4,
        title: "제 45회 베페 베이비페어 참가",
        subtitle: "코엑스 A홀에서 만나요",
        date: "2025.02.15 ~ 2025.02.18",
        status: "ended",
        type: "fair",
        brand: "all",
    },
    {
        id: 5,
        title: "조이 '아이스핀360 메쉬 시그니처' 런칭 기념 특가",
        subtitle: "공식몰 단독 혜택",
        date: "2025.01.01 ~ 2025.01.31",
        status: "active",
        type: "online",
        brand: "joie",
    },
    {
        id: 6,
        title: "AONE 서비스센터 방문 고객 이벤트",
        subtitle: "무상 점검 서비스 제공",
        date: "2025.03.01 ~ 2025.03.31",
        status: "active",
        type: "offline",
        brand: "all",
    }
];

// --- Components ---

const StatusBadge = ({ status }: { status: EventStatus }) => {
    return (
        <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border",
            status === "active"
                ? "bg-[#8B5E3C] text-white border-[#8B5E3C]"
                : "bg-muted text-muted-foreground border-border"
        )}>
            {status === "active" ? "진행중" : "종료"}
        </span>
    );
};

export default function EventPage() {
    // --- State ---
    const [activeTab, setActiveTab] = useState<EventType | "all">("all");
    const [selectedBrand, setSelectedBrand] = useState<BrandType>("all");
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    // --- Filter Logic ---
    const filteredEvents = EVENTS.filter(event => {
        // 1. Filter by Type
        const typeMatch = activeTab === "all" || event.type === activeTab;

        // 2. Filter by Brand
        // If event brand is 'all', it matches any selected brand filter (usually).
        // Or strictly: if selectedBrand is 'ryan', does 'all' brand event show?
        // User request: "선택 시 해당 브랜드 이벤트만 노출".
        // Interpretation: 'all' brand events (like general AONE events) should ideally show for everyone,
        // OR only match when 'all' filter is selected.
        // Let's go with: if selectedBrand !== 'all' and event.brand === 'all', keep it?
        // Let's implement strict brand matching for 'ryan'/'joie', but include 'all' events as common?
        // Actually simplest is strict: brand match OR brand is 'all' (universal event).
        const brandMatch = selectedBrand === "all" || event.brand === selectedBrand || event.brand === "all";

        return typeMatch && brandMatch;
    });

    // --- Handlers ---
    const handleCardClick = (link?: string) => {
        if (link) {
            window.location.href = link;
        } else {
            // Use a custom toast or simple alert for now per request "알럿/토스트 중 택1"
            // We'll use a browser alert styled as notification if we had one, but standard alert is safe.
            alert("준비중인 이벤트 상세페이지입니다.");
        }
    };

    return (
        <PageTransition className="container mx-auto px-4 py-12 max-w-6xl min-h-screen">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 text-[#8B5E3C]">이벤트</h1>
                <p className="text-muted-foreground text-lg">AONE의 즐거운 소식과 혜택을 만나보세요.</p>
            </div>

            {/* Filter Section */}
            <div className="flex flex-col items-center gap-8 mb-16">

                {/* Level 1: Tabs (Type) */}
                {/* Level 1: Tabs (Type) */}
                <div className="w-full max-w-lg mx-auto">
                    {/* Mobile Wrapper: Flex col, center items */}
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 p-1.5 bg-[#F5F1EE] rounded-[24px] sm:rounded-full">

                        {/* 'All' Tab - Full width or centered on row 1 for mobile */}
                        <button
                            onClick={() => setActiveTab("all")}
                            className={cn(
                                "px-6 py-2 rounded-full text-[13px] sm:text-sm font-medium transition-all duration-300 ease-out whitespace-nowrap",
                                // Mobile: somewhat larger or distinct? No, request says "Same style". 
                                // Layout: Mobile it is row 1.
                                activeTab === "all"
                                    ? "bg-[#8B5E3C] text-white shadow-sm"
                                    : "bg-transparent text-[#8B5E3C] hover:bg-[#8B5E3C]/10"
                            )}
                        >
                            전체보기
                        </button>

                        {/* Other Tabs - Row 2 for mobile, inline for desktop */}
                        <div className="flex justify-center gap-1.5 sm:gap-2 sm:contents">
                            {[
                                { id: "online", label: "온라인" },
                                { id: "offline", label: "오프라인 매장" },
                                { id: "fair", label: "전시회·베이비페어" }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={cn(
                                        "px-3 py-2 sm:px-4 sm:py-2 rounded-full text-[12px] sm:text-sm font-medium transition-all duration-300 ease-out whitespace-nowrap",
                                        activeTab === tab.id
                                            ? "bg-[#8B5E3C] text-white shadow-sm"
                                            : "bg-transparent text-[#8B5E3C] hover:bg-[#8B5E3C]/10"
                                    )}
                                    style={{
                                        letterSpacing: tab.id === "fair" ? "-0.5px" : "normal"
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Level 2: Brand Filter */}
                {/* [AONE] 브랜드 선택: 전체 / 리안(Ryan) / 조이(Joie) */}
                <div className="flex items-center gap-3 bg-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-border/60 shadow-sm mt-3 sm:mt-0 overflow-x-auto max-w-[90vw] sm:max-w-none no-scrollbar">
                    <span className="text-sm font-semibold text-muted-foreground mr-1 sm:mr-2 shrink-0">브랜드</span>
                    <div className="flex items-center gap-3 shrink-0">
                        {[
                            { id: "all", label: "전체" },
                            { id: "ryan", label: "리안 (Ryan)" },
                            { id: "joie", label: "조이 (Joie)" }
                        ].map((brand) => (
                            <label key={brand.id} className="flex items-center gap-2 cursor-pointer group select-none">
                                <div className={cn(
                                    "w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0",
                                    selectedBrand === brand.id
                                        ? "border-[#8B5E3C] bg-[#8B5E3C]"
                                        : "border-muted-foreground/40 group-hover:border-[#8B5E3C]/50"
                                )}>
                                    {selectedBrand === brand.id && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                    )}
                                </div>
                                <span className={cn(
                                    "text-sm transition-colors whitespace-nowrap",
                                    selectedBrand === brand.id ? "text-[#8B5E3C] font-semibold" : "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    {brand.label}
                                </span>
                                {/* Hidden radio for semantic correctness */}
                                <input
                                    type="radio"
                                    name="brandFilter"
                                    className="hidden"
                                    checked={selectedBrand === brand.id}
                                    onChange={() => setSelectedBrand(brand.id as any)}
                                />
                            </label>
                        ))}
                    </div>
                </div>

                {/* [AONEWORLD] 브랜드 선택: 전체 / 뉴나(NUNA) */}
                {/* 
                <div className="flex items-center gap-3 bg-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-border/60 shadow-sm mt-3 sm:mt-0 overflow-x-auto max-w-[90vw] sm:max-w-none no-scrollbar">
                    <span className="text-sm font-semibold text-muted-foreground mr-1 sm:mr-2 shrink-0">브랜드</span>
                    <div className="flex items-center gap-3 shrink-0">
                        {[
                            { id: "all", label: "전체" },
                            { id: "nuna", label: "뉴나 (NUNA)" }
                        ].map((brand) => (
                            <label key={brand.id} className="flex items-center gap-2 cursor-pointer group select-none">
                                <div className={cn(
                                    "w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0",
                                    selectedBrand === brand.id
                                        ? "border-[#8B5E3C] bg-[#8B5E3C]"
                                        : "border-muted-foreground/40 group-hover:border-[#8B5E3C]/50"
                                )}>
                                    {selectedBrand === brand.id && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                    )}
                                </div>
                                <span className={cn(
                                    "text-sm transition-colors whitespace-nowrap",
                                    selectedBrand === brand.id ? "text-[#8B5E3C] font-semibold" : "text-muted-foreground group-hover:text-foreground"
                                )}>
                                    {brand.label}
                                </span>
                                <input
                                    type="radio"
                                    name="brandFilter"
                                    className="hidden"
                                    checked={selectedBrand === brand.id}
                                    onChange={() => setSelectedBrand(brand.id as any)}
                                />
                            </label>
                        ))}
                    </div>
                </div> 
                */}
            </div>

            {/* Event Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[300px]">
                <AnimatePresence mode="popLayout">
                    {filteredEvents.length > 0 ? (
                        filteredEvents.map((event) => (
                            <motion.div
                                layout
                                key={event.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.1 } }}
                                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                                onClick={() => handleCardClick(event.link)}
                                className={cn(
                                    "group bg-white rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col h-full",
                                    event.status === "ended" && "opacity-70 grayscale-[0.5]"
                                )}
                            >
                                {/* Thumbnail */}
                                <div className="relative aspect-video w-full bg-muted overflow-hidden">
                                    {event.image ? (
                                        <Image
                                            src={event.image}
                                            alt={event.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-muted/50">
                                            <div className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center mb-2">
                                                <Calendar size={20} />
                                            </div>
                                            <span className="text-xs font-medium">이미지 준비중</span>
                                        </div>
                                    )}
                                    <div className="absolute top-3 left-3">
                                        <StatusBadge status={event.status} />
                                    </div>
                                    {/* [AONE] 카드 브랜드 뱃지: RYAN / JOIE */}
                                    {event.brand !== 'all' && (
                                        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-white font-medium uppercase tracking-wider">
                                            {event.brand}
                                        </div>
                                    )}

                                    {/* [AONEWORLD] 카드 브랜드 뱃지: NUNA 고정 */}
                                    {/* 
                                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-white font-medium uppercase tracking-wider">
                                        NUNA
                                    </div> 
                                    */}
                                </div>

                                {/* Content */}
                                <div className="p-5 flex-1 flex flex-col">
                                    <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-[#8B5E3C] transition-colors line-clamp-2">
                                        {event.title}
                                    </h3>
                                    {event.subtitle && (
                                        <p className="text-sm text-muted-foreground mb-4 line-clamp-1 h-5">
                                            {event.subtitle}
                                        </p>
                                    )}

                                    <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                                        <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {event.date}
                                        </span>
                                        {event.status === "active" && (
                                            <div className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center group-hover:bg-[#8B5E3C] group-hover:text-white transition-colors">
                                                <ArrowRight size={16} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-1 md:col-span-2 lg:col-span-3 py-20 text-center"
                        >
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                                <Search size={32} />
                            </div>
                            <h3 className="text-lg font-semibold mb-1">진행중인 이벤트가 없습니다.</h3>
                            <p className="text-muted-foreground">다른 검색 조건을 선택해보세요.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Entry History Lookup Button */}
            <div className="mt-12 flex justify-center">
                <Button
                    onClick={() => setIsHistoryModalOpen(true)}
                    variant="outline"
                    className="h-[48px] min-w-[190px] text-base font-medium border-border hover:bg-muted/50 rounded-full"
                >
                    응모내역 조회
                </Button>
            </div>

            <EventHistoryModal
                isOpen={isHistoryModalOpen}
                onClose={() => setIsHistoryModalOpen(false)}
            />
        </PageTransition>
    );
}
