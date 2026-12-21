/**
 * =============================================================================
 * SITE CONFIGURATION
 * =============================================================================
 * Edit this single file to update personal details, contact information,
 * social links, and resume location across the entire portfolio website.
 */

export const siteConfig = {
  // Personal & Professional Details
  name: "Ramakrishna K",
  shortName: "Ramakrishna",
  role: "Embedded Hardware Engineer",
  degree: "M.Tech VLSI & Embedded Systems",
  institution: "Puducherry Technological University (PTU)",
  location: "Marakkanam, Tamil Nadu, India",

  // Hero section badge and summary
  heroBadge: "M.Tech VLSI & Embedded Systems (PTU) • Hardware Prototyping",
  headline: "Designing custom hardware, BLDC motor controllers, and intelligent robotic systems.",
  heroSummary:
    "B.Tech ECE graduate pursuing M.Tech in VLSI and Embedded Systems at Puducherry Technological University (2026–2028). Focused on embedded hardware, PCB design, power electronics, motor control, and robotics — building practical systems from concept and schematic capture to working hardware prototypes.",

  // Contact Information (Used in Hero, Contact section, and Footer)
  contact: {
    email: "ram6electronics@gmail.com",
    phone: "+91-9342245369",
    location: "Marakkanam, Tamil Nadu, India",
    availability: "Open to Embedded Hardware, PCB Design & VLSI Opportunities",
  },

  // Professional Profiles & Socials
  socials: {
    linkedin: "https://www.linkedin.com/in/ramakrishna-k-5548b526a",
    github: "https://github.com/Ramakrishna07072005",
  },

  // Resume Download Settings
  resume: {
    // Relative path to downloadable resume PDF in public/resume/
    downloadUrl: "./resume/Ramakrishna_Resume.pdf",
    // Interactive HTML resume view (synced with portfolio updates)
    viewHtmlUrl: "./resume/resume.html",
    filename: "Ramakrishna_Resume.pdf"
  },

  // Live GitHub Repositories Feed
  githubFeed: {
    enabled: true,
    username: "Ramakrishna07072005",
    limit: 4,
  },

  // Quick stats shown in Hero / Highlights banner
  highlights: [
    { label: "Active Hardware Builds", value: "IRIS & AtomQUEST BLDC" },
    { label: "B.Tech ECE Record", value: "8.46 CGPA • Rank 9" },
    { label: "Defence Electronics", value: "Chozha Win (Apr–Sep '26)" },
    { label: "National Hackathon", value: "Atom Quest '25 Semi-Finalist" },
  ]
};
