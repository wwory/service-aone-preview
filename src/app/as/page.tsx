"use client";

import { useState } from "react";
import Image from "next/image";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/Button";
import { ImageModal } from "@/components/ImageModal";
import { ASRequestForm } from "@/components/ASRequestForm";
import { ASHistoryModal } from "@/components/ASHistoryModal";
import { ToolCase } from "lucide-react";

export default function ASPage() {
    const [isServiceAreaModalOpen, setIsServiceAreaModalOpen] = useState(false);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    return (
        <PageTransition className="flex flex-col">
            {/* Hero Banner Section */}
            <section className="relative w-full h-[500px] overflow-hidden bg-muted/30">
                {/* [AONE] AS접수 Hero 이미지 */}
                {/* Desktop */}
                <div className="hidden sm:block absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/AS_image.jpg"
                        alt="AS 접수"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                </div>
                {/* Mobile */}
                <div className="block sm:hidden absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/AS_image_mo.jpg"
                        alt="AS 접수"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>

                {/* [AONEWORLD] AS접수 Hero 이미지 (AONE 대신 사용) */}
                {/* Desktop */}
                {/* 
                <div className="hidden sm:block absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/aoneworld_AS_image.jpg"
                        alt="AS 접수"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                </div> 
                */}
                {/* Mobile */}
                {/* 
                <div className="block sm:hidden absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/aoneworld_AS_image_mo.jpg"
                        alt="AS 접수"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div> 
                */}

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 z-10" />

                {/* Content Layer */}
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="container mx-auto px-4 text-center">
                        <div className="max-w-2xl mx-auto space-y-6">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center mx-auto mb-6">
                                <ToolCase size={40} />
                            </div>
                            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                                AS 접수
                            </h1>
                            <p className="text-white/90 md:text-lg drop-shadow-md">
                                고객 서비스가 필요하신가요?<br />
                                아래 양식을 작성하여 AS를 신청해 주세요.
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => setIsServiceAreaModalOpen(true)}
                                    className="bg-white/90 hover:bg-white border-white text-foreground min-w-[180px] h-[48px] shadow-lg"
                                >
                                    AS 방문 지역 확인
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={() => setIsHistoryModalOpen(true)}
                                    className="bg-white/90 hover:bg-white border-white text-foreground min-w-[180px] h-[48px] shadow-lg"
                                >
                                    AS 내역 조회
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AS Request Form */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <ASRequestForm />
            </div>

            {/* Service Area Image Modal */}
            <ImageModal
                isOpen={isServiceAreaModalOpen}
                onClose={() => setIsServiceAreaModalOpen(false)}
                imageSrc="/1100_AS.jpg"
                imageAlt="AS 방문 지역 안내"
            />

            {/* AS History Lookup Modal */}
            <ASHistoryModal
                isOpen={isHistoryModalOpen}
                onClose={() => setIsHistoryModalOpen(false)}
            />
        </PageTransition>
    );
}
