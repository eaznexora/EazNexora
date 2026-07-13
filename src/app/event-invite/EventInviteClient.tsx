"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Cormorant, Cormorant_Garamond, Inter, Cinzel } from "next/font/google";

const cormorantPrimary = Cormorant({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif-primary",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif-garamond",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cinzel",
});

function CountdownTimer({ targetDate, cinzelClass }: { targetDate: string; cinzelClass: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
        expired: false,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (timeLeft.expired) return null;

  const pad = (n: number) => String(n).padStart(2, "0");
  const units = [
    { label: "Days",    value: pad(timeLeft.days) },
    { label: "Hours",   value: pad(timeLeft.hours) },
    { label: "Minutes", value: pad(timeLeft.minutes) },
    { label: "Seconds", value: pad(timeLeft.seconds) },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
      className="flex flex-col items-center gap-2 mt-6 w-full"
    >
      {/* Ornamental header */}
      <div className="flex items-center gap-2.5 w-full max-w-[260px] sm:max-w-xs">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#B89047]/50" />
        <span className={`${cinzelClass} text-[#8F7144] text-[9px] sm:text-[10px] tracking-[0.45em] uppercase font-semibold whitespace-nowrap`}>
          Event Begins In
        </span>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#B89047]/50" />
      </div>

      {/* Timer boxes */}
      <div className="flex items-end gap-2 sm:gap-3">
        {units.map(({ label, value }, i) => (
          <div key={label} className="flex items-end gap-2 sm:gap-3">
            <div className="flex flex-col items-center">
              <div className="bg-[#1C1A17]/85 border border-[#B89047]/35 rounded-xl px-2.5 sm:px-4 py-2.5 sm:py-3 min-w-[46px] sm:min-w-[58px] flex items-center justify-center backdrop-blur-sm shadow-lg">
                <span className={`${cinzelClass} text-xl sm:text-2xl font-bold text-[#C5A880] leading-none tabular-nums`}>
                  {value}
                </span>
              </div>
              <span className={`${cinzelClass} text-[7px] sm:text-[8px] uppercase tracking-[0.4em] text-[#8F7144]/80 mt-2 font-semibold`}>{label}</span>
            </div>
            {i < units.length - 1 && (
              <span className={`${cinzelClass} text-[#B89047]/40 text-base sm:text-lg font-light pb-5`}>:</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function EventInviteClient() {
  const [isMounted, setIsMounted] = useState(false);
  const [isCubeEntered, setIsCubeEntered] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Track scroll position of the inner scrollable container for parallax
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const s = scrollContainerRef.current.scrollTop;
      setScrollOffset(s);
    }
  };

  // Parallax offset: background drifts softly at 10% of scroll speed
  const bgParallaxY = -scrollOffset * 0.1;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 22 } },
  };

  const cardRevealVariants = {
    hidden: { opacity: 0, y: 35 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring" as const, 
        stiffness: 80, 
        damping: 18,
        duration: 0.8
      }
    }
  };

  return (
    <div className={`min-h-screen w-full relative overflow-hidden flex items-center justify-center p-0 md:p-6 lg:p-12 bg-white ${inter.variable} ${cormorantPrimary.variable} ${cormorantGaramond.variable} ${cinzel.variable} font-sans`}>
      
      {/* 1. Mobile Background Image (Full screen with parallax scroll overflow) */}
      <img 
        src="/bg-mobile.png" 
        alt="Mobile Background" 
        style={{ transform: `translateY(${bgParallaxY}px)`, transition: "transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
        className="absolute inset-x-0 top-0 w-full h-[calc(100%+120px)] object-cover pointer-events-none select-none z-0 block min-[1500px]:hidden" 
      />

      {/* 2. Desktop Background Image (Full screen with parallax scroll overflow) */}
      <img 
        src="/bg2.png" 
        alt="Desktop Background" 
        style={{ transform: `translateY(${bgParallaxY}px)`, transition: "transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
        className="absolute inset-x-0 top-0 w-full h-[calc(100%+120px)] object-cover pointer-events-none select-none z-0 hidden min-[1500px]:block" 
      />

      {/* 3. Top-Left Curtain/Pillar Container */}
      <div className="absolute top-0 left-0 z-20 w-[40%] sm:w-[35%] md:w-[28%] max-w-[380px] pointer-events-none select-none">
        <img 
          src="/Corner.png" 
          alt="Top Left Corner Asset" 
          className="w-full h-auto object-contain object-left-top" 
        />
      </div>

      {/* 4. Bottom-Right Cloth/Cube Container */}
      <div className="absolute bottom-0 right-0 z-20 w-[40%] sm:w-[35%] md:w-[28%] max-w-[380px] pointer-events-none select-none">
        <div className="relative w-full h-full">
          {/* Cloth (Kapda) */}
          <img 
            src="/Kapda1.png" 
            alt="Bottom Right Cloth Asset" 
            className="w-full h-auto object-contain object-right-bottom relative z-10" 
          />
          {/* Cube placed above the cloth */}
          <div className="absolute right-[8%] bottom-[12%] z-20 w-[75%] pointer-events-none">
            {isMounted && (
              <motion.img 
                src="/Cube.png" 
                alt="Bottom Right Cube Asset" 
                className={`w-full h-auto object-contain${isCubeEntered ? " cube-float" : ""}`}
                initial={{ x: 250, y: 250, scale: 0.3, rotate: 60, opacity: 0 }}
                animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 45,
                  damping: 12,
                  delay: 1.5,
                  mass: 1.4
                }}
                onAnimationComplete={() => {
                  if (!isCubeEntered) setIsCubeEntered(true);
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* 5. Brand Logos - Mobile Layout (Split/Centered) */}
      <div className="absolute top-[4%] sm:top-[6%] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center gap-2.5 px-4 w-full max-w-xs pointer-events-none select-none min-[1500px]:hidden">
        {/* Row 1: First two logos side by side */}
        <div className="flex items-center justify-center gap-5">
          <img 
            src="/Eaz-Nexora.png" 
            alt="Eaz Nexora Logo" 
            className="h-8 sm:h-9 w-auto object-contain" 
          />
          <img 
            src="/Affan-Logo.png" 
            alt="Affan Logo" 
            className="h-8 sm:h-9 w-auto object-contain" 
          />
        </div>
        {/* Row 2: Third logo centered below */}
        <img 
          src="/Modern-Realty.png" 
          alt="Modern Realty Logo" 
          className="h-8 sm:h-9 w-auto object-contain" 
        />
      </div>

      {/* 6. Brand Logos - Desktop Layout (Single Row) */}
      <div className="absolute min-[1500px]:top-[8%] left-1/2 -translate-x-1/2 z-30 hidden min-[1500px]:flex items-center justify-center gap-8 lg:gap-10 px-4 w-full max-w-2xl pointer-events-none select-none">
        {/* 1. Eaz Nexora Logo */}
        <img 
          src="/Eaz-Nexora.png" 
          alt="Eaz Nexora Logo" 
          className="h-14 lg:h-16 w-auto object-contain" 
        />
        {/* 2. Affan Logo (Middle) */}
        <img 
          src="/Affan-Logo.png" 
          alt="Affan Logo" 
          className="h-14 lg:h-16 w-auto object-contain" 
        />
        {/* 3. Modern Realty Logo */}
        <img 
          src="/Modern-Realty.png" 
          alt="Modern Realty Logo" 
          className="h-14 lg:h-16 w-auto object-contain" 
        />
      </div>

      {/* 7. Centered Content Container */}
      <motion.div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="absolute top-[15%] sm:top-[18%] min-[1500px]:top-[24%] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-center w-full max-w-xs sm:max-w-2xl md:max-w-3xl min-[1500px]:max-w-5xl px-4 pb-12 overflow-y-auto max-h-[75vh] min-[1500px]:max-h-[72vh] scrollbar-none"
      >
          {/* Host Names */}
          <motion.div variants={itemVariants} className="space-y-1">
            <span className={`${cormorantGaramond.className} font-serif tracking-[0.22em] text-sm sm:text-2xl lg:text-3xl min-[1500px]:text-4xl font-semibold text-[#2E2A25] block sm:whitespace-nowrap`}>
              MD UMAR SHAIKH & AMIRALI KABANI
            </span>
          </motion.div>

          {/* Invitation Call */}
          <motion.span 
            variants={itemVariants} 
            className={`${cormorantGaramond.className} font-serif tracking-[0.22em] text-xs sm:text-lg lg:text-xl min-[1500px]:text-2xl font-semibold text-[#2E2A25] block mt-4 sm:mt-5 uppercase`}
          >
            CORDIALLY INVITE YOU TO
          </motion.span>

          {/* Website Launch Title */}
          <motion.div variants={itemVariants} className="mt-4 sm:mt-5">
            <span className={`${cormorantGaramond.className} font-serif tracking-[0.1em] text-2xl sm:text-5xl lg:text-6xl min-[1500px]:text-7xl font-extrabold text-[#B89047] block sm:whitespace-nowrap`}>
              WEBSITE LAUNCH
            </span>
          </motion.div>

          {/* Visual Divider (OF) */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mt-5 sm:mt-6">
            <div className="h-[1px] w-12 sm:w-16 lg:w-20 bg-[#C5A880]/40" />
            <span className={`${cormorantGaramond.className} font-serif text-[#C5A880] text-sm sm:text-lg lg:text-xl min-[1500px]:text-2xl font-semibold tracking-widest`}>
              OF
            </span>
            <div className="h-[1px] w-12 sm:w-16 lg:w-20 bg-[#C5A880]/40" />
          </motion.div>

          {/* Grandmaster Affan Kutty */}
          <motion.div variants={itemVariants} className="space-y-1 mt-5 sm:mt-6">
            <span className={`${cormorantGaramond.className} font-serif tracking-[0.35em] text-xs sm:text-lg lg:text-xl min-[1500px]:text-2xl font-bold text-[#172754]/85 block`}>
              GRANDMASTER
            </span>
            <span className={`${cormorantGaramond.className} font-serif tracking-[0.18em] text-5xl sm:text-8xl lg:text-[7.5rem] min-[1500px]:text-[10rem] font-extrabold text-[#172754] block mt-1 sm:mt-2 leading-none`}>
              AFFAN
            </span>
            <span className={`${cormorantGaramond.className} font-serif tracking-[0.18em] text-5xl sm:text-8xl lg:text-[7.5rem] min-[1500px]:text-[10rem] font-extrabold text-[#172754] block leading-none`}>
              KUTTY
            </span>
          </motion.div>

          {/* Subtitles / Achievements */}
          <motion.div variants={itemVariants} className="mt-5 sm:mt-6 space-y-1.5 text-[#2E2A25] w-full max-w-xl sm:max-w-2xl lg:max-w-3xl">
            <span className={`${cormorantPrimary.className} font-serif text-base sm:text-xl lg:text-2xl min-[1500px]:text-3xl font-medium italic block leading-relaxed`}>
              International Cuber | Multiple Record Holder
            </span>
            <span className={`${cormorantPrimary.className} font-serif text-base sm:text-xl lg:text-2xl min-[1500px]:text-3xl font-medium italic block leading-relaxed`}>
              Renowned Motivational Speaker
            </span>
            <span className={`${cormorantPrimary.className} font-serif text-base sm:text-xl lg:text-2xl min-[1500px]:text-3xl font-medium italic block leading-relaxed`}>
              Anti-Addiction Youth Ambassador
            </span>
          </motion.div>

          {/* Elegant Description - Premium Touch for Tablet & Desktop spacing */}
          <motion.p 
            variants={itemVariants} 
            className="hidden sm:block text-stone-600 font-medium text-xs sm:text-base lg:text-lg min-[1500px]:text-xl max-w-xs sm:max-w-xl lg:max-w-2xl mx-auto leading-relaxed mt-5 sm:mt-6 px-4"
          >
            Join us for an exclusive evening celebrating the digital launch and official website unveiling of Grandmaster Affan Kutty, showcasing his journey, records, and global impact.
          </motion.p>

          {/* Details - Premium Translucent Sub-card with Scroll Reveal */}
          <motion.div 
            variants={cardRevealVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="w-full bg-white/45 backdrop-blur-xs border border-white/50 rounded-3xl p-5 sm:p-6 space-y-4 sm:space-y-5 shadow-2xs mt-8 max-w-sm sm:max-w-md"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Date */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-stone-400">Date</span>
                <span className={`${cormorantGaramond.className} font-serif text-base sm:text-lg font-bold text-stone-850 mt-0.5`}>
                  17 July 2026
                </span>
              </div>
              {/* Time */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-stone-400">Time</span>
                <span className={`${cormorantGaramond.className} font-serif text-base sm:text-lg font-bold text-stone-850 mt-0.5`}>
                  7:00 PM Onwards
                </span>
              </div>
            </div>
            
            {/* Location */}
            <div className="flex flex-col items-center pt-4 border-t border-stone-200/40">
              <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-stone-400">Location</span>
              <span className={`${cormorantGaramond.className} font-serif text-sm sm:text-base font-semibold text-stone-800 mt-1 max-w-[280px] sm:max-w-xs leading-relaxed`}>
                Dosti Royal Club House, Dosti Planet North, Shil, Thane - 400612
              </span>
              <a
                href="https://maps.google.com/?q=Dosti+Royal+Club+House,+Dosti+Planet+North,+Shil,+Thane+-+400612"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-xs font-bold text-[#8F7144] hover:text-[#B89047] flex items-center gap-0.5 mt-2.5 transition-colors group cursor-pointer"
              >
                View Map
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Countdown Timer */}
          <CountdownTimer targetDate="2026-07-17T19:00:00" cinzelClass={cinzel.className} />

          {/* RSVP Section — Elegant Ornamental Style */}
          <motion.div
            variants={cardRevealVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-20px" }}
            className="w-full flex flex-col items-center mt-6 gap-3"
          >
            {/* Ornamental R.S.V.P. row */}
            <div className="flex items-center gap-3 w-full max-w-xs sm:max-w-sm">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#B89047]/60 to-[#B89047]/60" />
              <span className={`${cinzel.className} text-[#8F7144] text-[9px] sm:text-[10px] font-semibold tracking-[0.4em] uppercase flex items-center gap-2 whitespace-nowrap`}>
                <span className="text-[#B89047]">→</span>
                R.S.V.P.
                <span className="text-[#B89047]">◇</span>
              </span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#B89047]/60 to-[#B89047]/60" />
            </div>

            {/* WhatsApp Numbers Row */}
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              {/* WhatsApp icon */}
              <img
                src="/whatsapp.png"
                alt="WhatsApp"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain flex-shrink-0"
              />

              {/* Number 1 */}
              <a
                href="https://wa.me/918976339744?text=Hi!%20I%20would%20like%20to%20confirm%20my%20attendance%20for%20the%20Grandmaster%20Affan%20Kutty%20Website%20Launch."
                target="_blank"
                rel="noopener noreferrer"
                className={`${cinzel.className} text-[#2E2A25] text-xs sm:text-sm font-semibold tracking-wide hover:text-[#B89047] transition-colors duration-200`}
              >
                +91 8976339744
              </a>

              {/* Divider */}
              <span className="text-[#B89047]/60 text-sm font-light">|</span>

              {/* Number 2 */}
              <a
                href="https://wa.me/919323950201?text=Hi!%20I%20would%20like%20to%20confirm%20my%20attendance%20for%20the%20Grandmaster%20Affan%20Kutty%20Website%20Launch."
                target="_blank"
                rel="noopener noreferrer"
                className={`${cinzel.className} text-[#2E2A25] text-xs sm:text-sm font-semibold tracking-wide hover:text-[#B89047] transition-colors duration-200`}
              >
                +91 9323950201
              </a>
            </div>
          </motion.div>
        </motion.div>

    </div>
  );
}
