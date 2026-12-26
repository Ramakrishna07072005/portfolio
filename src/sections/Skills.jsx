import React from 'react';
import { skillCategories } from '../data/skills';
import { 
  Cpu, 
  Layers, 
  Zap, 
  Terminal, 
  Code, 
  Activity,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const iconMap = {
  Cpu,
  Layers,
  Zap,
  Terminal,
  Code,
  Activity,
  Sliders,
};

export default function Skills() {
  return (
    <section id="skills" className="bg-[#F8FAFC] border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <ScrollReveal className="space-y-2.5 mb-12">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
            Engineering &amp; Hardware Skills
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed">
            Practically validated across PCB fabrication, embedded firmware, motor drivers, and lab instrumentation.
          </p>
        </ScrollReveal>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Cpu;

            return (
              <ScrollReveal key={idx} delay={Math.min(idx * 55, 280)} className="flex">
                <div
                  className="group w-full p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-card hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 ease-smooth flex flex-col justify-between space-y-4"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 pb-4 border-b border-[#E2E8F0]">
                      <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-blue-200 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors duration-250">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] leading-snug tracking-tight">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skills List */}
                    <div className="pt-4 space-y-3">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                            <span className="font-medium text-[#0F172A] flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] flex-shrink-0" />
                              {skill.name}
                            </span>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] border border-blue-200/80 flex-shrink-0">
                              {skill.level}
                            </span>
                          </div>
                          {skill.note && (
                            <p className="text-[11px] font-normal text-[#64748B] pl-3.5 leading-relaxed">
                              {skill.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category Footer Indicator */}
                  <div className="pt-3 border-t border-slate-100 text-[11px] font-medium text-[#64748B] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{category.footerNote || 'Applied in hardware builds, coursework & lab work'}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
