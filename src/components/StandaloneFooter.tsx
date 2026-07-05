"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function StandaloneFooter() {
  return (
    <footer className="w-full bg-[#0A1128] bg-[url('/footer-bg.png')] bg-cover bg-center bg-no-repeat pt-16 pb-8 px-4 md:px-8 lg:px-12 flex flex-col gap-10 select-none relative overflow-hidden">
      {/* 1. Great Things Card Section (Glassy Card Layer - top left border highlight) */}
      <div className="w-full max-w-7xl mx-auto border-t border-l border-white/20 shadow-[0_0_30px_rgba(24,90,219,0.3)] bg-[#0A1128]/40 backdrop-blur-md rounded-[4rem] p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
        {/* Subtle inner card shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent pointer-events-none" />

        {/* Card Left: Typography */}
        <div className="flex-1 flex flex-col justify-between z-10">
          <div>
            <div className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/10 border-t border-l border-white/25 text-white/90 text-xs md:text-sm font-medium backdrop-blur-sm mb-6">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
              Still Building. Still Available.
            </div>

            <h2 className="text-3xl md:text-5xl lg:text-[3rem] font-bold text-white tracking-tight leading-tight mb-4 max-w-xl">
              Great Things Are Worth<br />Building Carefully.
            </h2>
            <p className="text-white text-lg md:text-xl max-w-lg leading-relaxed font-medium">
              We&apos;re making a few improvements to create a more refined experience for businesses building online. While we&apos;re behind the scenes, our team is still available for new projects and inquiries.
            </p>
          </div>
        </div>

        {/* Card Right: CTA Form */}
        <div className="w-full lg:w-[490px] flex flex-col justify-center z-10">
          <h3 className="text-lg md:text-xl font-bold text-white mb-4 text-center tracking-wide">
            Have a project in mind?
          </h3>
          <form className="flex flex-col gap-4 w-full" onSubmit={(e) => e.preventDefault()}>
            <div className="relative w-full">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-full bg-[#0A1128]/60 border-t border-l border-white/20 rounded-full px-7 py-3.5 text-white placeholder-white/35 focus:outline-none focus:border-[#185adb] focus:ring-1 focus:ring-[#185adb]/30 transition-all text-base shadow-inner"
              />
            </div>
            <a
              href="https://wa.me/919326392368"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#02050E] border border-blue-400/40 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:bg-[#185adb] hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] text-white font-bold py-3 px-7 rounded-full flex items-center justify-between transition-all duration-300 group cursor-pointer"
            >
              <span className="text-sm md:text-base font-semibold tracking-wide">Let&apos;s Talk About Your Project</span>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#185adb] to-[#4f46e5] text-white flex items-center justify-center group-hover:from-white group-hover:to-white group-hover:text-black transition-all duration-300 flex-shrink-0 shadow-sm">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </a>
          </form>
        </div>
      </div>

      {/* 2. Middle Row: Logo, Socials, Contacts (Below Card Layer - bottom right border highlight) */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 pt-2">
        {/* Logo and Socials Column */}
        <div className="flex flex-col items-center md:items-start gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/footer-logo.png" alt="Eaz Nexora Logo" className="h-14 md:h-18 w-auto object-contain" />
          </div>

          {/* Socials (Enlarged with thin white border on top-left) */}
          <div className="flex items-center gap-3">
            {/* WhatsApp */}
            <a href="https://wa.me/919326392368" target="_blank" rel="noopener noreferrer" className="border-t border-l border-white/20 text-white/60 hover:text-white hover:bg-white/5 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 shadow-sm" aria-label="WhatsApp">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.83 0-2.625-1.023-5.092-2.884-6.956C16.484 1.96 14.024.938 11.998.938c-5.443 0-9.868 4.414-9.872 9.832-.001 1.702.451 3.361 1.309 4.815L2.339 21.6l6.308-1.656-.001-.01-.001.02zm11.233-6.071c-.305-.153-1.805-.89-2.084-.992-.279-.101-.482-.152-.684.152-.202.304-.783.992-.959 1.195-.177.202-.353.228-.658.076-.305-.153-1.286-.474-2.45-1.512-.906-.807-1.517-1.805-1.694-2.11-.177-.305-.019-.47.133-.621.137-.136.305-.356.457-.533.153-.177.203-.304.305-.508.102-.202.051-.38-.025-.533-.076-.153-.684-1.65-.939-2.26-.247-.595-.499-.514-.684-.523-.176-.009-.38-.01-.584-.01-.203 0-.533.076-.812.38-.279.304-1.066 1.042-1.066 2.54 0 1.498 1.091 2.943 1.243 3.146.153.203 2.148 3.28 5.203 4.6.726.313 1.293.501 1.734.641.73.232 1.393.2 1.918.12.585-.088 1.805-.737 2.059-1.448.254-.712.254-1.32.178-1.448-.076-.128-.279-.203-.584-.356z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="border-t border-l border-white/20 text-white/60 hover:text-white hover:bg-white/5 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 shadow-sm" aria-label="LinkedIn">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="border-t border-l border-white/20 text-white/60 hover:text-white hover:bg-white/5 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 shadow-sm" aria-label="Facebook">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="border-t border-l border-white/20 text-white/60 hover:text-white hover:bg-white/5 rounded-full w-11 h-11 flex items-center justify-center transition-all duration-300 shadow-sm" aria-label="Instagram">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.25" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Contact Pills Container (Enlarged with the old email input styling - top left highlight only) */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 border-t border-l border-white/20 bg-[#0A1128]/60 rounded-[2rem] md:rounded-full p-5 md:p-3.5 md:pl-5 md:pr-8 text-white text-base backdrop-blur-md shadow-inner w-full md:w-auto">
          {/* Email */}
          <div className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 shadow-xs text-white">
              <Mail className="w-5 h-5" />
            </div>
            <a href="mailto:contact@eaznexora.com" className="font-semibold text-white/95 hover:text-white transition-colors text-base whitespace-nowrap">
              contact@eaznexora.com
            </a>
          </div>
          {/* Divider */}
          <div className="hidden md:block h-6 w-[1px] bg-white/20" />
          {/* Phone */}
          <div className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 shadow-xs text-white">
              <Phone className="w-5 h-5" />
            </div>
            <a href="tel:+919967589330" className="font-semibold text-white/95 hover:text-white transition-colors text-base whitespace-nowrap">
              +91 99675 89330
            </a>
          </div>
        </div>
      </div>

      {/* 3. Bottom Row: Divider & Copyright */}
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-5 z-10">
        <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <p className="text-center text-sm md:text-base text-white/50 tracking-wider font-medium">
          2026 Eaz Nexora. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
