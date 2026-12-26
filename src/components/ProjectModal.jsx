import React, { useEffect, useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Cpu, 
  Terminal, 
  Wrench, 
  CheckCircle2, 
  Layers, 
  Calendar, 
  Activity, 
  AlertTriangle,
  Users
} from 'lucide-react';
import { Github } from './Icons';

export default function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  const images = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.image];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto bg-slate-900/50 backdrop-blur-sm animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="relative w-full max-w-4xl bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl shadow-slate-900/15 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-[#EFF6FF] text-[#2563EB] border border-blue-200">
              {project.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] tabular-nums">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Activity className="w-3.5 h-3.5" />
              {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-slate-200/70 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-colors duration-200"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6 bg-white">
          
          {/* Title & Subtitle */}
          <div>
            <h2 id="modal-title" className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-tight">
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="text-sm font-medium text-[#2563EB] mt-1.5">
                {project.subtitle}
              </p>
            )}
            {project.team && (
              <p className="text-xs font-medium text-[#334155] mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <Users className="w-3.5 h-3.5 text-sky-600" />
                <span>{project.team}</span>
              </p>
            )}
          </div>

          {/* Media / Gallery Area */}
          <div className="space-y-3">
            <div className="relative rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center max-h-[380px]">
              <img
                src={images[activeImage]}
                alt={`${project.title} preview`}
                className="w-full h-auto max-h-[380px] object-contain"
                loading="lazy"
              />
            </div>

            {/* Gallery Thumbnails if multiple images exist */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all duration-200 ${
                      activeImage === idx
                        ? 'border-[#2563EB] shadow-md shadow-blue-600/15'
                        : 'border-[#E2E8F0] opacity-70 hover:opacity-100 hover:border-blue-300'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detailed Description */}
          <div className="bg-[#F8FAFC] rounded-xl p-4 sm:p-5 border border-[#E2E8F0]">
            <h3 className="text-xs font-semibold uppercase text-[#64748B] tracking-[0.08em] mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2563EB]" />
              Technical Overview
            </h3>
            <p className="text-sm sm:text-[15px] font-normal text-[#334155] leading-[1.7]">
              {project.description}
            </p>
          </div>

          {/* Hardware & Software Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Hardware Bill of Materials / Components */}
            <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0] space-y-3">
              <h3 className="text-xs font-semibold uppercase text-[#64748B] tracking-[0.08em] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#2563EB]" />
                Hardware Components &amp; ICs
              </h3>
              <ul className="space-y-1.5">
                {project.hardware.map((item, i) => (
                  <li key={i} className="text-xs sm:text-sm font-normal text-[#334155] leading-relaxed flex items-start gap-2">
                    <span className="text-[#2563EB] mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Firmware / Software Stack */}
            <div className="bg-[#F8FAFC] rounded-xl p-4 border border-[#E2E8F0] space-y-3">
              <h3 className="text-xs font-semibold uppercase text-[#64748B] tracking-[0.08em] flex items-center gap-2">
                <Terminal className="w-4 h-4 text-sky-600" />
                Firmware &amp; Software Stack
              </h3>
              <ul className="space-y-1.5">
                {project.software.map((item, i) => (
                  <li key={i} className="text-xs sm:text-sm font-normal text-[#334155] leading-relaxed flex items-start gap-2">
                    <span className="text-sky-600 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase text-[#64748B] tracking-[0.08em] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Key Engineering Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, i) => (
                <div key={i} className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-normal text-[#334155] leading-relaxed flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Validation & Testing Status (Separates Tested Results from Pending Checks) */}
          {(project.validated?.length > 0 || project.pendingValidation?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.validated?.length > 0 && (
                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200 space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase text-emerald-800 tracking-[0.08em] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Demonstrated &amp; Tested
                  </h3>
                  <ul className="space-y-1.5">
                    {project.validated.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm font-normal text-emerald-950 leading-relaxed flex items-start gap-2">
                        <span className="text-emerald-600 mt-0.5 font-semibold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.pendingValidation?.length > 0 && (
                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase text-amber-800 tracking-[0.08em] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    Pending Validation &amp; Boundaries
                  </h3>
                  <ul className="space-y-1.5">
                    {project.pendingValidation.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm font-normal text-amber-950 leading-relaxed flex items-start gap-2">
                        <span className="text-amber-600 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Personal Engineering Contribution */}
          {project.contribution && (
            <div className="p-4 rounded-xl bg-[#EFF6FF] border border-blue-200 space-y-1.5">
              <h3 className="text-xs font-semibold uppercase text-[#2563EB] tracking-[0.08em] flex items-center gap-2">
                <Wrench className="w-4 h-4" />
                My Direct Engineering Contribution
              </h3>
              <p className="text-xs sm:text-sm font-normal text-[#1E3A8A] leading-[1.7]">
                {project.contribution}
              </p>
            </div>
          )}

        </div>

        {/* Modal Footer with Actions */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white text-[#475569] border border-[#E2E8F0]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm active:scale-[0.98] transition-all duration-200"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View Repository</span>
              </a>
            ) : null}

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#2563EB] text-xs font-semibold border border-blue-200 active:scale-[0.98] transition-all duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            ) : null}

            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#334155] border border-[#E2E8F0] text-xs font-semibold active:scale-[0.98] transition-all duration-200"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
