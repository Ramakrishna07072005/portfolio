import React from 'react';
import {
  Cpu,
  Layers,
  Zap,
  Bot,
  CheckCircle2
} from 'lucide-react';

export default function About() {
  const focusAreas = [
    {
      icon: Cpu,
      title: "Embedded Hardware & PCB Design",
      description: "Practical experience in EasyEDA schematic capture, custom PCB fabrication, LTspice simulation, and lab bench debugging — while expanding into KiCad and Altium Designer.",
      color: "text-copper-400"
    },
    {
      icon: Zap,
      title: "Power Stages & BLDC Motor Control",
      description: "Designing discrete MOSFET bridges (IRF3205, IRFZ44N), IR2104 half-bridge gate-driver stages, six-step V/f commutation, LM339 BEMF sensing, and 12V DC backup systems.",
      color: "text-signal-amber"
    },
    {
      icon: Bot,
      title: "Robotics & Sensor-Driven Systems",
      description: "Integrating hardware, sensors, and firmware in builds like the IRIS indoor robot (Intel Core i3 + Arduino Mega) and the AtomQUEST 2026 adaptive BLDC fan controller.",
      color: "text-signal-emerald"
    },
    {
      icon: Layers,
      title: "VLSI & Digital Logic (M.Tech PTU)",
      description: "First-year M.Tech VLSI & Embedded Systems scholar at Puducherry Technological University (2026–2028), studying digital logic design, Verilog HDL, and Xilinx ISE 14.7 simulation.",
      color: "text-signal-cyan"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-copper-400">
          <span className="w-8 h-[1px] bg-copper-500"></span>
          <span>Engineering Profile</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          About &amp; Hardware Philosophy
        </h2>
        <p className="text-sm sm:text-base text-carbon-400 max-w-2xl font-mono">
          Hardware-first embedded engineer focused on practical circuits, custom PCBs, motor control, and VLSI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Biography Column (7 cols) */}
        <div className="lg:col-span-7 space-y-5 text-carbon-300 leading-relaxed text-sm sm:text-base">

          <div className="p-6 rounded-2xl bg-carbon-900/80 border border-carbon-800 space-y-4">
            <p>
              I am an embedded hardware engineer pursuing my <strong className="text-white font-semibold">M.Tech in VLSI and Embedded Systems</strong> at <strong className="text-white font-semibold">Puducherry Technological University (PTU)</strong> (2026–2028). I graduated with a <strong className="text-white font-semibold">First Class with Distinction B.Tech in Electronics and Communication Engineering</strong> from Achariya College of Engineering and Technology with a <strong className="text-copper-400 font-semibold">CGPA of 8.46 / 10</strong> and <strong className="text-copper-400 font-semibold">9th merit rank</strong>.
            </p>

            <p>
              My strongest foundation is in practical electronics and physical hardware: designing circuits, simulating in <strong className="text-white font-semibold">LTspice</strong>, capturing schematics and etching custom PCBs in <strong className="text-white font-semibold">EasyEDA</strong> (while building proficiency in <strong className="text-white font-semibold">KiCad</strong> and <strong className="text-white font-semibold">Altium</strong>), soldering hardware, and bringing up embedded firmware alongside <strong className="text-white font-semibold">Verilog / Xilinx ISE</strong> coursework.
            </p>

            <p>
              From April to September 2026, I completed an <strong className="text-white font-semibold">R&amp;D Internship at Chozha Win Technology</strong> in Puducherry, contributing to circuit development, bench testing, debugging, and physical implementation for defence-oriented electronic systems.
            </p>

            <p>
              My ongoing builds include the two-board <strong className="text-white font-semibold">AtomQUEST 2026 Adaptive BLDC Fan Controller</strong> (Team Bug Breaker) and the <strong className="text-white font-semibold">IRIS indoor document-delivery robot</strong>, alongside earlier Arduino, ESP32, instrumentation, and 12V DC backup systems.
            </p>
          </div>

          {/* Practical Highlights Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-carbon-900/60 border border-carbon-800 text-xs sm:text-sm text-carbon-200">
              <CheckCircle2 className="w-4 h-4 text-signal-emerald flex-shrink-0" />
              <span>Schematic-to-etched-PCB builder</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-carbon-900/60 border border-carbon-800 text-xs sm:text-sm text-carbon-200">
              <CheckCircle2 className="w-4 h-4 text-signal-emerald flex-shrink-0" />
              <span>Tested facts separated from pending checks</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-carbon-900/60 border border-carbon-800 text-xs sm:text-sm text-carbon-200">
              <CheckCircle2 className="w-4 h-4 text-signal-emerald flex-shrink-0" />
              <span>Conducted PCB etching &amp; electronics workshops</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-carbon-900/60 border border-carbon-800 text-xs sm:text-sm text-carbon-200">
              <CheckCircle2 className="w-4 h-4 text-signal-emerald flex-shrink-0" />
              <span>Defence electronics R&amp;D internship</span>
            </div>
          </div>

        </div>

        {/* Core Technical Domains (5 cols) */}
        <div className="lg:col-span-5 space-y-3.5">
          {focusAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-carbon-900/60 border border-carbon-800 hover:border-carbon-700 transition-colors space-y-1.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-carbon-850 border border-carbon-750">
                    <Icon className={`w-4 h-4 ${area.color}`} />
                  </div>
                  <h3 className="text-sm font-mono font-bold text-white">
                    {area.title}
                  </h3>
                </div>
                <p className="text-xs text-carbon-400 pl-10 leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
