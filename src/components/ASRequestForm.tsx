"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextModal } from "@/components/TextModal";
import { Upload } from "lucide-react";

interface CustomerInfo {
    name: string;
    phone: string;
    email: string;
}

interface AddressInfo {
    returnZipcode: string;
    returnAddress: string;
    returnAddressDetail: string;
    sendZipcode: string;
    sendAddress: string;
    sendAddressDetail: string;
}

interface ProductInfo {
    storeType: string;
    storeName: string;
    branchName: string;
    brand: string;
    productName: string;
    productCode: string;
    buyDate: string;
}

interface ASInfo {
    content: string;
    images: File[];
    callbackDate: string;
}

// Dummy store data - can be replaced with API call later
const STORE_DATA: Record<string, Record<string, string[]>> = {
    "온라인": {
        "쿠팡": ["분당점", "강남점"],
        "네이버": ["본점"],
        "자체뫰": ["전체"],
    },
    "백화점": {
        "롯데": ["본점", "잠실점", "영등포점"],
        "현대": ["본점", "판교점", "무역센터점"],
        "신세계": ["본점", "강남점"],
    },
    "대리점": {
        "서울지역": ["강남점", "강북점", "송파점"],
        "경기지역": ["수원점", "성남점", "부천점"],
        "기타지역": ["부산점", "대구점", "광주점"],
    },
    "기타": {
        "직구": ["해당없음"],
    },
};

const PRIVACY_POLICY = `(주)에이원은 서비스 제공을 위해 귀하의 개인정보를 아래와 같이 수집하고자 합니다.

목적
(주)에이원 제품에 대한 온라인 AS

항목
성함, 연락처, 주소, 이메일

보유기간
접수일 기준 1년까지

* 서비스 제공을 위해 필요한 최소한의 개인정보이므로 동의를 해주셔야 서비스를 이용하실 수 있습니다.`;

export function ASRequestForm() {
    const [customer, setCustomer] = useState<CustomerInfo>({ name: "", phone: "", email: "" });
    const [address, setAddress] = useState<AddressInfo>({
        returnZipcode: "", returnAddress: "", returnAddressDetail: "",
        sendZipcode: "", sendAddress: "", sendAddressDetail: ""
    });
    const [product, setProduct] = useState<ProductInfo>({
        storeType: "",
        storeName: "",
        branchName: "",
        brand: "",
        productName: "",
        productCode: "",
        buyDate: ""
    });
    const [asInfo, setASInfo] = useState<ASInfo>({ content: "", images: [], callbackDate: "" });
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
    const [isSameAsReturn, setIsSameAsReturn] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setASInfo(prev => ({ ...prev, images: Array.from(e.target.files!) }));
        }
    };

    const handleStoreTypeChange = (storeType: string) => {
        setProduct(prev => ({
            ...prev,
            storeType,
            storeName: "",
            branchName: ""
        }));
    };

    const handleStoreNameChange = (storeName: string) => {
        setProduct(prev => ({
            ...prev,
            storeName,
            branchName: ""
        }));
    };

    const copySendToReturn = (checked: boolean) => {
        setIsSameAsReturn(checked);
        if (checked) {
            setAddress(prev => ({
                ...prev,
                sendZipcode: prev.returnZipcode,
                sendAddress: prev.returnAddress,
                sendAddressDetail: prev.returnAddressDetail
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const requiredFields = [
            { field: customer.name, name: "고객명" },
            { field: customer.phone, name: "연락처" },
            { field: address.returnZipcode, name: "회수지 우편번호" },
            { field: address.returnAddress, name: "회수지 주소" },
            { field: address.returnAddressDetail, name: "회수지 상세주소" },
            { field: product.productCode, name: "정품코드" },
            { field: asInfo.content, name: "AS 내용" }
        ];

        const missingFields = requiredFields.filter(item => !item.field).map(item => item.name);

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
            console.log("Submitting:", { customer, address, product, asInfo });
            alert("AS 접수가 완료되었습니다!");
        } catch (error) {
            console.error(error);
            alert("접수 중 오류가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Section 1: 고객정보 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">고객정보</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">고객명 <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            required
                            value={customer.name}
                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="이름"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">연락처 <span className="text-red-500">*</span></label>
                        <input
                            type="tel"
                            required
                            value={customer.phone}
                            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="연락처"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2 min-w-0">
                        <label className="text-sm font-medium">이메일</label>
                        <input
                            type="email"
                            value={customer.email}
                            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="이메일 주소"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-3">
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
                        <button
                            type="button"
                            onClick={() => setIsPolicyModalOpen(true)}
                            className="text-xs font-medium text-primary border border-primary/30 bg-primary/5 hover:bg-primary/10 rounded-md px-3 py-2 flex items-center gap-2 transition-colors w-fit ml-8"
                        >
                            <div className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold">?</div>
                            전문보기
                        </button>
                    </div>
                </div>
            </div>

            {/* Section 2: 제품 회수·발송 주소정보 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">제품 회수·발송 주소정보</h3>
                <div className="space-y-6">
                    <div>
                        <label className="text-sm font-medium mb-2 block">회수지 <span className="text-red-500">*</span></label>
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    required
                                    value={address.returnZipcode}
                                    onChange={(e) => setAddress({ ...address, returnZipcode: e.target.value })}
                                    className="w-32 min-w-0 h-[42px] px-4 border border-input rounded-md bg-muted outline-none box-border"
                                    placeholder="우편번호"
                                    readOnly
                                />
                                <Button type="button" variant="outline" className="h-[42px] shrink-0">우편번호 찾기</Button>
                            </div>
                            <input
                                type="text"
                                required
                                value={address.returnAddress}
                                onChange={(e) => setAddress({ ...address, returnAddress: e.target.value })}
                                className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-muted outline-none box-border"
                                placeholder="주소"
                                readOnly
                            />
                            <input
                                type="text"
                                required
                                value={address.returnAddressDetail}
                                onChange={(e) => setAddress({ ...address, returnAddressDetail: e.target.value })}
                                className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                                placeholder="상세주소"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-medium">발송지</label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isSameAsReturn}
                                    onChange={(e) => copySendToReturn(e.target.checked)}
                                    className="w-4 h-4 accent-primary rounded"
                                />
                                <span className="text-xs text-primary">회수지와 동일</span>
                            </label>
                        </div>
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={address.sendZipcode}
                                    onChange={(e) => setAddress({ ...address, sendZipcode: e.target.value })}
                                    className={`w-32 min-w-0 h-[42px] px-4 border border-input rounded-md outline-none box-border ${isSameAsReturn ? 'bg-muted' : 'bg-white'}`}
                                    placeholder="우편번호"
                                    readOnly
                                    disabled={isSameAsReturn}
                                />
                                <Button type="button" variant="outline" className="h-[42px] shrink-0" disabled={isSameAsReturn}>우편번호 찾기</Button>
                            </div>
                            <input
                                type="text"
                                value={address.sendAddress}
                                onChange={(e) => setAddress({ ...address, sendAddress: e.target.value })}
                                className={`w-full min-w-0 h-[42px] px-4 border border-input rounded-md outline-none box-border ${isSameAsReturn ? 'bg-muted' : 'bg-white'}`}
                                placeholder="주소"
                                readOnly
                                disabled={isSameAsReturn}
                            />
                            <input
                                type="text"
                                value={address.sendAddressDetail}
                                onChange={(e) => setAddress({ ...address, sendAddressDetail: e.target.value })}
                                className={`w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border ${isSameAsReturn ? 'bg-muted' : 'bg-white'}`}
                                placeholder="상세주소"
                                disabled={isSameAsReturn}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 3: A/S 제품 정보 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">A/S 제품 정보</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {/* 3-tier cascading store selection */}
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">매장종류</label>
                        <select
                            value={product.storeType}
                            onChange={(e) => handleStoreTypeChange(e.target.value)}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        >
                            <option value="">선택</option>
                            {Object.keys(STORE_DATA).map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">매장명</label>
                        <select
                            value={product.storeName}
                            onChange={(e) => handleStoreNameChange(e.target.value)}
                            disabled={!product.storeType}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border disabled:bg-muted disabled:cursor-not-allowed"
                        >
                            <option value="">선택</option>
                            {product.storeType && Object.keys(STORE_DATA[product.storeType] || {}).map(store => (
                                <option key={store} value={store}>{store}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">지점명</label>
                        <select
                            value={product.branchName}
                            onChange={(e) => setProduct({ ...product, branchName: e.target.value })}
                            disabled={!product.storeName}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border disabled:bg-muted disabled:cursor-not-allowed"
                        >
                            <option value="">선택</option>
                            {product.storeName && (STORE_DATA[product.storeType]?.[product.storeName] || []).map(branch => (
                                <option key={branch} value={branch}>{branch}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">구매일</label>
                        <input
                            type="date"
                            value={product.buyDate}
                            onChange={(e) => setProduct({ ...product, buyDate: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        />
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">브랜드</label>
                        <select
                            value={product.brand}
                            onChange={(e) => setProduct({ ...product, brand: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        >
                            <option value="">선택</option>
                            <option value="ryan">리안 (Ryan)</option>
                            <option value="joie">조이 (Joie)</option>
                        </select>
                    </div>
                    <div className="space-y-2 min-w-0">
                        <label className="text-sm font-medium">제품명</label>
                        <input
                            type="text"
                            value={product.productName}
                            onChange={(e) => setProduct({ ...product, productName: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                            placeholder="제품명"
                        />
                    </div>
                    <div className="md:col-span-2 space-y-2 min-w-0">
                        <label className="text-sm font-medium">정품코드 <span className="text-red-500">*</span></label>
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 min-w-0">
                            <input
                                type="text"
                                required
                                value={product.productCode}
                                onChange={(e) => setProduct({ ...product, productCode: e.target.value })}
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
                </div>
            </div>

            {/* Section 4: A/S 정보 */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm overflow-hidden">
                <h3 className="text-lg font-bold mb-6 pb-3 border-b border-border">A/S 정보</h3>
                <div className="space-y-6">
                    <div>
                        <label className="text-sm font-medium mb-2 block">A/S 내용 <span className="text-red-500">*</span></label>
                        <textarea
                            required
                            value={asInfo.content}
                            onChange={(e) => setASInfo({ ...asInfo, content: e.target.value })}
                            className="w-full min-w-0 px-4 py-3 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none min-h-[120px] box-border"
                            placeholder="AS가 필요한 증상이나 문제를 상세히 적어주세요"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium mb-2 block">이미지 첨부</label>
                        <div className="relative">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="flex items-center gap-2 px-4 py-3 border border-dashed border-border rounded-md bg-muted/20 hover:bg-muted/30 transition-colors">
                                <Upload size={16} className="text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">
                                    {asInfo.images.length > 0
                                        ? `${asInfo.images.length}개 파일 선택됨`
                                        : "파일 선택 (여러 개 가능)"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium mb-2 block">A/S 콜백 예약일자</label>
                        <input
                            type="date"
                            value={asInfo.callbackDate}
                            onChange={(e) => setASInfo({ ...asInfo, callbackDate: e.target.value })}
                            className="w-full min-w-0 h-[42px] px-4 border border-input rounded-md focus:ring-1 focus:ring-primary focus:border-primary outline-none box-border"
                        />
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <div className="bg-white rounded-xl border border-border p-6 md:p-8 shadow-sm">
                <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                >
                    {isSubmitting ? "처리중..." : "AS 접수하기"}
                </Button>
            </div>

            {/* Privacy Policy Modal */}
            <TextModal
                isOpen={isPolicyModalOpen}
                onClose={() => setIsPolicyModalOpen(false)}
                title="개인정보 수집 및 이용 동의"
                content={PRIVACY_POLICY}
            />
        </form>
    );
}
