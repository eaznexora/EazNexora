"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Download, 
  Check, 
  Copy, 
  ExternalLink, 
  ArrowLeft, 
  MessageSquare,
  Sparkles,
  Terminal,
  ShieldCheck,
  Cpu
} from "lucide-react";
import Link from "next/link";

// Custom SVG Icons to avoid lucide-react export discrepancy
const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function AmeenSargurohVC() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const contactInfo = {
    name: "Ameen Sarguroh",
    title: "Co-Founder & Tech Lead",
    company: "Eaz Nexora",
    email: "ameen@eaznexora.com",
    phone: "+91 9326392368",
    whatsapp: "919326392368",
    location: "Mumbai, India",
    website: "https://eaznexora.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    bio: "Full-stack engineer & tech architect dedicated to crafting high-performance, secure digital systems and scalable cloud infrastructure.",
    skills: [
      { name: "Full-Stack Dev", icon: Cpu },
      { name: "Cloud Architecture", icon: ShieldCheck },
      { name: "System Design", icon: Terminal },
      { name: "Next.js & React", icon: Sparkles }
    ]
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const handleDownloadVCard = () => {
    const vCardContent = `BEGIN:VCARD
VERSION:3.0
FN:${contactInfo.name}
ORG:${contactInfo.company}
TITLE:${contactInfo.title}
TEL;TYPE=CELL,VOICE:${contactInfo.phone}
EMAIL;TYPE=PREF,INTERNET:${contactInfo.email}
URL:${contactInfo.website}
ADR;TYPE=WORK:;;${contactInfo.location};;;;
END:VCARD`;

    const blob = new Blob([vCardContent], { type: "text/vcard;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${contactInfo.name.replace(" ", "_")}.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen w-full relative overflow-hidden bg-[#070913] text-gray-100 flex flex-col justify-between font-sans selection:bg-indigo-500/30">
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

      {/* Floating particles/grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

      {/* Header Navigation */}
      <header className="relative z-10 max-w-lg mx-auto w-full px-6 pt-6 flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-gray-400 hover:text-indigo-400 transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Eaz Nexora
        </Link>
        <span className="text-[10px] py-1 px-3 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold uppercase tracking-widest animate-pulse">
          Live VC
        </span>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full bg-white/[0.02] border border-white/10 backdrop-blur-2xl rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Card Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none" />

          {/* Profile Header Details */}
          <div className="flex flex-col items-center text-center">
            {/* Avatar Initials Circle */}
            <div className="relative mb-5 group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative w-24 h-24 rounded-full bg-[#0d1226] border-2 border-indigo-500/40 flex items-center justify-center text-3xl font-extrabold text-white tracking-wide shadow-inner">
                AS
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#070913] flex items-center justify-center shadow-lg" title="Available for work">
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>
            </div>

            {/* Profile Info */}
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">
              {contactInfo.name}
            </h1>
            <p className="text-sm text-indigo-400 font-semibold mb-2">
              {contactInfo.title}
            </p>
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-4 bg-white/5 px-3 py-1 rounded-md border border-white/5">
              {contactInfo.company}
            </p>

            {/* Bio Description */}
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm mb-6">
              {contactInfo.bio}
            </p>
          </div>

          {/* Divider */}
          <div className="h-[1px] w-full bg-white/10 mb-6" />

          {/* Contact Details List */}
          <div className="space-y-4 mb-6">
            {/* Email Contact Detail */}
            <div className="flex items-center justify-between group p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.04] border border-transparent hover:border-white/5 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Email Address</p>
                  <a href={`mailto:${contactInfo.email}`} className="text-xs text-gray-200 hover:text-white font-medium break-all">
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <button 
                onClick={() => handleCopy(contactInfo.email, "email")}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
                title="Copy Email"
              >
                {copiedText === "email" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Contact Detail */}
            <div className="flex items-center justify-between group p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.04] border border-transparent hover:border-white/5 transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Phone Number</p>
                  <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="text-xs text-gray-200 hover:text-white font-medium">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
              <button 
                onClick={() => handleCopy(contactInfo.phone, "phone")}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
                title="Copy Phone"
              >
                {copiedText === "phone" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Contact Detail */}
            <div className="flex items-center group p-3 rounded-xl bg-white/[0.01] border border-transparent hover:border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Location</p>
                  <p className="text-xs text-gray-200 font-medium">{contactInfo.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Skills Section */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 text-left">
              Expertise
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {contactInfo.skills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div key={index} className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <IconComponent className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-xs text-gray-300 font-medium">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <button
              onClick={handleDownloadVCard}
              className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-all shadow-lg shadow-indigo-500/15 active:scale-[0.98]"
            >
              <Download className="w-4 h-4" />
              Add to Contacts
            </button>
            <a
              href={`https://wa.me/${contactInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm transition-all active:scale-[0.98]"
            >
              <MessageSquare className="w-4.5 h-4.5 text-emerald-400" />
              WhatsApp Chat
            </a>
          </div>

          {/* Social Network Links */}
          <div className="flex items-center justify-center gap-4">
            <a
              href={contactInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 flex items-center justify-center text-gray-400 hover:text-indigo-400 transition-all hover:scale-105"
              title="Website"
            >
              <Globe className="w-4.5 h-4.5" />
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 flex items-center justify-center text-gray-400 hover:text-indigo-400 transition-all hover:scale-105"
              title="GitHub"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 flex items-center justify-center text-gray-400 hover:text-indigo-400 transition-all hover:scale-105"
              title="LinkedIn"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </div>

          {/* Toast Notification for Clipboard Copying */}
          <AnimatePresence>
            {copiedText && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold py-2 px-4 rounded-full shadow-lg flex items-center gap-1.5 backdrop-blur-md"
              >
                <Check className="w-3.5 h-3.5" />
                Copied {copiedText} to clipboard!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer Branding */}
      <footer className="relative z-10 max-w-lg mx-auto w-full px-6 pb-6 text-center">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} Eaz Nexora. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
