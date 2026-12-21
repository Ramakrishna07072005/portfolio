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
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-copper-400">
          <span className="w-8 h-[1px] bg-copper-500"></span>
          <span>Credentials &amp; Milestones</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Certifications, Hackathons &amp; Workshops
        </h2>
        <p className="text-sm sm:text-base text-carbon-400 max-w-2xl font-mono">
          NPTEL Elite + Silver certifications, Atomberg AtomQUEST 2026 &amp; 2025 milestones, technical workshops, and verified credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left Column: Certifications & Hackathons (7 cols) */}
        <div className="lg:col-span-7 space-y-6">

          {/* Certifications & Training */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-copper-400" />
              <span>Certifications &amp; Technical Training ({certifications.length})</span>
            </h3>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-5 rounded-2xl bg-carbon-900/80 border border-copper-500/30 hover:border-copper-500/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-copper-500/15 text-copper-400 border border-copper-500/30">
                        {cert.badge}
                      </span>
                      <span className="text-xs font-mono text-carbon-400">
                        {cert.year}
                      </span>
                      {cert.credentialId && (
                        <span className="text-[10px] font-mono text-carbon-400 bg-carbon-850 px-2 py-0.5 rounded border border-carbon-800">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-carbon-400">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-carbon-300 pt-0.5 leading-relaxed">
                      {cert.description}
                    </p>
                    {cert.scoreDetails && (
                      <p className="text-[11px] font-mono text-signal-cyan/90">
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
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-copper-500/10 hover:bg-copper-500/20 text-copper-400 border border-copper-500/30 text-[11px] font-mono font-semibold transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                        {cert.pdf && (
                          <a
                            href={cert.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-carbon-850 hover:bg-carbon-800 text-carbon-300 hover:text-white border border-carbon-700 text-[11px] font-mono transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>PDF</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="text-left sm:text-right sm:self-center flex-shrink-0">
                    <div className="text-lg font-mono font-extrabold text-copper-400">
                      {cert.scoreShort}
                    </div>
                    <div className="text-[11px] font-mono text-signal-emerald">
                      {cert.badge}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>National Hackathon Recognition</span>
            </h3>

            <div className="space-y-3">
              {hackathons.map((hack, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-carbon-900/80 border border-carbon-800 hover:border-amber-500/40 transition-all space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20">
                        {hack.achievement}
                      </span>
                      {hack.year && (
                        <span className="text-xs font-mono text-carbon-400">
                          {hack.year}
                        </span>
                      )}
                      <span className="text-xs font-mono text-carbon-400">
                        • {hack.organizer}
                      </span>
                    </div>
                    {hack.team && (
                      <span className="text-[11px] font-mono text-signal-cyan">
                        {hack.team}
                      </span>
                    )}
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {hack.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-carbon-300 leading-relaxed">
                    {hack.details}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {hack.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-carbon-850 text-carbon-300 border border-carbon-750"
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
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-semibold transition-colors"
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
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Presentation className="w-4 h-4 text-signal-cyan" />
              <span>Workshops Conducted</span>
            </h3>

            <div className="space-y-3">
              {workshopsConducted.map((ws, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-carbon-900/80 border border-carbon-800 hover:border-signal-cyan/40 transition-all space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/20">
                      {ws.role}
                    </span>
                    <span className="text-xs font-mono text-carbon-400">
                      {ws.venue}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {ws.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-carbon-300 leading-relaxed">
                    {ws.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ws.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-carbon-850 text-carbon-300 border border-carbon-750"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Key Accomplishments & Languages (5 cols) */}
        <div className="lg:col-span-5 space-y-6">

          <div className="space-y-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-copper-400" />
              <span>Key Accomplishments &amp; Honors</span>
            </h3>

            <div className="space-y-3">
              {engineeringAchievements.map((ach, idx) => {
                const Icon = achievementIcons[ach.icon] || Cpu;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-carbon-900/60 border border-carbon-800 hover:border-carbon-700 transition-colors flex items-start gap-3.5"
                  >
                    <div className="p-2 rounded-lg bg-carbon-850 border border-carbon-750 text-copper-400 flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h4 className="text-xs sm:text-sm font-mono font-bold text-white">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-carbon-400 leading-relaxed">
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
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-copper-500/10 hover:bg-copper-500/20 text-copper-400 border border-copper-500/30 text-[11px] font-mono font-semibold transition-colors"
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
          <div className="p-5 rounded-2xl bg-carbon-900/80 border border-carbon-800 space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Languages className="w-4 h-4 text-signal-emerald" />
              <span>Languages</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {languages.map((lang, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-carbon-850 border border-carbon-750">
                  <div className="text-sm font-mono font-bold text-white">
                    {lang.name}
                  </div>
                  <div className="text-[11px] text-carbon-400 mt-0.5">
                    {lang.level}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-carbon-950/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            className="relative w-full max-w-4xl bg-carbon-900 border border-carbon-700 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-carbon-800 bg-carbon-850/90 gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileCheck2 className="w-4 h-4 text-copper-400 flex-shrink-0" />
                <div className="min-w-0">
                  <h3 id="cert-modal-title" className="text-sm sm:text-base font-bold text-white truncate">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-[11px] font-mono text-carbon-400 truncate">
                    {[selectedCertificate.issuer, selectedCertificate.year, selectedCertificate.credentialId && `ID: ${selectedCertificate.credentialId}`].filter(Boolean).join(' • ')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="p-1.5 rounded-lg text-carbon-400 hover:text-white hover:bg-carbon-800 transition-colors"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6 bg-carbon-950/80 flex items-center justify-center">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="max-w-full max-h-[70vh] w-auto h-auto rounded-lg border border-carbon-800 shadow-xl object-contain"
              />
            </div>

            <div className="px-5 py-3 border-t border-carbon-800 bg-carbon-850/90 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-signal-emerald">
                {selectedCertificate.score || selectedCertificate.badge}
              </span>
              <div className="flex items-center gap-2">
                {selectedCertificate.pdf && (
                  <a
                    href={selectedCertificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-copper-500 hover:bg-copper-600 text-carbon-950 font-mono text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Open / Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  className="px-3.5 py-1.5 rounded-lg bg-carbon-800 hover:bg-carbon-700 text-carbon-300 hover:text-white text-xs font-mono transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
