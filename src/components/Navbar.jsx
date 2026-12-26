import React, { useState, useEffect } from 'react';
import { siteConfig } from '../config/site';
import { 
  Menu, 
  X, 
  Download, 
  Cpu, 
  ExternalLink,
  FileText
} from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      // Section scrollspy
      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Timeline', href: '#experience', id: 'experience' },
    { name: 'Certifications', href: '#certifications', id: 'certifications' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-smooth ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-nav-scrolled py-3' 
          : 'bg-white/60 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a 
            href="#hero" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:ring-offset-[#F8FAFC] rounded-lg p-1 transition-all duration-200"
          >
            <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-blue-200 flex items-center justify-center text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] group-hover:shadow-md group-hover:shadow-blue-600/20 transition-all duration-200">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-[#0F172A] tracking-tight flex items-center gap-2">
                <span>{siteConfig.shortName}</span>
                <span className="hidden sm:inline-block text-[11px] text-[#2563EB] font-mono font-medium px-1.5 py-0.5 rounded bg-[#EFF6FF] border border-blue-200 tracking-wide">
                  HW // VLSI
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] font-medium tracking-normal hidden sm:block">
                Embedded Hardware Engineer
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/95 p-1 rounded-full border border-[#E2E8F0] shadow-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] border transition-all duration-200 ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#2563EB] border-blue-200 font-semibold'
                      : 'border-transparent font-medium text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Action & Socials */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#2563EB] hover:border-blue-300 hover:bg-[#EFF6FF] active:scale-[0.96] transition-all duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:text-[#2563EB] hover:border-blue-300 hover:bg-[#EFF6FF] active:scale-[0.96] transition-all duration-200"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.resume.downloadUrl}
              download={siteConfig.resume.filename}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold shadow-sm shadow-blue-600/25 hover:shadow-md hover:shadow-blue-600/30 active:scale-[0.98] transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={siteConfig.resume.downloadUrl}
              download={siteConfig.resume.filename}
              className="p-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm active:scale-[0.96] transition-all duration-200"
              aria-label="Download Resume"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#0F172A] hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-colors duration-200"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="sm:hidden bg-white/95 border-b border-[#E2E8F0] shadow-lg px-4 pt-3 pb-5 backdrop-blur-xl animate-drawerIn">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm border transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-[#EFF6FF] text-[#2563EB] border-blue-200 font-semibold'
                    : 'border-transparent font-medium text-[#334155] hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 mt-1 border-t border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2 rounded-lg bg-slate-50 border border-[#E2E8F0] text-[#475569] hover:text-[#2563EB] hover:border-blue-200 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2 rounded-lg bg-slate-50 border border-[#E2E8F0] text-[#475569] hover:text-[#2563EB] hover:border-blue-200 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.resume.viewHtmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-slate-50 border border-[#E2E8F0] text-[#334155] hover:text-[#2563EB] hover:border-blue-200 flex items-center gap-1.5 text-xs font-semibold transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" /> View HTML Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
