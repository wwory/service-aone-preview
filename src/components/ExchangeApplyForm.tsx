"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Upload, CheckCircle } from "lucide-react";

interface ApplicantInfo {
    name: string;
    email: string;
    phone: string;
    mobile: string;
    zipcode: string;
    address: string;
    addressDetail: string;
    childAge: string;
    childGender: string;
    relationship: string;
}

interface CarSeatInfo {
    brand: string;
    purchaseDate: string;
    purchasePlace: string;
    productCode: string;
}

interface AccidentInfo {
    carNumber: string;
    carModel: string;
    accidentDate: string;
    insuranceHolder: string;
    driver: string;
    relationToInsurer: string;
    accidentLocation: string;
    repairCost: string;
    accidentDetails: string;
}

interface FileUploads {
    accidentReport: File | null;
    childConfirmation: File | null;
    estimate: File | null;
    accidentPhotos: File | null;
    familyDocument: File | null;
    insurancePayment: File | null;
    carRegistration: File | null;
}

export function ExchangeApplyForm() {
    const [applicant, setApplicant] = useState<ApplicantInfo>({
        name: "", email: "", phone: "", mobile: "", zipcode: "", address: "", addressDetail: "",
        childAge: "", childGender: "", relationship: ""
    });

    const [carSeat, setCarSeat] = useState<CarSeatInfo>({
        brand: "", purchaseDate: "", purchasePlace: "", productCode: ""
    });

    const [accident, setAccident] = useState<AccidentInfo>({
        carNumber: "", carModel: "", accidentDate: "", insuranceHolder: "", driver: "",
        relationToInsurer: "", accidentLocation: "", repairCost: "", accidentDetails: ""
    });

    const [files, setFiles] = useState<FileUploads>({
        accidentReport: null, childConfirmation: null, estimate: null, accidentPhotos: null,
        familyDocument: null, insurancePayment: null, carRegistration: null
    });

    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFileChange = (field: keyof FileUploads) => (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFiles(prev => ({ ...prev, [field]: e.target.files![0] }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const requiredApplicant = [
            { field: applicant.name, name: "성명" },
            { field: applicant.phone, name: "전화번호" },
            { field: applicant.mobile, name: "휴대폰번호" },
            { field: applicant.zipcode, name: "우편번호" },
            { field: applicant.address, name: "주소" },
            { field: applicant.addressDetail, name: "상세주소" },
            { field: applicant.childAge, name: "탑승자녀 나이" },
            { field: applicant.childGender, name: "탑승자녀 성별" },
            { field: applicant.relationship, name: "신청자와의 관계" }
        ];

        const requiredCarSeat = [
            { field: carSeat.brand, name: "브랜드" },
            { field: carSeat.purchaseDate, name: "구입일" },
            { field: carSeat.purchasePlace, name: "구입처" },
            { field: carSeat.productCode, name: "정품코드" }
        ];

        const requiredAccident = [
            { field: accident.carNumber, name: "사고차번호" },
            { field: accident.carModel, name: "차종" },
            { field: accident.accidentDate, name: "사고일시" },
            { field: accident.insuranceHolder, name: "보험가입자" },
            { field: accident.driver, name: "운전자" },
            { field: accident.relationToInsurer, name: "보험가입자와의 관계" },
            { field: accident.accidentLocation, name: "사고장소" },
            { field: accident.repairCost, name: "차량수리비" },
            { field: accident.accidentDetails, name: "사고내용" }
        ];

        const missingFields = [
            ...requiredApplicant,
            ...requiredCarSeat,
            ...requiredAccident
        ].filter(item => !item.field).map(item => item.name);

        if (missingFields.length > 0) {
            alert(`필수 항목을 입력해주세요: ${missingFields.join(", ")}`);
            return;
        }

        if (!agreedToPrivacy) {
            alert("개인정보 수집·이용에 동의해주세요.");
            return;
        }

        setIsSubmitting(true);
        try {
            // TODO: API call
            console.log("Submitting:", { applicant, carSeat, accident, files });
            alert("신청이 접수되었습니다!");
        } catch (error) {
            console.error(error);
            alert("신청 중 오류가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section A: 신청자 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">신청자</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">성명 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={applicant.name}
                            onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="성명"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">E-MAIL</label>
                        <input
                            type="email"
                            value={applicant.email}
                            onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="E-MAIL"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">전화번호 <span className="text-red-500">*</span></label>
                        <input
                            type="tel"
                            required
                            value={applicant.phone}
                            onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="전화번호"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">휴대폰번호 <span className="text-red-500">*</span></label>
                        <input
                            type="tel"
                            required
                            value={applicant.mobile}
                            onChange={(e) => setApplicant({ ...applicant, mobile: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="휴대폰번호"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium">주소 <span className="text-red-500">*</span></label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                required
                                value={applicant.zipcode}
                                onChange={(e) => setApplicant({ ...applicant, zipcode: e.target.value })}
                                className="w-32 px-4 py-2 border border-input rounded-md bg-muted outline-none"
                                placeholder="우편번호"
                                readOnly
                            />
                            <Button type="button" variant="outline" size="sm">우편번호 찾기</Button>
                        </div>
                        <input
                            type="text"
                            required
                            value={applicant.address}
                            onChange={(e) => setApplicant({ ...applicant, address: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md bg-muted outline-none"
                            placeholder="주소"
                            readOnly
                        />
                        <input
                            type="text"
                            required
                            value={applicant.addressDetail}
                            onChange={(e) => setApplicant({ ...applicant, addressDetail: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="상세주소"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">탑승자녀 나이 <span className="text-red-500">*</span></label>
                        <select
                            required
                            value={applicant.childAge}
                            onChange={(e) => setApplicant({ ...applicant, childAge: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        >
                            <option value="">선택</option>
                            {Array.from({ length: 13 }, (_, i) => (
                                <option key={i} value={`만 ${i}세`}>만 {i}세 (생후 {i * 12}개월 ~ {(i + 1) * 12 - 1}개월)</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">탑승자녀 성별 <span className="text-red-500">*</span></label>
                        <select
                            required
                            value={applicant.childGender}
                            onChange={(e) => setApplicant({ ...applicant, childGender: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        >
                            <option value="">선택</option>
                            <option value="남">남</option>
                            <option value="여">여</option>
                        </select>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium">신청자와의 관계 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={applicant.relationship}
                            onChange={(e) => setApplicant({ ...applicant, relationship: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="신청자와의 관계"
                        />
                    </div>
                </div>
            </div>

            {/* Section B: 카시트 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">카시트</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">브랜드 <span className="text-red-500">*</span></label>
                        <select
                            required
                            value={carSeat.brand}
                            onChange={(e) => setCarSeat({ ...carSeat, brand: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        >
                            <option value="">선택</option>
                            <option value="ryan">리안 (Ryan)</option>
                            <option value="joie">조이 (Joie)</option>
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">정품코드 <span className="text-red-500">*</span></label>
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 min-w-0">
                            <input
                                type="text"
                                required
                                value={carSeat.productCode}
                                onChange={(e) => setCarSeat({ ...carSeat, productCode: e.target.value })}
                                className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                                placeholder="정품코드"
                            />
                            <button
                                type="button"
                                onClick={() => alert("준비중")}
                                className="w-full md:w-auto shrink-0 h-[42px] px-4 flex items-center justify-center leading-none border border-input rounded-md bg-white hover:bg-muted/50 text-sm font-medium transition-colors outline-none focus:ring-1 focus:ring-primary focus:border-primary whitespace-nowrap"
                            >
                                정품등록확인
                            </button>
                        </div>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">구입일 <span className="text-red-500">*</span></label>
                        <input
                            type="date"
                            required
                            value={carSeat.purchaseDate}
                            onChange={(e) => setCarSeat({ ...carSeat, purchaseDate: e.target.value })}
                            className="w-full min-w-0 max-w-full h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">구입처 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={carSeat.purchasePlace}
                            onChange={(e) => setCarSeat({ ...carSeat, purchasePlace: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="구입처"
                        />
                    </div>
                </div>
            </div>

            {/* Section C: 사고사항 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">사고사항</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">사고차번호 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.carNumber}
                            onChange={(e) => setAccident({ ...accident, carNumber: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="사고차번호"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">차종 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.carModel}
                            onChange={(e) => setAccident({ ...accident, carModel: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="차종"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">사고일시 <span className="text-red-500">*</span></label>
                        <input
                            type="datetime-local"
                            required
                            value={accident.accidentDate}
                            onChange={(e) => setAccident({ ...accident, accidentDate: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">보험가입자 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.insuranceHolder}
                            onChange={(e) => setAccident({ ...accident, insuranceHolder: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="보험가입자"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">운전자 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.driver}
                            onChange={(e) => setAccident({ ...accident, driver: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="운전자"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">보험가입자와의 관계 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.relationToInsurer}
                            onChange={(e) => setAccident({ ...accident, relationToInsurer: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="보험가입자와의 관계"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium">사고장소 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={accident.accidentLocation}
                            onChange={(e) => setAccident({ ...accident, accidentLocation: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="사고장소"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">차량수리비 <span className="text-red-500">*</span></label>
                        <input
                            type="number"
                            required
                            value={accident.repairCost}
                            onChange={(e) => setAccident({ ...accident, repairCost: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none"
                            placeholder="차량수리비"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-sm font-medium">사고내용 <span className="text-red-500">*</span></label>
                        <textarea
                            required
                            value={accident.accidentDetails}
                            onChange={(e) => setAccident({ ...accident, accidentDetails: e.target.value })}
                            className="w-full px-4 py-2 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none min-h-[120px]"
                            placeholder="사고내용"
                        />
                    </div>
                </div>
            </div>

            {/* Section D: 첨부파일 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">첨부파일</h3>
                <div className="space-y-4">
                    {[
                        { key: "accidentReport" as keyof FileUploads, label: "사고사실확인서 또는 사고 접수서" },
                        { key: "childConfirmation" as keyof FileUploads, label: "자녀 탑승 확인서" },
                        { key: "estimate" as keyof FileUploads, label: "견적서" },
                        { key: "accidentPhotos" as keyof FileUploads, label: "사고 차량 & 카시트 탑승 사진" },
                        { key: "familyDocument" as keyof FileUploads, label: "가족 관계 증명서" },
                        { key: "insurancePayment" as keyof FileUploads, label: "보험금 지급 내역서" },
                        { key: "carRegistration" as keyof FileUploads, label: "자동차 등록증 서류" }
                    ].map((item) => (
                        <div key={item.key} className="flex items-center gap-4">
                            <label className="text-sm font-medium min-w-[200px]">{item.label}</label>
                            <div className="flex-1 relative">
                                <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={handleFileChange(item.key)}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                                <div className="flex items-center gap-2 px-4 py-2 border border-dashed border-border rounded-md bg-muted/20 hover:bg-muted/30 transition-colors">
                                    <Upload size={16} className="text-muted-foreground" />
                                    <span className="text-sm text-muted-foreground">
                                        {files[item.key] ? files[item.key]!.name : "파일 선택"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Privacy Agreement & Submit */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm space-y-6">
                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        required
                        checked={agreedToPrivacy}
                        onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                        className="w-5 h-5 accent-primary rounded"
                    />
                    <span className="text-sm text-muted-foreground">
                        [필수] 개인정보 수집 및 이용에 동의합니다.
                    </span>
                </label>

                <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-[#8B5E3C] hover:bg-[#724C31] text-white"
                >
                    {isSubmitting ? "처리중..." : "무상 교환 신청"}
                </Button>
            </div>
        </form>
    );
}
