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
  objectPosition?: string;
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
    role: "Junior Web Developer Intern",
    organization: "UPT DTI Syiah Kuala University",
    period: "Aug 2026 – Present",
    location: "Banda Aceh, Indonesia",
    metric: "1 / 6",
    metricLabel: "of 50+ Applicants",
    lead: "Selected through Kemnaker's Pemagangan Nasional 2026 (Maganghub) program to engineer campus information systems—requiring React and modern web tooling across the Information System Division.",
    bullets: [
      "Architected and deployed a web-based room reservation platform in PHP & Laravel, integrating SIMPEG USK authentication to replace manual booking workflows.",
      "Streamlined scheduling and facility management across 15+ ICT and UPT DTI rooms.",
    ],
    tags: ["PHP", "Laravel", "SIMPEG USK", "React", "PostgreSQL"],
    imagePath: "/experience/upt-dti.jpeg",
    // TODO: Switch back to UPT_DTI_RESERVATION_UI + UI_CAPTURE if replacing photo with a UI screenshot
    mediaType: "ARCHIVE_DOC",
    fallbackLabel: "ICT_CENTER_COHORT",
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
    lead: "Bridged university executive leadership and technical strategy by turning institutional discussions into structured digital transformation plans.",
    bullets: [
      "Coordinated executive briefings and synthesized strategic technical minutes across institutional partnerships, including PLN and regional/academic partners.",
      "Structured alignment briefs and follow-up actions around campus-wide ICT blueprints and university-level digital initiatives.",
    ],
    tags: [
      "ICT Blueprint",
      "Stakeholder Strategy",
      "Executive Briefings",
      "Digital Transformation",
    ],
    imagePath: "/experience/vr4-strategy.jpeg",
    mediaType: "ARCHIVE_DOC",
    fallbackLabel: "INSTITUTIONAL_ARCHIVE",
  },
  {
    id: "03",
    code: "[DOSSIER_03 · FIELD_3D]",
    filters: ["GLOBAL & STRATEGY", "TEACHING"],
    role: "Teaching Assistant (Fieldwork Supporter)",
    // TODO: Optionally add full EBA Consortium acronym if verified
    organization: "EBA Consortium · Syiah Kuala University",
    period: "Jul 2025",
    location: "Banda Aceh, Indonesia",
    metric: "7+",
    metricLabel: "Countries Coached",
    lead: "Coached 20+ international delegates in digital heritage preservation during a 7-day international consortium field operation alongside Keio University research staff.",
    bullets: [
      "Delivered hands-on 3D photogrammetry training using Meshroom to convert field imagery into digital 3D models.",
      "Guided on-site acquisition combining 3D scanning, 360° photography, and drone operations.",
      "Facilitated 6 cross-cultural technical mentorship sessions entirely in English.",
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
    lead: "Replaced fragmented manual asset tracking at Banda Aceh's regional vehicle tax office with an offline-capable desktop application tailored to staff workflows.",
    bullets: [
      "Architected and built a Python & Tkinter GUI inventory system cutting duplication and manual tracking errors across institutional inventory records.",
      "Engineered automated Excel recapitulation exports to speed up asset auditing and institutional reporting.",
      "Applied Human-Centered Design through direct observation and two stakeholder interviews to align backend logic with staff needs.",
    ],
    tags: ["Python", "Tkinter", "HCD", "Excel Automation", "Desktop GUI"],
    imagePath: "/experience/samsat-gui.jpeg",
    objectPosition: "object-[center_15%]",
    // TODO: Switch back to SAMSAT_INVENTORY_GUI + UI_CAPTURE if replacing photo with a GUI screenshot
    mediaType: "FIELD_PHOTO",
    fallbackLabel: "SAMSAT_STAKEHOLDER_SESSION",
  },
  {
    id: "05",
    code: "[DOSSIER_05 · HCI_LAB]",
    filters: ["TEACHING"],
    role: "Assistant Lecturer (HCI)",
    organization: "Syiah Kuala University",
    period: "Sep 2024 – Dec 2025",
    location: "Banda Aceh, Indonesia",
    metric: "87→92",
    metricLabel: "Avg Score (/100) · 100% Pass",
    lead: "Guided two cohorts of Computer Engineering students from foundational UX principles to shippable mobile and web prototypes.",
    bullets: [
      "Facilitated practicum labs for 40+ (2024) and 50+ (2025) students—guiding 90+ total to deliver HCI-compliant Figma prototypes.",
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
    fallbackLabel: "HCI_PRACTICUM_SESSION",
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
