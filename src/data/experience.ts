export type ExperienceCategory =
  | "ALL"
  | "ENGINEERING"
  | "GLOBAL & STRATEGY"
  | "TEACHING";

export type ExperienceMediaType =
  | "UI_CAPTURE"
  | "ARCHIVE_DOC"
  | "FIELD_PHOTO"
  | "LAB_ARCHIVE";

export interface ExperienceExternalLink {
  label: string;
  url: string;
}

export interface DossierEntry {
  id: string;
  code: string;
  filters: Exclude<ExperienceCategory, "ALL">[];
  role: string;
  organization: string;
  period: string;
  location: string;
  metric: string;
  metricLabel: string;
  lead: string;
  bullets: string[];
  tags: string[];
  imagePath: string;
  mediaType: ExperienceMediaType;
  fallbackLabel: string;
  externalLink?: ExperienceExternalLink;
}

export const EXPERIENCE_FILTERS: readonly ExperienceCategory[] = [
  "ALL",
  "ENGINEERING",
  "GLOBAL & STRATEGY",
  "TEACHING",
] as const;

export const EXPERIENCE_HEADER = {
  eyebrow: "02 / WORK EXPERIENCE",
  headline: "Field notes from building systems, research, and teams.",
  subcopy:
    "Five roles across campus infrastructure, gov-tech, executive strategy, international fieldwork, and HCI mentoring.",
} as const;

export const EXPERIENCE_DOSSIERS: DossierEntry[] = [
  {
    id: "01",
    code: "[DOSSIER_01 · FULL_STACK]",
    filters: ["ENGINEERING"],
    role: "Junior Web Developer (Maganghub)",
    organization: "UPT DTI Syiah Kuala University",
    period: "Aug 2026 – Present",
    location: "Banda Aceh, Indonesia",
    metric: "1 / 6",
    metricLabel: "of 50+ Applicants",
    lead: "Selected through Kemnaker's Pemagangan Nasional 2026 program to engineer campus-wide information systems inside the Information System Division.",
    bullets: [
      "Architected and deployed a full-stack web-based room reservation platform to digitize manual booking workflows.",
      "Streamlined scheduling and facility management across 15+ ICT and UPT DTI rooms using React, Vite, Tailwind CSS, and PostgreSQL.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "PostgreSQL", "Full-Stack"],
    imagePath: "/experience/upt-dti.jpeg",
    mediaType: "ARCHIVE_DOC",
    fallbackLabel: "UPT_DTI_RESERVATION_UI",
  },
  {
    id: "02",
    code: "[DOSSIER_02 · STRATEGY]",
    filters: ["GLOBAL & STRATEGY"],
    role: "Executive Secretary to Vice Rector IV",
    organization: "Syiah Kuala University",
    period: "May 2026 – Aug 2026",
    location: "Banda Aceh, Indonesia",
    metric: "5+",
    metricLabel: "Institutional Partners",
    lead: "Bridged executive leadership and technical strategy by turning institutional discussions into structured digital transformation plans.",
    bullets: [
      "Coordinated executive briefings and synthesized strategic technical minutes across institutional partnerships, including PLN.",
      "Supported key alignment discussions around campus-wide TIK blueprints and university-level digital initiatives.",
    ],
    tags: [
      "TIK Blueprint",
      "Stakeholder Strategy",
      "Executive Briefings",
      "Digital Transformation",
    ],
    imagePath: "/experience/vr4-strategy.jpeg",
    mediaType: "ARCHIVE_DOC",
    fallbackLabel: "TIK_BLUEPRINT_BRIEFING",
  },
  {
    id: "03",
    code: "[DOSSIER_03 · FIELD_3D]",
    filters: ["GLOBAL & STRATEGY", "TEACHING"],
    role: "Teaching Assistant (Fieldwork Supporter)",
    organization: "EBA Consortium · Syiah Kuala University",
    period: "Jul 2025",
    location: "Banda Aceh, Indonesia",
    metric: "7+",
    metricLabel: "Countries Coached",
    lead: "Coached 20+ international delegates in digital heritage preservation during a 7-day field operation alongside Keio University research staff.",
    bullets: [
      "Delivered hands-on technical training on 3D photogrammetry with Meshroom to convert 2D field photos into accurate 3D digital models.",
      "Guided on-site acquisition integrating 3D scanning, 360-degree photography, and drone operations.",
      "Facilitated 6 cross-cultural technical mentorship sessions entirely in English connecting local experts and international delegates.",
    ],
    tags: [
      "Meshroom 3D",
      "Drone Ops",
      "360° Capture",
      "English Mentorship",
      "Cross-Cultural",
    ],
    externalLink: {
      label: "Read Fieldwork Documentation",
      url: "https://eba.soi.asia/usk-digital-preservation-2025-report/",
    },
    imagePath: "/experience/eba-fieldwork.jpg",
    mediaType: "FIELD_PHOTO",
    fallbackLabel: "EBA_3D_PHOTOGRAMMETRY",
  },
  {
    id: "04",
    code: "[DOSSIER_04 · GOV_TECH]",
    filters: ["ENGINEERING"],
    role: "IT Developer Intern",
    organization: "SAMSAT Banda Aceh",
    period: "Jan 2025 – Feb 2025",
    location: "Banda Aceh, Indonesia",
    metric: "100+",
    metricLabel: "Assets Managed",
    lead: "Replaced fragmented manual asset tracking with an offline-capable desktop application tailored directly to government staff workflows.",
    bullets: [
      "Architected and built a Python & Tkinter GUI inventory system cutting duplication and manual tracking errors across daily logs.",
      "Engineered automated Excel recapitulation exports to speed up asset auditing and institutional reporting.",
      "Applied Human-Centered Design through direct observation and 2 stakeholder interviews to align backend logic with staff needs.",
    ],
    tags: ["Python", "Tkinter", "HCD", "Excel Automation", "Desktop GUI"],
    imagePath: "/experience/samsat-gui.jpeg",
    mediaType: "ARCHIVE_DOC",
    fallbackLabel: "SAMSAT_INVENTORY_GUI",
  },
  {
    id: "05",
    code: "[DOSSIER_05 · HCI_LAB]",
    filters: ["TEACHING"],
    role: "Assistant Lecturer — HCI",
    organization: "Syiah Kuala University",
    period: "Sep 2024 – 2025", // TODO: Confirm exact end month for HCI Assistant Lecturer
    location: "Banda Aceh, Indonesia",
    metric: "87→92",
    metricLabel: "Avg · 100% Pass",
    lead: "Guided two cohorts of Computer Engineering students from foundational UX principles to shippable mobile and web prototypes.",
    bullets: [
      "Facilitated practicum labs for 40+ students (2024) and 50+ students (2025), enabling 90+ students to deliver HCI-compliant Figma prototypes.",
      "Iteratively refined lab modules and mentoring between cohorts to strengthen UX consistency, critique quality, and project readiness.",
    ],
    tags: [
      "HCI Principles",
      "Figma",
      "UI/UX Mentoring",
      "Curriculum Iteration",
    ],
    imagePath: "/experience/hci-lab.jpeg",
    mediaType: "LAB_ARCHIVE",
    fallbackLabel: "HCI_FIGMA_PRACTICUM",
  },
];

export function filterExperienceDossiers(
  entries: DossierEntry[],
  activeFilter: ExperienceCategory
): DossierEntry[] {
  if (activeFilter === "ALL") {
    return entries;
  }
  return entries.filter((entry) => entry.filters.includes(activeFilter));
}
