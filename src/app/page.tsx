"use client";

import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, RefreshCw, Gift, Wrench, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const SERVICE_CARDS = [
  {
    title: "정품 등록",
    icon: ShieldCheck,
    href: "/registration",
    description: "제품을 등록하고 다양한 혜택을 받아보세요.",
  },
  {
    title: "카시트 무상교환",
    icon: RefreshCw,
    href: "/exchange",
    description: "카시트 무상교환을 신청하세요.",
  },
  {
    title: "이벤트",
    icon: Gift,
    href: "/event",
    description: "진행 중인 다양한 이벤트를 확인하세요.",
  },
  {
    title: "AS 접수",
    icon: Wrench,
    href: "/as",
    description: "수리가 필요하신가요? 간편하게 접수하세요.",
  },
];

/* AONE 메인배너 (service.aone.co.kr 기본) */
/* ryan / joie 슬라이드 */
const HERO_SLIDES = [
  {
    id: "ryan",
    desktopImg: "/ryan_main_01.jpg",
    mobileImg: "/ryan_mo_main_01.jpg",
    title: "AONE 고객 서비스",
    desc: ["믿을 수 있는 제품, 신뢰할 수 있는 서비스.", "고객님의 소중한 일상을 위해 든든한 지원을 약속드립니다."],
  },
  {
    id: "joie",
    desktopImg: "/joie_main_01.jpg",
    mobileImg: "/joie_mo_main_01.jpg",
    title: "AONE 고객 서비스",
    desc: ["믿을 수 있는 제품, 신뢰할 수 있는 서비스.", "고객님의 소중한 일상을 위해 든든한 지원을 약속드립니다."],
  },
];

/* AONEWORLD 메인배너 (service.aoneworld.co.kr 전용) */
/*
const HERO_SLIDES = [
  {
    id: "nuna_01",
    desktopImg: "/nuna_main_01.jpg",
    mobileImg: "/nuna_mo_main_01.jpg",
    title: "AONEWORLD 고객 서비스",
    desc: ["믿을 수 있는 제품, 신뢰할 수 있는 서비스.", "고객님의 소중한 일상을 위해 든든한 지원을 약속드립니다."],
  },
  {
    id: "nuna_02",
    desktopImg: "/nuna_main_02.jpg",
    mobileImg: "/nuna_mo_main_02.jpg",
    title: "AONEWORLD 고객 서비스",
    desc: ["믿을 수 있는 제품, 신뢰할 수 있는 서비스.", "고객님의 소중한 일상을 위해 든든한 지원을 약속드립니다."],
  },
  {
    id: "nuna_03",
    desktopImg: "/nuna_main_03.jpg",
    mobileImg: "/nuna_mo_main_03.jpg",
    title: "AONEWORLD 고객 서비스",
    desc: ["믿을 수 있는 제품, 신뢰할 수 있는 서비스.", "고객님의 소중한 일상을 위해 든든한 지원을 약속드립니다."],
  },
];
*/

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setDragOffset(0);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // Autoplay Effect
  useEffect(() => {
    if (isPlaying && !isDragging) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isDragging, nextSlide]);

  // Pointer Events for Swipe
  const onPointerDown = (e: React.PointerEvent) => {
    // Stop autoplay while interacting
    if (timerRef.current) clearInterval(timerRef.current);

    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setDragOffset(0);

    // Capture pointer to ensure we get events even if cursor leaves element
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    // Determine if user is scrolling vertically
    // If scrolling vertically, we shouldn't intervene too much, or we ignore horizontal drag
    // But typically, we lock horizontal drag if it's clearly horizontal.
    // For simplicity, we just track dx. Browser handles "touch-action: pan-y" for vertical scroll.

    setDragOffset(dx);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;

    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);

    const threshold = 60; // 60px threshold
    const containerWidth = containerRef.current?.offsetWidth || 0;

    // If drag is substantial
    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }

    // Reset offset (transition will handle the smooth snap)
    setDragOffset(0);
    dragStartRef.current = null;
  };

  // Prevent link clicks if dragging happened
  const handleLinkClick = (e: React.MouseEvent) => {
    if (Math.abs(dragOffset) > 5) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <PageTransition className="flex flex-col items-center">
      {/* Hero Section */}
      <section
        ref={containerRef}
        className="relative w-full h-[600px] sm:h-[500px] overflow-hidden bg-muted/30 select-none touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        {/* Slides Container */}
        <div
          className={cn(
            "flex h-full w-full transition-transform ease-out",
            isDragging ? "duration-0" : "duration-500"
          )}
          style={{
            transform: `translateX(calc(-${currentSlide * 100}% + ${dragOffset}px))`,
          }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className="relative min-w-full h-full"
            >
              {/* Desktop Image Layer */}
              <div className="hidden sm:block absolute inset-0 w-full h-full z-0">
                <Image
                  src={slide.desktopImg}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                  draggable={false}
                />
              </div>
              {/* Mobile Image Layer */}
              <div className="block sm:hidden absolute inset-0 w-full h-full z-0">
                <Image
                  src={slide.mobileImg}
                  alt={slide.title}
                  fill
                  className="object-cover object-top"
                  priority={index === 0}
                  draggable={false}
                />
              </div>

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/15 z-10" />

              {/* Content Layer */}
              <div className="absolute inset-0 z-20 flex items-center justify-center sm:justify-start">
                <div className="container mx-auto px-4 sm:px-8 h-full flex flex-col justify-end pb-20 sm:justify-center sm:pb-0">
                  <div className="max-w-xl space-y-6 text-center sm:text-left w-full mx-auto sm:mx-0">
                    <h1
                      className="text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-md px-4 sm:px-0 translate-y-0 opacity-100 transition-all duration-700 delay-100"
                    >
                      {slide.title}
                    </h1>
                    <div className="text-base sm:text-lg text-white/90 font-medium space-y-1 drop-shadow-md px-4 sm:px-0">
                      {slide.desc.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                    <div className="pt-4 flex justify-center sm:justify-start">
                      <Link href="/registration" onClick={handleLinkClick}>
                        <Button
                          size="lg"
                          className="rounded-full px-8 shadow-md transition-transform active:scale-95"
                          tabIndex={index === currentSlide ? 0 : -1}
                        >
                          정품 등록하기
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          className="hidden sm:block absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-8 h-8 text-foreground" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Next slide"
        >
          <ChevronRight className="w-8 h-8 text-foreground" />
        </button>

        {/* Bottom Navigation (Dots + Play/Pause) */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3"
          onPointerDown={(e) => e.stopPropagation()} // Prevent dragging when using controls
        >
          <div className="flex gap-2 bg-black/20 backdrop-blur-sm p-1.5 rounded-full">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  index === currentSlide ? "bg-[#8B5E3C] w-6" : "bg-white/70 hover:bg-white"
                )}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide}
              />
            ))}
          </div>
          <button
            onClick={togglePlay}
            className="p-1.5 rounded-full bg-black/20 backdrop-blur-sm text-white/90 hover:bg-black/30 hover:text-white transition-colors"
            aria-label={isPlaying ? "Pause slide show" : "Play slide show"}
          >
            {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </button>
        </div>

      </section>

      {/* Quick Links Grid */}
      <section className="w-full bg-background py-20 border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group relative flex flex-col p-6 rounded-xl border border-border bg-card transition-all hover:shadow-lg hover:-translate-y-1 bg-white"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center text-xs font-medium text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    바로가기 <ArrowRight size={14} className="ml-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full bg-primary/5 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-2xl font-semibold mb-6 text-primary">고객센터 운영 안내</h2>

          <div className="text-base text-muted-foreground/90 space-y-3 leading-relaxed">
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-center">
              <span>고객센터 : 카카오톡 플러스 친구 &apos;에이원베이비&apos; 1:1 상담 진행</span>
              <span className="hidden md:inline text-primary/30">|</span>
              <span>A/S센터 : <a href="tel:031-318-1008" className="font-semibold hover:text-primary transition-colors">031-318-1008</a></span>
            </div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-center">
              <span>상담시간 : 평일 09:00~16:30</span>
              <span className="hidden md:inline text-primary/30">|</span>
              <span>점심식사 11:40~13:00 토요일,일요일, 공휴일 휴무</span>
            </div>
          </div>
        </div>
      </section>
    </PageTransition >
  );
}
