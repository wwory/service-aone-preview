import { FamilyDropdown } from "./FamilyDropdown";

export function Footer() {
    return (
        <footer className="border-t border-border bg-white py-12">
            <div className="container mx-auto px-4 sm:px-8">
                <div className="flex flex-col xl:flex-row xl:items-start items-center gap-8 xl:gap-0 justify-between">
                    {/* Left: Company Info & Logo */}
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8 w-full xl:w-auto">
                        {/* Logo - Left */}
                        <div className="flex-none">
                            {/* AONE 로고 (service.aone.co.kr 기본) */}
                            <img
                                src="/aone_logo_gray.png"
                                alt="AONE Logo"
                                className="h-7 w-auto md:h-8 opacity-80"
                            />
                            {/* AONEWORLD 로고 (service.aoneworld.co.kr 전용) */}
                            {/* <img
                            src="/aoneworld_logo_gray.png"
                            alt="AONEWORLD Logo"
                            className="h-7 w-auto md:h-8 opacity-80"
                        /> */}
                        </div>

                        {/* Company Info - Right */}
                        <div className="flex-1 text-xs text-muted-foreground space-y-1.5 leading-relaxed text-center md:text-left">
                            <p>
                                ㈜에이원 대표 : 이의환 <span className="mx-1 text-border">|</span> 대표번호 : <a href="tel:1800-8561" className="hover:text-foreground transition-colors">1800-8561</a>
                            </p>
                            <p>
                                주소 : 서울 강남구 도산대로55길 48, aone청담 4층 <span className="hidden md:inline mx-1 text-border">|</span> <br className="md:hidden" />
                                사업자 등록번호 : 201-86-18451
                            </p>
                            <p>
                                통신판매업신고번호 : 제 2010-서울중구-1686
                            </p>
                            <p className="pt-2 font-medium">Copyright ⓒ aone. All rights reserved.</p>
                        </div>
                    </div>

                    {/* Right: Family Dropdown */}
                    <div className="flex-none w-full md:w-auto flex justify-center md:justify-end xl:mt-0">
                        <FamilyDropdown variant="footer" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
