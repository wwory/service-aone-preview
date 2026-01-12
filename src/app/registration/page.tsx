"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/Button";
import { ProductCodeModal } from "@/components/ProductCodeModal";
import { RegistrationSearchModal } from "@/components/RegistrationSearchModal";
import { Gift, Ticket, RotateCw, Wrench, ChevronDown, CheckCircle, Upload, FileText, Lock, ChevronRight, ShieldCheck } from "lucide-react";

// --- Consts ---
const BENEFITS = [
    { icon: Gift, title: "이벤트 혜택", desc: "다양한 이벤트 참여 기회" },
    { icon: Ticket, title: "10% 할인 쿠폰", desc: "브랜드몰 구매 시 사용 가능" },
    { icon: RotateCw, title: "카시트 무상 교환", desc: "사고 발생 시 새 제품 교환" },
    { icon: Wrench, title: "AS 무상 보증", desc: "1년 무상 AS 서비스 제공" },
];

const FAQS = [
    { q: "정품등록은 언제 해야 하나요?", a: "구매일로부터 30일 이내에 등록해주시는 것을 권장합니다." },
    { q: "정품코드를 찾을 수 없습니다.", a: "제품별로 정품코드 위치가 다릅니다. '정품코드 확인 방법' 버튼을 눌러 위치를 확인해주세요." },
    { q: "중고 제품도 등록 가능한가요?", a: "최초 구매자 기준으로 1회만 등록 가능하며, 중고 거래 시 혜택 승계는 제한될 수 있습니다." },
];

export default function RegistrationPage() {
    // --- State ---
    const [isProductCodeModalOpen, setIsProductCodeModalOpen] = useState(false);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    // Stepper State
    const [step, setStep] = useState(1); // 1: Verify, 2: Info, 3: Success
    const [isVerified, setIsVerified] = useState(false);

    // Form Data
    const [verifyData, setVerifyData] = useState({ brand: "", code: "" });
    const [formData, setFormData] = useState({
        name: "",
        phone1: "010", phone2: "", phone3: "",
        storeType: "", storeName: "", branchName: "",
        buyDate: "", price: "", product: "",
        agree: false
    });
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // --- Handlers ---

    // Step 1: Verification
    const handleVerify = async () => {
        if (!verifyData.brand || !verifyData.code) {
            alert("브랜드와 정품코드를 모두 입력해주세요.");
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch('/api/registration/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(verifyData)
            });
            const data = await res.json();

            if (data.success && data.valid) {
                setIsVerified(true);
                // alert("정품인증이 완료되었습니다. 다음 단계로 진행합니다.");
                setStep(2);
            } else {
                alert(data.message || "인증에 실패했습니다.");
                setIsVerified(false);
            }
        } catch (error) {
            console.error(error);
            alert("인증 중 오류가 발생했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    // File Upload
    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            // Mock upload call
            const formData = new FormData();
            formData.append('file', e.target.files[0]);
            try {
                await fetch('/api/upload', { method: 'POST', body: formData });
            } catch (err) {
                console.error(err);
            }
        }
    };

    // Step 2: Submit Registration
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const payload = { ...verifyData, ...formData };
            await fetch('/api/registration', {
                method: 'POST',
                body: JSON.stringify(payload)
            });
            setStep(3);
            window.scrollTo(0, 0);
        } catch (err) {
            console.error(err);
            alert("등록 중 오류가 발생했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <PageTransition className="flex flex-col">
            {/* Hero Banner Section */}
            <section className="relative w-full h-[500px] overflow-hidden bg-muted/30">
                {/* [AONE] 정품등록 Hero 이미지 */}
                {/* Desktop */}
                <div className="hidden sm:block absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/genuine_image.jpg"
                        alt="정품 등록"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                </div>
                {/* Mobile */}
                <div className="block sm:hidden absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/genuine_image_mo.jpg"
                        alt="정품 등록"
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>

                {/* [AONEWORLD] 정품등록 Hero 이미지 (AONE 대신 사용) */}
                {/* Desktop */}
                {/* 
                <div className="hidden sm:block absolute inset-0 w-full h-full z-0">
                    <Image
                        src="/aoneworld_genuine_image.jpg"
                        alt="정품 등록"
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
                        src="/aoneworld_genuine_image_mo.jpg"
                        alt="정품 등록"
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
                        <div className="max-w-2xl mx-auto space-y-4">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center mx-auto mb-6">
                                <ShieldCheck size={40} />
                            </div>
                            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">
                                정품 등록
                            </h1>
                            <p className="text-white/90 md:text-lg drop-shadow-md px-4">
                                정품 등록을 통해 AONE만의 특별한 멤버십 서비스를 경험해보세요.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 max-w-4xl">

                {/* --- Guide Section (Always Visible) --- */}
                <section className="mb-16 space-y-12">
                    <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
                        <div className="flex flex-col md:flex-row gap-8 items-center justify-between mb-10">
                            <div className="space-y-4 text-center md:text-left">
                                <h2 className="text-2xl font-bold">정품등록 안내</h2>
                                <p className="text-muted-foreground">정품 등록 고객님만을 위한<br />AONE의 특별한 4가지 혜택을 확인하세요.</p>
                                <div className="flex gap-3 justify-center md:justify-start pt-2">
                                    <Button size="lg" onClick={() => document.getElementById('registration-stepper')?.scrollIntoView({ behavior: 'smooth' })}>
                                        정품등록하기
                                    </Button>
                                    <Button size="lg" variant="outline" onClick={() => setIsSearchModalOpen(true)}>
                                        정품등록조회
                                    </Button>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {BENEFITS.map((b, i) => (
                                    <div key={i} className="bg-muted/30 p-4 rounded-lg flex flex-col items-center text-center w-36 md:w-40 border border-border/50">
                                        <b.icon className="text-primary mb-2" size={24} />
                                        <h4 className="font-semibold text-sm mb-1">{b.title}</h4>
                                        <p className="text-xs text-muted-foreground">{b.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-border pt-8">
                            <h3 className="font-semibold mb-4 text-lg">정품등록 FAQ</h3>
                            <div className="space-y-3">
                                {FAQS.map((faq, i) => (
                                    <details key={i} className="group bg-muted/10 rounded-lg open:bg-muted/20 transition-colors">
                                        <summary className="flex items-center justify-between p-4 cursor-pointer font-medium list-none">
                                            <span>Q. {faq.q}</span>
                                            <ChevronDown className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform" />
                                        </summary>
                                        <div className="px-4 pb-4 text-sm text-muted-foreground pl-8">
                                            A. {faq.a}
                                        </div>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- Stepper UI --- */}
                <div id="registration-stepper" className="max-w-3xl mx-auto mb-8">
                    <div className="flex items-center justify-between relative px-4">
                        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-muted -z-10" />
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`relative flex flex-col items-center gap-2 bg-background px-2 ${step >= s ? "text-primary" : "text-muted-foreground"}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-2 ${step >= s ? "bg-primary text-primary-foreground border-primary" : "bg-white border-muted text-muted-foreground"}`}>
                                    {step > s ? <CheckCircle size={20} /> : s}
                                </div>
                                <span className="text-xs font-semibold whitespace-nowrap">
                                    {s === 1 && "정품코드 인증"}
                                    {s === 2 && "구매 정보 입력"}
                                    {s === 3 && "정품등록 완료"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Stepper Content --- */}
                <div className="relative overflow-hidden min-h-[400px]">
                    <AnimatePresence mode="wait">

                        {/* Step 1: Verification */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.25 }}
                                className="bg-white border border-border rounded-xl p-8 md:p-10 shadow-sm"
                            >
                                <h2 className="text-xl font-bold border-l-4 border-primary pl-4 mb-6">정품코드 인증</h2>
                                <div className="grid gap-6 max-w-lg mx-auto py-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">브랜드 <span className="text-red-500">*</span></label>
                                        <select
                                            className="w-full px-4 py-3 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                                            value={verifyData.brand}
                                            onChange={(e) => setVerifyData({ ...verifyData, brand: e.target.value })}
                                        >
                                            <option value="">브랜드를 선택해주세요</option>
                                            <option value="ryan">리안 (Ryan)</option>
                                            <option value="joie">조이 (Joie)</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">정품코드 <span className="text-red-500">*</span></label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                className="flex-1 px-4 py-3 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none uppercase font-mono"
                                                placeholder="정품코드를 입력하세요"
                                                value={verifyData.code}
                                                onChange={(e) => setVerifyData({ ...verifyData, code: e.target.value.toUpperCase() })}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setIsProductCodeModalOpen(true)}
                                            className="text-xs font-medium text-primary border border-primary/30 bg-primary/5 hover:bg-primary/10 rounded-md px-3 py-2 flex items-center gap-2 mt-2 transition-colors w-fit"
                                        >
                                            <div className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold">?</div>
                                            정품코드 확인 방법
                                        </button>
                                    </div>

                                    <Button
                                        size="lg"
                                        className="w-full mt-4"
                                        onClick={handleVerify}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? "인증 중..." : "정품인증하기"}
                                    </Button>

                                    <div className="text-center text-xs text-muted-foreground bg-muted/20 p-4 rounded-lg">
                                        <p>정품코드가 인증되어야 다음 단계로 진행하실 수 있습니다.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Information Form */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.25 }}
                                className="bg-white border border-border rounded-xl p-8 md:p-10 shadow-sm"
                            >
                                <div className="flex items-center justify-between mb-8 border-b border-border pb-4">
                                    <h2 className="text-xl font-bold border-l-4 border-primary pl-4">구매 정보 입력</h2>
                                    <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                                        <CheckCircle size={14} />
                                        <span className="font-medium">정품코드 인증완료</span>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">이름 <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary outline-none"
                                                value={formData.name}
                                                onChange={(e) => handleFormChange("name", e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">연락처 <span className="text-red-500">*</span></label>
                                            <div className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] gap-2">
                                                <select
                                                    className="w-24 px-2 py-2 border border-input rounded-md bg-white outline-none focus:border-primary"
                                                    value={formData.phone1}
                                                    onChange={(e) => handleFormChange("phone1", e.target.value)}
                                                >
                                                    <option>010</option>
                                                    <option>011</option>
                                                </select>
                                                <input
                                                    type="tel" required maxLength={4}
                                                    className="w-full min-w-0 px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary outline-none"
                                                    value={formData.phone2}
                                                    onChange={(e) => handleFormChange("phone2", e.target.value)}
                                                />
                                                <input
                                                    type="tel" required maxLength={4}
                                                    className="w-full min-w-0 px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary outline-none"
                                                    value={formData.phone3}
                                                    onChange={(e) => handleFormChange("phone3", e.target.value)}
                                                />
                                            </div>
                                        </div>

                                        {/* Purchase Info */}
                                        <div className="md:col-span-2 grid md:grid-cols-3 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">구매처 구분 <span className="text-red-500">*</span></label>
                                                <select
                                                    required
                                                    className="w-full px-4 py-2 border border-input rounded-md bg-white outline-none focus:border-primary"
                                                    value={formData.storeType}
                                                    onChange={(e) => handleFormChange("storeType", e.target.value)}
                                                >
                                                    <option value="">선택</option>
                                                    <option value="online">온라인</option>
                                                    <option value="offline">오프라인</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">매장명 <span className="text-red-500">*</span></label>
                                                <select
                                                    required
                                                    className="w-full px-4 py-2 border border-input rounded-md bg-white outline-none focus:border-primary"
                                                    value={formData.storeName}
                                                    onChange={(e) => handleFormChange("storeName", e.target.value)}
                                                >
                                                    <option value="">선택</option>
                                                    <option value="store_a">공식 스토어</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">지점명</label>
                                                <select
                                                    className="w-full px-4 py-2 border border-input rounded-md bg-white outline-none focus:border-primary"
                                                    value={formData.branchName}
                                                    onChange={(e) => handleFormChange("branchName", e.target.value)}
                                                >
                                                    <option value="">선택 (해당없음)</option>
                                                    <option value="main">본점</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">구매날짜 <span className="text-red-500">*</span></label>
                                            <input
                                                type="date" required
                                                className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary outline-none"
                                                value={formData.buyDate}
                                                onChange={(e) => handleFormChange("buyDate", e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">구매금액 <span className="text-red-500">*</span></label>
                                            <input
                                                type="number" required
                                                className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary outline-none"
                                                placeholder="숫자만 입력"
                                                value={formData.price}
                                                onChange={(e) => handleFormChange("price", e.target.value)}
                                            />
                                        </div>

                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-sm font-medium">구매제품 <span className="text-red-500">*</span></label>
                                            <select
                                                required
                                                className="w-full px-4 py-2 border border-input rounded-md bg-white outline-none focus:border-primary"
                                                value={formData.product}
                                                onChange={(e) => handleFormChange("product", e.target.value)}
                                            >
                                                <option value="">제품을 선택해주세요</option>
                                                <option value="prod1">리안 솔로 2024</option>
                                                <option value="prod2">조이 스핀 360</option>
                                            </select>
                                        </div>

                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-sm font-medium">구매영수증 첨부</label>
                                            <div className="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/5 transition-colors relative">
                                                <input
                                                    type="file"
                                                    accept="image/*,.pdf"
                                                    onChange={handleFileChange}
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                />
                                                {file ? (
                                                    <div className="flex items-center gap-2 text-primary font-medium">
                                                        <FileText size={20} />
                                                        {file.name}
                                                    </div>
                                                ) : (
                                                    <>
                                                        <Upload className="text-muted-foreground mb-2" size={24} />
                                                        <p className="text-sm text-foreground font-medium">클릭하거나 파일을 드래그하여 업로드</p>
                                                        <p className="text-xs text-muted-foreground mt-1">최대 5MB, JPG/PNG/PDF 가능</p>
                                                    </>
                                                )}
                                            </div>
                                        </div>

                                        <div className="md:col-span-2 pt-4 border-t border-border">
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <input
                                                    type="checkbox" required
                                                    className="w-5 h-5 accent-primary rounded"
                                                    checked={formData.agree}
                                                    onChange={(e) => handleFormChange("agree", e.target.checked)}
                                                />
                                                <span className="text-sm text-muted-foreground">
                                                    [필수] 개인정보 수집 및 이용에 동의합니다.
                                                </span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="pt-6 flex gap-3">
                                        <Button type="button" variant="outline" onClick={() => setStep(1)}>이전</Button>
                                        <Button type="submit" size="lg" className="flex-1" disabled={isLoading}>
                                            {isLoading ? "처리중..." : "정품등록 완료"}
                                        </Button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 3: Completion */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-16 text-center bg-white border border-border rounded-xl p-8"
                            >
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle size={40} />
                                </div>
                                <h2 className="text-2xl font-bold mb-3">정품 등록이 완료되었습니다!</h2>
                                <p className="text-muted-foreground mb-10 max-w-md mx-auto">
                                    에이원의 제품을 선택해 주셔서 감사합니다.
                                </p>
                                <div className="flex gap-4">
                                    <Button variant="outline" onClick={() => window.location.href = '/'}>메인으로</Button>
                                    <Button onClick={() => setIsSearchModalOpen(true)}>정품등록조회</Button>
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>

                    {/* Lock Overlay for Future Steps if user tries to jump (Optional visualization, though navigation is linear) */}
                </div>
            </div>

            <ProductCodeModal
                isOpen={isProductCodeModalOpen}
                onClose={() => setIsProductCodeModalOpen(false)}
            />

            <RegistrationSearchModal
                isOpen={isSearchModalOpen}
                onClose={() => setIsSearchModalOpen(false)}
            />
        </PageTransition>
    );
}
