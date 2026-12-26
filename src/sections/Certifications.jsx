import React, { useEffect, useState } from 'react';
import {
  certifications,
  hackathons,
  workshopsConducted,
  engineeringAchievements,
  languages
} from '../data/certifications';
import {
  Award,
  Trophy,
  Presentation,
  Bot,
  Cpu,
  BatteryCharging,
  Zap,
  Languages,
  Eye,
  Download,
  X,
  FileCheck2
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const achievementIcons = {
  Bot,
  Cpu,
  BatteryCharging,
  Zap,
  Trophy
};

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (!selectedCertificate) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCertificate(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedCertificate]);

  return (
    <section id="certifications" className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <ScrollReveal className="space-y-2.5 mb-12">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
            <span>Credentials &amp; Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
            Certifications, Hackathons &amp; Workshops
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed">
            NPTEL Elite + Silver certifications, Atomberg AtomQUEST 2026 &amp; 2025 milestones, technical workshops, and verified credentials.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Certifications & Hackathons (7 cols) */}
          <ScrollReveal className="lg:col-span-7 space-y-6" delay={60}>

            {/* Certifications & Training */}
            <div className="space-y-4">
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#0F172A] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#2563EB]" />
                <span>Certifications &amp; Technical Training ({certifications.length})</span>
              </h3>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 rounded-2xl bg-white border border-blue-200/80 shadow-card hover:border-[#2563EB]/60 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#EFF6FF] text-[#2563EB] border border-blue-200">
                          {cert.badge}
                        </span>
                        <span className="text-xs font-medium text-[#64748B] tabular-nums">
                          {cert.year}
                        </span>
                        {cert.credentialId && (
                          <span className="text-[10px] font-mono text-[#475569] bg-slate-100 px-2 py-0.5 rounded border border-[#E2E8F0]">
                            ID: {cert.credentialId}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-[#0F172A] leading-snug tracking-tight">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-medium text-[#64748B]">
                        {cert.issuer}
                      </p>
                      <p className="text-xs font-normal text-[#475569] pt-0.5 leading-relaxed">
                        {cert.description}
                      </p>
                      {cert.scoreDetails && (
                        <p className="text-[11px] font-medium text-sky-700 tabular-nums">
                          {cert.scoreDetails}
                        </p>
                      )}

                      {cert.image && (
                        <div className="pt-1.5 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate({
                              title: cert.title,
                              issuer: cert.issuer,
                              year: cert.year,
                              credentialId: cert.credentialId,
                              badge: cert.badge,
                              score: cert.score,
                              image: cert.image,
                              pdf: cert.pdf
                            })}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#2563EB] border border-blue-200 text-[11px] font-semibold active:scale-[0.97] transition-all duration-200"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Certificate</span>
                          </button>
                          {cert.pdf && (
                            <a
                              href={cert.pdf}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] text-[11px] font-semibold active:scale-[0.97] transition-all duration-200"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>PDF</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="text-left sm:text-right sm:self-center flex-shrink-0">
                      <div className="text-lg font-extrabold text-[#2563EB] tabular-nums">
                        {cert.scoreShort}
                      </div>
                      <div className="text-[11px] font-semibold text-emerald-700">
                        {cert.badge}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hackathons */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#0F172A] flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-600" />
                <span>National Hackathon Recognition</span>
              </h3>

              <div className="space-y-3">
                {hackathons.map((hack, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-card hover:border-amber-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          {hack.achievement}
                        </span>
                        {hack.year && (
                          <span className="text-xs font-medium text-[#64748B] tabular-nums">
                            {hack.year}
                          </span>
                        )}
                        <span className="text-xs font-medium text-[#64748B]">
                          • {hack.organizer}
                        </span>
                      </div>
                      {hack.team && (
                        <span className="text-[11px] font-semibold text-sky-700">
                          {hack.team}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-[#0F172A] leading-snug tracking-tight">
                      {hack.title}
                    </h4>

                    <p className="text-xs sm:text-sm font-normal text-[#475569] leading-relaxed">
                      {hack.details}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {hack.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {hack.image && (
                        <button
                          type="button"
                          onClick={() => setSelectedCertificate({
                            title: hack.certificateTitle || hack.title,
                            issuer: hack.certificateIssuer || hack.organizer,
                            year: hack.certificateYear || hack.year,
                            badge: hack.achievement,
                            image: hack.image,
                            pdf: hack.pdf
                          })}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-semibold active:scale-[0.97] transition-all duration-200"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshops Conducted */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#0F172A] flex items-center gap-2">
                <Presentation className="w-4 h-4 text-sky-600" />
                <span>Workshops Conducted</span>
              </h3>

              <div className="space-y-3">
                {workshopsConducted.map((ws, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-card hover:border-sky-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                        {ws.role}
                      </span>
                      <span className="text-xs font-medium text-[#64748B]">
                        {ws.venue}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#0F172A] leading-snug tracking-tight">
                      {ws.title}
                    </h4>

                    <p className="text-xs sm:text-sm font-normal text-[#475569] leading-relaxed">
                      {ws.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {ws.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </ScrollReveal>

          {/* Right Column: Key Accomplishments & Languages (5 cols) */}
          <ScrollReveal className="lg:col-span-5 space-y-6" delay={140}>

            <div className="space-y-4">
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#0F172A] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#2563EB]" />
                <span>Key Accomplishments &amp; Honors</span>
              </h3>

              <div className="space-y-3">
                {engineeringAchievements.map((ach, idx) => {
                  const Icon = achievementIcons[ach.icon] || Cpu;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-card hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth flex items-start gap-3.5"
                    >
                      <div className="p-2 rounded-lg bg-[#EFF6FF] border border-blue-200 text-[#2563EB] flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] leading-snug tracking-tight">
                          {ach.title}
                        </h4>
                        <p className="text-xs font-normal text-[#64748B] leading-relaxed">
                          {ach.description}
                        </p>
                        {ach.image && (
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate({
                              title: ach.certificateTitle || ach.title,
                              issuer: ach.certificateIssuer || '',
                              year: ach.certificateYear || '',
                              badge: 'Certificate of Appreciation',
                              image: ach.image,
                              pdf: ach.pdf
                            })}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#2563EB] border border-blue-200 text-[11px] font-semibold active:scale-[0.97] transition-all duration-200"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Certificate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Languages */}
            <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-card space-y-3">
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.08em] text-[#0F172A] flex items-center gap-2">
                <Languages className="w-4 h-4 text-emerald-600" />
                <span>Languages</span>
              </h3>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {languages.map((lang, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-sm font-bold text-[#0F172A]">
                      {lang.name}
                    </div>
                    <div className="text-[11px] font-normal text-[#64748B] mt-0.5">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </ScrollReveal>

        </div>

        {/* Certificate Preview Modal */}
        {selectedCertificate && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/50 backdrop-blur-sm animate-modal-backdrop"
            onClick={() => setSelectedCertificate(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <div
              className="relative w-full max-w-4xl bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl shadow-slate-900/15 overflow-hidden max-h-[92vh] flex flex-col animate-modal-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC] gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileCheck2 className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                  <div className="min-w-0">
                    <h3 id="cert-modal-title" className="text-sm sm:text-base font-bold text-[#0F172A] truncate">
                      {selectedCertificate.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#64748B] truncate">
                      {[selectedCertificate.issuer, selectedCertificate.year].filter(Boolean).join(' • ')}
                      {selectedCertificate.credentialId && (
                        <>
                          {' • '}
                          <span className="font-mono">ID: {selectedCertificate.credentialId}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-slate-200/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-colors duration-200"
                  aria-label="Close certificate preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 sm:p-6 bg-[#F8FAFC] flex items-center justify-center">
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="max-w-full max-h-[70vh] w-auto h-auto rounded-lg border border-[#E2E8F0] shadow-lg object-contain bg-white"
                />
              </div>

              <div className="px-5 py-3 border-t border-[#E2E8F0] bg-white flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-emerald-700">
                  {selectedCertificate.score || selectedCertificate.badge}
                </span>
                <div className="flex items-center gap-2">
                  {selectedCertificate.pdf && (
                    <a
                      href={selectedCertificate.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm active:scale-[0.98] transition-all duration-200"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Open / Download PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 text-[#334155] border border-[#E2E8F0] text-xs font-semibold active:scale-[0.98] transition-all duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
