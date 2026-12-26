import React, { useState } from 'react';
import { siteConfig } from '../config/site';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  Send, 
  CheckCircle2, 
  Copy, 
  ExternalLink,
  FileText
} from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import ScrollReveal from '../components/ScrollReveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="bg-white border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <ScrollReveal className="space-y-2.5 mb-12">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
            Contact &amp; Professional Inquiries
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed">
            {siteConfig.contact.availability}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Cards (5 cols) */}
          <ScrollReveal className="lg:col-span-5 space-y-4" delay={60}>
            
            {/* Email Card with Copy button */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card hover:bg-white hover:border-blue-300 hover:shadow-card-hover transition-all duration-300 ease-smooth space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-blue-200 text-[#2563EB]">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#EFF6FF] text-xs font-semibold text-[#475569] hover:text-[#2563EB] border border-[#E2E8F0] hover:border-blue-200 active:scale-[0.96] transition-all duration-200"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B]">Direct Email</div>
                <a 
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm sm:text-base font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors duration-200"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card hover:bg-white hover:border-sky-300 hover:shadow-card-hover transition-all duration-300 ease-smooth space-y-3">
              <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 w-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B]">Telephone / Mobile</div>
                <a 
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-sm sm:text-base font-bold text-[#0F172A] hover:text-sky-600 transition-colors duration-200 tabular-nums"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card space-y-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 w-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#64748B]">Location</div>
                <div className="text-sm sm:text-base font-bold text-[#0F172A]">
                  {siteConfig.contact.location}
                </div>
              </div>
            </div>

            {/* LinkedIn & GitHub Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#EFF6FF] hover:border-blue-300 active:scale-[0.98] transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-xs font-semibold text-[#0F172A]">LinkedIn</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors" />
              </a>

              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#EFF6FF] hover:border-blue-300 active:scale-[0.98] transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-xs font-semibold text-[#0F172A]">GitHub</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] transition-colors" />
              </a>
            </div>

          </ScrollReveal>

          {/* Message Composer & Resume Download Action (7 cols) */}
          <ScrollReveal className="lg:col-span-7 space-y-4" delay={140}>
            
            {/* Quick Message Composer (mailto action) */}
            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card space-y-4">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
                  Compose Message
                </h3>
                <p className="text-xs font-normal text-[#64748B]">
                  Send an immediate message directly to <span className="font-semibold text-[#2563EB]">{siteConfig.contact.email}</span>.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="msg-subject" className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    id="msg-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Embedded Hardware Opportunity / Project Discussion"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] placeholder:text-[#94A3B8] text-sm font-normal focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-600/15 transition-all duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="msg-body" className="block text-xs font-semibold text-[#475569] mb-1.5">
                    Message Details
                  </label>
                  <textarea
                    id="msg-body"
                    rows={4}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Hello Ramakrishna, I came across your portfolio and wanted to discuss..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] placeholder:text-[#94A3B8] text-sm font-normal focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-600/15 transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold shadow-sm shadow-blue-600/20 hover:shadow-md hover:shadow-blue-600/30 active:scale-[0.98] transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via Default Email App</span>
                </button>
              </form>
            </div>

            {/* Quick Resume Download Card */}
            <div className="p-5 rounded-2xl bg-[#EFF6FF] border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <Download className="w-4 h-4 text-[#2563EB]" />
                  Download Complete Curriculum Vitae
                </h4>
                <p className="text-xs font-normal text-[#475569] leading-relaxed">
                  Official PDF resume detailing education, hardware projects, certifications, and R&amp;D internship.
                </p>
              </div>

              <div className="flex items-center gap-2 self-stretch sm:self-auto flex-shrink-0">
                <a
                  href={siteConfig.resume.downloadUrl}
                  download={siteConfig.resume.filename}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm whitespace-nowrap active:scale-[0.98] transition-all duration-200"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={siteConfig.resume.viewHtmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-2 rounded-xl bg-white hover:bg-blue-50 text-[#475569] hover:text-[#2563EB] border border-blue-200 active:scale-[0.96] transition-all duration-200"
                  title="View HTML Resume in Browser"
                >
                  <FileText className="w-4 h-4" />
                </a>
              </div>
            </div>

          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
