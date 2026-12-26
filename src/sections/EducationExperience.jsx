import React, { useState } from 'react';
import { education, experience } from '../data/education';
import { 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  Award, 
  Building2
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function EducationExperience() {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="experience" className="bg-white border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
              <span>Academic &amp; Industry Track</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
              Education &amp; Experience
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed tabular-nums">
              M.Tech VLSI &amp; Embedded Systems (PTU), B.Tech ECE (8.46 CGPA • 9th Merit Rank), and defence R&amp;D internships.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center p-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('education')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-all duration-200 active:scale-[0.97] ${
                activeTab === 'education'
                  ? 'bg-[#2563EB] text-white font-semibold shadow-sm shadow-blue-600/20'
                  : 'font-medium text-[#64748B] hover:text-[#0F172A] hover:bg-slate-200/60'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Academic Degrees ({education.length})</span>
            </button>
            
            <button
              onClick={() => setActiveTab('experience')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-all duration-200 active:scale-[0.97] ${
                activeTab === 'experience'
                  ? 'bg-[#2563EB] text-white font-semibold shadow-sm shadow-blue-600/20'
                  : 'font-medium text-[#64748B] hover:text-[#0F172A] hover:bg-slate-200/60'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Internships &amp; Training ({experience.length})</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Content Display */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
            {education.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card hover:bg-white hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 ease-smooth flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-blue-200 text-[#2563EB]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white text-[#2563EB] border border-blue-200 tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A] tracking-tight leading-snug">
                      {item.degree}
                    </h3>
                    <p className="text-sm font-medium text-[#2563EB] mt-0.5">
                      {item.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-2.5">
                      {item.status && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200">
                          {item.status}
                        </span>
                      )}
                      {item.score && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
                          <Award className="w-3.5 h-3.5" />
                          <span>{item.score}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-normal text-[#475569] leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && (
                    <ul className="pt-2.5 space-y-1.5 border-t border-[#E2E8F0]">
                      {item.highlights.map((hl, hIdx) => (
                        <li key={hIdx} className="text-xs font-normal text-[#64748B] leading-relaxed flex items-start gap-2">
                          <span className="text-[#2563EB] mt-0.5">•</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4 animate-fadeIn">
            {experience.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card hover:bg-white hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-blue-200">
                      {item.type}
                    </span>
                    <span className="text-xs font-medium text-[#64748B] flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
                    {item.role}
                  </h3>
                  {item.organization && (
                    <p className="text-xs sm:text-sm font-medium text-[#2563EB] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {item.organization}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm font-normal text-[#475569] leading-relaxed pt-1">
                    {item.description}
                  </p>

                  {item.skills && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white text-[#475569] border border-[#E2E8F0]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
