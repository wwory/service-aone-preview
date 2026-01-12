"use client";

import { useState, useRef } from "react";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/Button";
import { ExchangeSearchModal } from "@/components/ExchangeSearchModal";
import { ExchangeApplyForm } from "@/components/ExchangeApplyForm";
import {
    ShieldCheck,
    Calendar,
    Clock,
    Baby,
    Wrench,
    FileText,
    AlertTriangle,
    CheckCircle2,
    Search,
    ChevronDown,
    RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExchangePage() {
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
    const [isApplyOpen, setIsApplyOpen] = useState(false);
    const formRef = useRef<HTMLDivElement>(null);

    const toggleApplyForm = () => {
        setIsApplyOpen(!isApplyOpen);
        if (!isApplyOpen) {
            // Scroll to form after it opens
            setTimeout(() => {
                formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }
    };

    return (
        <PageTransition className="container mx-auto px-4 py-12 max-w-5xl">
            {/* --- Hero Section --- */}
            <section className="text-center mb-16 md:mb-24">
                {/* Logo Lock-up: Split layout for precise centering */}
                {/* Parent container centered, items vertically centered */}
                {/* AONE 기본 로고 (Ryan & Joie) */}
                <div className="flex justify-center items-center select-none mb-8 w-full max-w-3xl mx-auto">

                    {/* Left: Ryan Logo (Width constrained) */}
                    <div className="flex-1 flex justify-end items-center">
                        <img
                            src="/ryan_logo.png"
                            alt="Ryan"
                            className="object-contain w-[100px] sm:w-[135px] h-auto"
                        />
                    </div>

                    {/* Center: Separator */}
                    {/* Fixed margins for gap: Mobile 12px, Desktop 16px */}
                    <div className="bg-[#D8D2CD] w-[1px] shrink-0 h-[14px] sm:h-[18px] mx-[12px] sm:mx-[16px]"></div>

                    {/* Right: Joie Logo (Height constrained) */}
                    <div className="flex-1 flex justify-start items-center">
                        <img
                            src="/joie_logo.png"
                            alt="Joie"
                            className="object-contain h-[30px] sm:h-[42px] w-auto"
                        />
                    </div>
                </div>

                {/* AONEWORLD 전용 로고 (Nuna) */}
                {/* 
                <div className="flex justify-center items-center select-none mb-8 w-full max-w-3xl mx-auto">
                    <img
                        src="/nuna_logo.png"
                        alt="NUNA"
                        className="object-contain h-[30px] sm:h-[40px] w-auto"
                    />
                </div> 
                */}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="w-20 h-20 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center mx-auto mb-6">
                        <RefreshCw size={40} />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
                        카시트 무상교환 서비스
                    </h1>
                    <div className="max-w-2xl mx-auto space-y-4 text-muted-foreground md:text-lg">
                        <p>
                            카시트는 자동차 안전용품으로서 <span className="text-[#8B5E3C] font-semibold">교통사고 시</span><br className="md:hidden" /> 미세한 손상만 있어도<br />
                            안전 성능을 100% 보장하기 어렵습니다.
                        </p>
                        <p>
                            사고 발생 시 아이의 안전을 위하여<br className="md:hidden" /> 무상교환 지원 서비스를 제공합니다.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                        <Button
                            size="lg"
                            className={`h-[48px] min-w-[190px] px-8 text-lg shadow-lg hover:shadow-xl transition-all text-white border-transparent flex items-center justify-center gap-2 ${isApplyOpen
                                ? "bg-[#724C31] hover:bg-[#5d3d28]"
                                : "bg-[#8B5E3C] hover:bg-[#724C31]"
                                }`}
                            onClick={toggleApplyForm}
                        >
                            {isApplyOpen ? "접수 닫기" : "신청 접수하기"}
                            <ChevronDown
                                size={18}
                                className={`transition-transform ${isApplyOpen ? "rotate-180" : ""}`}
                            />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="h-[48px] min-w-[190px] px-8 text-lg flex items-center justify-center gap-2 border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#8B5E3C]/5"
                            onClick={() => setIsSearchModalOpen(true)}
                        >
                            <Search size={18} />
                            신청 조회
                        </Button>
                    </div>
                </motion.div>
            </section>

            {/* --- Application Form Section (Accordion) --- */}
            <AnimatePresence>
                {isApplyOpen && (
                    <motion.section
                        ref={formRef}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="mb-20 overflow-hidden"
                    >
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#8B5E3C]">신청서 작성</h2>
                            <p className="text-muted-foreground">신청서를 작성해주세요.</p>
                        </div>
                        <ExchangeApplyForm />
                    </motion.section>
                )}
            </AnimatePresence>

            {/* --- 4 Checkpoints Section --- */}
            <section className="mb-20">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold flex items-center justify-center gap-2">
                        <CheckCircle2 className="text-[#8B5E3C]" />
                        무상교환 <span className="text-[#8B5E3C]">4가지</span> 체크포인트
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1: Warranty */}
                    <div className="bg-white border border-border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Calendar size={32} />
                        </div>
                        <h3 className="text-4xl font-bold text-[#8B5E3C] mb-2">5 <span className="text-lg font-medium text-gray-500">YEARS</span></h3>
                        <div className="space-y-1">
                            <h4 className="font-bold text-lg">무상교환 보증기간</h4>
                            <p className="text-sm text-muted-foreground pt-2 border-t border-gray-100 mt-2">
                                제품 구입일로부터 5년<br />
                                (사고 시 동일 제품 교환)
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Deadline */}
                    <div className="bg-white border border-border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Clock size={32} />
                        </div>
                        <h3 className="text-4xl font-bold text-[#8B5E3C] mb-2">60 <span className="text-lg font-medium text-gray-500">DAYS</span></h3>
                        <div className="space-y-1">
                            <h4 className="font-bold text-lg">사고 발생 후</h4>
                            <p className="text-sm text-muted-foreground pt-2 border-t border-gray-100 mt-2">
                                사고 발생 후<br />
                                60일 이내 접수
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Accident Condition */}
                    <div className="bg-white border border-border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Baby size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-[#8B5E3C] mb-4 mt-2">충돌 사고 당시</h3>
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground pt-2 border-t border-gray-100 mt-2">
                                제품 장착 및 <b className="text-gray-700">아이 탑승 상태</b><br />
                                교통사고에 의한 손상만 해당<br />
                                <span className="text-xs text-red-400">(차량 자체 결함 제외)</span>
                            </p>
                        </div>
                    </div>

                    {/* Card 4: Repair Cost */}
                    <div className="bg-white border border-border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-[#8B5E3C]/10 text-[#8B5E3C] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Wrench size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-[#8B5E3C] mb-4 mt-2">수리비 적용기준</h3>
                        <div className="space-y-1">
                            <p className="text-sm text-muted-foreground pt-2 border-t border-gray-100 mt-2">
                                자차 수리비가<br />
                                출고가의 1/4 이상일 경우 해당<br />
                                <span className="text-xs text-gray-400">(폐차시 폐차증명서 <br></br>또는 말소등록 사실증명서)</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Required Documents Section --- */}
            <section className="bg-[#8B5E3C]/5 border border-[#8B5E3C]/10 rounded-xl p-8 md:p-10">
                <h2 className="text-xl md:text-2xl font-bold mb-8 flex items-center gap-2">
                    <FileText className="text-[#8B5E3C]" />
                    제출서류 안내
                </h2>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                1
                            </div>
                            <div>
                                <h4 className="font-bold">무상교환 신청서</h4>
                                <p className="text-sm text-muted-foreground">정품등록 후 작성</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                2
                            </div>
                            <div>
                                <h4 className="font-bold">사고사실확인서</h4>
                                <p className="text-sm text-muted-foreground">사고 내용과 접수자 개인정보 확인</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                3
                            </div>
                            <div>
                                <h4 className="font-bold">자녀 탑승 확인서</h4>
                                <p className="text-sm text-muted-foreground">사고 사실과 동승한 자녀 개인정보 확인</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                4
                            </div>
                            <div>
                                <h4 className="font-bold">견적서</h4>
                                <p className="text-sm text-muted-foreground">차량 수리비 견적 모두 포함</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                5
                            </div>
                            <div>
                                <h4 className="font-bold">사고 차량 및 자녀 사진</h4>
                                <p className="text-sm text-muted-foreground">사고 부위, 차량 번호판, 카시트 탑승 사진</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-white border border-[#8B5E3C]/20 flex items-center justify-center shrink-0 text-[#8B5E3C] font-bold">
                                6
                            </div>
                            <div>
                                <h4 className="font-bold">가족관계증명서</h4>
                                <p className="text-sm text-muted-foreground">주민번호 뒷자리 앞 한자리만 표기</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 p-4 bg-white border border-[#8B5E3C]/20 rounded-lg text-sm text-[#8B5E3C] flex items-start gap-3 shadow-sm">
                    <AlertTriangle className="shrink-0 w-5 h-5 mt-0.5" />
                    <div>
                        <p className="font-semibold mb-1">안내사항</p>
                        <p>미비 서류가 있을 경우 신청 시 기재하신 이메일로 안내해 드립니다.</p>
                        <p>접수 후 처리 완료까지는 약 2~3주 정도 소요될 수 있습니다.</p>
                    </div>
                </div>
            </section>

            <ExchangeSearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
            />
        </PageTransition>
    );
}
