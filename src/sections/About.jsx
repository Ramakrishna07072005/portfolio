import React from 'react';
import {
  Cpu,
  Layers,
  Zap,
  Bot,
  CheckCircle2
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  const focusAreas = [
    {
      icon: Cpu,
      title: "Embedded Hardware & PCB Design",
      description: "Practical experience in EasyEDA schematic capture, custom PCB fabrication, LTspice simulation, and lab bench debugging — while expanding into KiCad and Altium Designer.",
      color: "text-[#2563EB]",
      iconBg: "bg-[#EFF6FF] border-blue-200"
    },
    {
      icon: Zap,
      title: "Power Stages & BLDC Motor Control",
      description: "Designing discrete MOSFET bridges (IRF3205, IRFZ44N), IR2104 half-bridge gate-driver stages, six-step V/f commutation, LM339 BEMF sensing, and 12V DC backup systems.",
      color: "text-amber-600",
      iconBg: "bg-amber-50 border-amber-200"
    },
    {
      icon: Bot,
      title: "Robotics & Sensor-Driven Systems",
      description: "Integrating hardware, sensors, and firmware in builds like the IRIS indoor robot (Intel Core i3 + Arduino Mega) and the AtomQUEST 2026 adaptive BLDC fan controller.",
      color: "text-emerald-600",
      iconBg: "bg-emerald-50 border-emerald-200"
    },
    {
      icon: Layers,
      title: "VLSI & Digital Logic (M.Tech PTU)",
      description: "First-year M.Tech VLSI & Embedded Systems scholar at Puducherry Technological University (2026–2028), studying digital logic design, Verilog HDL, and Xilinx ISE 14.7 simulation.",
      color: "text-sky-600",
      iconBg: "bg-sky-50 border-sky-200"
    }
  ];

  return (
    <section id="about" className="bg-white border-t border-[#E2E8F0] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <ScrollReveal className="space-y-2.5 mb-12">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <span className="w-8 h-[2px] bg-[#2563EB] rounded-full"></span>
            <span>Engineering Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-[-0.025em] leading-[1.15]">
            About &amp; Hardware Philosophy
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] max-w-2xl font-normal leading-relaxed">
            Hardware-first embedded engineer focused on practical circuits, custom PCBs, motor control, and VLSI.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Biography Column (7 cols) */}
          <ScrollReveal className="lg:col-span-7 space-y-5 text-[#334155] font-normal leading-[1.75] text-[15px] sm:text-base" delay={80}>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-card space-y-4">
              <p>
                I am an embedded hardware engineer pursuing my <strong className="text-[#0F172A] font-semibold">M.Tech in VLSI and Embedded Systems</strong> at <strong className="text-[#0F172A] font-semibold">Puducherry Technological University (PTU)</strong> (2026–2028). I graduated with a <strong className="text-[#0F172A] font-semibold">First Class with Distinction B.Tech in Electronics and Communication Engineering</strong> from Achariya College of Engineering and Technology with a <strong className="text-[#2563EB] font-semibold">CGPA of 8.46 / 10</strong> and <strong className="text-[#2563EB] font-semibold">9th merit rank</strong>.
              </p>

              <p>
                My strongest foundation is in practical electronics and physical hardware: designing circuits, simulating in <strong className="text-[#0F172A] font-semibold">LTspice</strong>, capturing schematics and etching custom PCBs in <strong className="text-[#0F172A] font-semibold">EasyEDA</strong> (while building proficiency in <strong className="text-[#0F172A] font-semibold">KiCad</strong> and <strong className="text-[#0F172A] font-semibold">Altium</strong>), soldering hardware, and bringing up embedded firmware alongside <strong className="text-[#0F172A] font-semibold">Verilog / Xilinx ISE</strong> coursework.
              </p>

              <p>
                From April to September 2026, I completed an <strong className="text-[#0F172A] font-semibold">R&amp;D Internship at Chozha Win Technology</strong> in Puducherry, contributing to circuit development, bench testing, debugging, and physical implementation for defence-oriented electronic systems.
              </p>

              <p>
                My ongoing builds include the two-board <strong className="text-[#0F172A] font-semibold">AtomQUEST 2026 Adaptive BLDC Fan Controller</strong> (Team Bug Breaker) and the <strong className="text-[#0F172A] font-semibold">IRIS indoor document-delivery robot</strong>, alongside earlier Arduino, ESP32, instrumentation, and 12V DC backup systems.
              </p>
            </div>

            {/* Practical Highlights Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm text-xs sm:text-sm font-medium text-[#0F172A]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Schematic-to-etched-PCB builder</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm text-xs sm:text-sm font-medium text-[#0F172A]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Tested facts separated from pending checks</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm text-xs sm:text-sm font-medium text-[#0F172A]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Conducted PCB etching &amp; electronics workshops</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-sm text-xs sm:text-sm font-medium text-[#0F172A]">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Defence electronics R&amp;D internship</span>
              </div>
            </div>

          </ScrollReveal>

          {/* Core Technical Domains (5 cols) */}
          <ScrollReveal className="lg:col-span-5 space-y-3.5" delay={160}>
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-xl bg-white border border-[#E2E8F0] shadow-card hover:border-blue-300 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 ease-smooth space-y-1.5"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg border ${area.iconBg}`}>
                      <Icon className={`w-4 h-4 ${area.color}`} />
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-[#0F172A] tracking-tight">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] font-normal text-[#64748B] pl-11 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
