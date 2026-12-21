/**
 * =============================================================================
 * CERTIFICATIONS, ACHIEVEMENTS & WORKSHOPS
 * =============================================================================
 * Grounded in verified certificate PDFs (D:\certificate), Notion profile,
 * and resume records.
 */

export const certifications = [
  {
    id: "nptel-industrial-iot-2025",
    title: "Introduction to Industry 4.0 and Industrial Internet of Things",
    issuer: "NPTEL — IIT Kharagpur (MoE, Govt. of India)",
    category: "NPTEL Certification",
    score: "86% — Elite + Silver Medal",
    scoreShort: "86%",
    scoreDetails: "Online Assignments: 24.78/25 • Proctored Exam: 61.5/75",
    badge: "Elite + Silver Medal",
    year: "Jan–Apr 2025 (12 weeks)",
    credentialId: "NPTEL25CS43S555000325",
    description:
      "12-week course covering Industrial IoT architectures, protocols, edge sensor nodes, and cyber-physical automation concepts (13,763 candidates certified; 3–4 recommended credits).",
    image: "./certificates/nptel-industrial-iot-2025.jpg",
    pdf: "./certificates/nptel-industrial-iot-2025.pdf"
  },
  {
    id: "nptel-iot-2024",
    title: "Introduction to Internet of Things",
    issuer: "NPTEL — IIT Kharagpur (MoE, Govt. of India)",
    category: "NPTEL Certification",
    score: "83% — Elite + Silver Medal",
    scoreShort: "83%",
    scoreDetails: "Online Assignments: 24.56/25 • Proctored Exam: 58.5/75",
    badge: "Elite + Silver Medal",
    year: "Jul–Oct 2024 (12 weeks)",
    credentialId: "NPTEL24CS115S757400013",
    description:
      "12-week course covering microcontroller interfacing, networking protocols, sensor data acquisition, and IoT connectivity (33,131 candidates certified; 3–4 recommended credits).",
    image: "./certificates/nptel-iot-2024.jpg",
    pdf: "./certificates/nptel-iot-2024.pdf"
  },
  {
    id: "officemaster-powerbi-2025",
    title: "PowerBI Workshop — AI-Powered Interactive Dashboards",
    issuer: "OfficeMaster",
    category: "Workshop Certificate",
    score: "Verified Completion",
    scoreShort: "Verified",
    scoreDetails: "Issued May 25, 2025",
    badge: "Certificate of Completion",
    year: "May 2025",
    credentialId: "",
    description:
      "Completed the OfficeMaster PowerBI workshop on building AI-powered interactive data visualizations and reporting dashboards.",
    image: "./certificates/officemaster-powerbi-2025.jpg",
    pdf: "./certificates/officemaster-powerbi-2025.pdf"
  },
  {
    id: "ignitelabs-iot-2024",
    title: "Internet of Things (IoT) Hands-On Session",
    issuer: "IgniteLabs Private Limited",
    category: "Hands-On Training",
    score: "Certificate of Participation",
    scoreShort: "Completed",
    scoreDetails: "05 Feb 2024 – 12 Feb 2024 (8-Day Session)",
    badge: "Hands-On Participation",
    year: "Feb 2024",
    credentialId: "",
    description:
      "Completed an intensive 8-day practical hands-on IoT training session organized by IgniteLabs for Electronics & Communication Engineering.",
    image: "./certificates/ignitelabs-iot-2024.jpg",
    pdf: "./certificates/ignitelabs-iot-2024.pdf"
  }
];

export const hackathons = [
  {
    title: "AtomQUEST 2026 — Track 1 (BLDC Fan Efficiency Challenge)",
    organizer: "Atomberg Technologies",
    year: "2026",
    achievement: "Round 3 Prototype Submitted",
    team: "Team Bug Breaker (PTU & ACET)",
    details:
      "Qualified for Round 3 and submitted a custom two-PCB ESP32-WROOM-32 + 3-phase IR2104/IRFZ44N adaptive BLDC fan controller prototype (Nov 2026) with teammates Jayamprakash and Gopinath.",
    tags: ["BLDC Motor Control", "Custom Two-PCB Hardware", "Team Bug Breaker"]
  },
  {
    title: "Atom Quest 2025 Hackathon",
    organizer: "Atomberg Technologies",
    year: "2025",
    achievement: "National Semi-Finalist",
    details:
      "Selected for the Semi-Final Round among 18,000+ registered engineering participants nationwide (Certificate of Achievement signed by CEO Manoj Meena & COO Sibabrata Das).",
    tags: ["National Competition", "Smart Hardware", "18,000+ Participants"],
    certificateTitle: "AtomQuest 2025 — Semi-Finalist Certificate of Achievement",
    certificateIssuer: "Atomberg Technologies",
    certificateYear: "2025",
    image: "./certificates/atomquest-2025-semifinalist.jpg",
    pdf: "./certificates/atomquest-2025-semifinalist.pdf"
  }
];

export const workshopsConducted = [
  {
    title: "PCB Design & Fabrication Workshop",
    venue: "Achariya College of Engineering and Technology (ACET)",
    role: "Instructor & Demonstrator",
    description:
      "Conducted practical hands-on training covering single-layer PCB schematic capture, layout design, chemical etching, and component soldering.",
    tags: ["EasyEDA", "Single-Layer PCB", "Chemical Etching"]
  },
  {
    title: "Basics of Electronics Workshop",
    venue: "ACET",
    role: "Instructor",
    description:
      "Hands-on session covering component identification and testing, circuit design fundamentals, breadboard prototyping, and multimeter diagnostics.",
    tags: ["Component Testing", "Breadboarding", "Circuit Design"]
  }
];

export const engineeringAchievements = [
  {
    title: "AtomQUEST 2026 Dual-Board BLDC Controller",
    description:
      "Designed and fabricated custom controller and three-phase driver PCBs in EasyEDA; demonstrated stable open-loop V/f rotation and sensor-adaptive control at 12 V / up to 2 A.",
    icon: "Zap"
  },
  {
    title: "IRIS Autonomous Robotics Platform",
    description:
      "Built and showcased the IRIS indoor document-delivery and greeting robot in university technical exhibitions and academic demonstrations.",
    icon: "Bot"
  },
  {
    title: "Custom IRIS Driver & 12.6V 36Ah Li-Ion Pack",
    description:
      "Fabricated a discrete IRF3205/IR2104 motor driver (stated ~10 A continuous in resume) and built a 12.6 V 36 Ah battery pack by repurposing recovered laptop 18650 cells.",
    icon: "BatteryCharging"
  },
  {
    title: "12V DC Domestic Backup Power System",
    description:
      "Designed and maintained a direct 12 V DC home backup power setup for LED lighting and DC fans with automatic/manual switching and zero inverter conversion stages.",
    icon: "Cpu"
  },
  {
    title: "Overall Champion – Sports (ACET Zyrafest 2026)",
    description:
      "Awarded Certificate of Appreciation as 'Overall Champion – Category' for Academic Year 2025–2026 by Achariya College of Engineering Technology (Dept. of ECE) across college sporting events.",
    icon: "Trophy",
    certificateTitle: "Overall Champion – Category (Zyrafest Cultural Blast 2026)",
    certificateIssuer: "Achariya College of Engineering Technology (ACET)",
    certificateYear: "2025–2026",
    image: "./certificates/acet-overall-champion-2026.jpg",
    pdf: "./certificates/acet-overall-champion-2026.pdf"
  }
];

export const languages = [
  { name: "English", level: "Professional Working Proficiency" },
  { name: "Tamil", level: "Native / Bilingual" }
];
