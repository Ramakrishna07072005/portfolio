import React from 'react';
import { siteConfig } from '../config/site';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  FileText
} from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 circuit-grid-bg overflow-hidden"
    >
      {/* Subtle architectural blue gradient ambient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EFF6FF]/85 via-[#F8FAFC]/40 to-[#F8FAFC] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-blue-400/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-6 right-10 w-[340px] h-[340px] bg-sky-300/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle blueprint guide traces */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-45" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#CBD5E1" strokeWidth="0.75" strokeDasharray="4 8" />
        <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#CBD5E1" strokeWidth="0.75" strokeDasharray="4 8" />
        <line x1="0" y1="35%" x2="100%" y2="35%" stroke="#BFDBFE" strokeWidth="0.75" strokeDasharray="3 10" />
      </svg>

      <div className="relative max-w-5xl mx-auto text-center space-y-8 z-10">
        
        {/* Status Chip / Hardware Badge */}
        <div className="hero-stagger hero-delay-0 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-blue-200 shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] sm:text-xs text-[#2563EB] font-semibold tracking-[0.12em] uppercase">
            {siteConfig.heroBadge}
          </span>
        </div>

        {/* Primary Name & Titles */}
        <div className="space-y-4">
          <h1 className="hero-stagger hero-delay-1 text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#0F172A] tracking-[-0.035em] leading-[1.06]">
            <span>{siteConfig.name}</span>
          </h1>

          <div className="hero-stagger hero-delay-2 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-semibold">
            <span className="px-3.5 py-1 rounded-lg bg-[#EFF6FF] text-[#2563EB] border border-blue-200 shadow-sm">
              {siteConfig.degree}
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="px-3.5 py-1 rounded-lg bg-white text-[#334155] border border-[#E2E8F0] shadow-sm font-medium">
              {siteConfig.role}
            </span>
          </div>
        </div>

        {/* Concise Objective-Derived Introduction */}
        <p className="hero-stagger hero-delay-3 max-w-3xl mx-auto text-[15px] sm:text-base md:text-[17px] text-[#475569] font-normal leading-[1.75]">
          {siteConfig.heroSummary}
        </p>

        {/* Primary Action Buttons (CTAs) */}
        <div className="hero-stagger hero-delay-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          
          {/* View Projects */}
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            <span>View Hardware Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Download Resume */}
          <a
            href={siteConfig.resume.downloadUrl}
            download={siteConfig.resume.filename}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] border border-[#E2E8F0] hover:border-blue-300 text-sm font-semibold shadow-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            <Download className="w-4 h-4 text-[#2563EB]" />
            <span>Download Resume (PDF)</span>
          </a>

          {/* Contact Me */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/80 hover:bg-white text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-slate-300 text-sm font-semibold active:scale-[0.98] transition-all duration-200"
          >
            <Mail className="w-4 h-4 text-sky-600" />
            <span>Contact Me</span>
          </a>

        </div>

        {/* Professional Quick Links */}
        <div className="hero-stagger hero-delay-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <span className="text-slate-300">|</span>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#2563EB] transition-colors duration-200"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-slate-300">|</span>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-emerald-600 transition-colors duration-200"
          >
            <Mail className="w-4 h-4" />
            <span>{siteConfig.contact.email}</span>
          </a>
          <span className="text-slate-300">|</span>
          <a
            href={siteConfig.resume.viewHtmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#2563EB] transition-colors duration-200"
          >
            <FileText className="w-4 h-4" />
            <span>View Resume HTML</span>
          </a>
        </div>

        {/* Hardware Engineering Metrics Strip */}
        <div className="hero-stagger hero-delay-6 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto">
            {siteConfig.highlights.map((item, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-card text-left hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                  {item.label}
                </div>
                <div className="text-sm sm:text-[15px] font-bold text-[#0F172A] mt-1 tabular-nums leading-snug">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
