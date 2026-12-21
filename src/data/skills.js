/**
 * =============================================================================
 * TECHNICAL SKILLS DATA
 * =============================================================================
 * Grounded in Notion profile & technical collaboration preferences alongside
 * resume records. Uses honest capability stages (Practical, Coursework,
 * Learning, Developing, Exploring) rather than arbitrary percentage bars.
 */

export const skillCategories = [
  {
    title: "Microcontrollers & Embedded Platforms",
    icon: "Cpu",
    footerNote: "Applied in hardware builds & lab interfacing",
    skills: [
      { name: "Arduino (Mega / Uno / Nano)", level: "Practical", note: "Direct hardware control, sensors, actuators & motor drivers" },
      { name: "ESP32 / ESP8266", level: "Practical", note: "ESP32-WROOM-32, Wi-Fi dashboards, UART/I2C sensors & IoT" },
      { name: "STM32", level: "Hands-on", note: "ARM Cortex-M architecture, timers & Keil µVision workflows" },
      { name: "Raspberry Pi", level: "Hands-on", note: "Single-board compute and system host interfacing" },
    ]
  },
  {
    title: "PCB & Hardware Design (EDA)",
    icon: "Layers",
    footerNote: "Schematic capture, fabrication & board bring-up",
    skills: [
      { name: "EasyEDA", level: "Practical", note: "Custom schematics, single/2-layer PCB layout & etched prototypes" },
      { name: "KiCad", level: "Learning", note: "Developing proficiency in schematic capture, routing & Gerbers" },
      { name: "Altium Designer", level: "Exploring", note: "Exploring professional multi-layer PCB design workflows" },
      { name: "Schematic Design & Prototyping", level: "Practical", note: "Component selection, wiring harnesses & board debugging" },
    ]
  },
  {
    title: "VLSI, HDL & Circuit Simulation",
    icon: "Sliders",
    footerNote: "Coursework RTL & pre-fabrication analog analysis",
    skills: [
      { name: "Verilog & Xilinx ISE 14.7", level: "Coursework", note: "Digital logic design, RTL modeling & FPGA simulation" },
      { name: "LTspice", level: "Practical", note: "Electronic circuit simulation & power-stage analysis" },
      { name: "Proteus VSM", level: "Hands-on", note: "Microcontroller co-simulation & schematic validation" },
      { name: "Multisim", level: "Hands-on", note: "Analog signal conditioning & comparator circuit analysis" },
    ]
  },
  {
    title: "Power Electronics & Motor Control",
    icon: "Zap",
    footerNote: "Discrete inverter stages & battery power systems",
    skills: [
      { name: "MOSFET Power Stages", level: "Practical", note: "IRF3205, IRFZ44N H-bridges & 3-phase inverter legs" },
      { name: "Half-Bridge Gate Drivers", level: "Practical", note: "IR2104 bootstrap high-side drive & shutdown control" },
      { name: "BLDC Motor Commutation", level: "Hands-on", note: "20 kHz six-step V/f drive & LM339 BEMF sensing stages" },
      { name: "DC–DC Converters & Battery Systems", level: "Practical", note: "Buck/linear rails, 18650 Li-ion pack assembly & 12V DC backup" },
    ]
  },
  {
    title: "Embedded Software & Programming",
    icon: "Code",
    footerNote: "Hardware-first firmware development",
    skills: [
      { name: "C & Embedded C", level: "Developing", note: "Building firmware fluency alongside stronger hardware design skills" },
      { name: "Arduino IDE", level: "Practical", note: "Non-blocking control loops, sensor drivers & board flashing" },
      { name: "Keil µVision", level: "Hands-on", note: "Embedded compilation & register-level microcontroller debugging" },
    ]
  },
  {
    title: "Instrumentation, Testing & Lab Tools",
    icon: "Activity",
    footerNote: "Bench verification & physical hardware debugging",
    skills: [
      { name: "Digital Oscilloscope", level: "Hands-on", note: "PWM waveforms, gate-drive checks & comparator signal tracing" },
      { name: "Digital Multimeter", level: "Practical", note: "Rail verification, low-resistance continuity & fault tracing" },
      { name: "Soldering & PCB Rework", level: "Practical", note: "Through-hole/SMD assembly, chemical etching & harnesses" },
      { name: "Hardware Troubleshooting", level: "Practical", note: "Board bring-up, sensor validation & power rail isolation" },
    ]
  }
];
