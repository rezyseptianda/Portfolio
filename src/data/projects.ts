export type ProjectCategory =
  | "ALL"
  | "AI & MOBILE"
  | "WEB & SYSTEMS"
  | "IOT"
  | "UI/UX";

export type ProjectSource = "cv" | "archive" | "personal";

export type ProjectStatus =
  | "Published"
  | "Shipped"
  | "Finalist"
  | "Awarded"
  | "Prototype"
  | "Internal";

export type BlueprintMotif =
  | "CV_BOUNDING_BOX_RETICLE"
  | "TELEMETRY_DASHBOARD_GRID"
  | "IOT_SENSOR_TOPOLOGY"
  | "MOBILE_WIREFRAME_FLOW"
  | "RESERVATION_MATRIX_UI"
  | "DESKTOP_INVENTORY_SCHEMA";

export type ProjectPreviewMode = "stage" | "composed";
export type ProjectPreviewFrame = "none" | "browser" | "phone" | "desktop";

export interface ProjectLinks {
  github?: string;
  live?: string;
  article?: string;
  prototype?: string;
}

export interface ProjectEntry {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "ALL">;
  year: string;
  featured: boolean;
  source: ProjectSource;
  status: ProjectStatus;
  role: string;
  impactHook: string;
  heroMetric: string;
  metricLabel: string;
  summary: string;
  highlights: string[];
  tags: string[];
  links?: ProjectLinks;
  imagePath: string;
  blueprintMotif: BlueprintMotif;
  /** Optional preview mode: "stage" (uncropped subject over blurred backdrop) or "composed" (full-bleed composite export). */
  previewMode?: ProjectPreviewMode;
  /** Optional separate atmospheric photo path behind the subject when previewMode is "stage". */
  previewBackdrop?: string;
  /** Optional minimal window/device chrome frame for uncomposed screenshots in "stage" mode. */
  previewFrame?: ProjectPreviewFrame;
}

export const PROJECT_FILTERS: readonly ProjectCategory[] = [
  "ALL",
  "AI & MOBILE",
  "WEB & SYSTEMS",
  "IOT",
  "UI/UX",
] as const;

export const PROJECTS_HEADER = {
  eyebrow: "03 / SELECTED PROJECTS",
  headline: "Things I built to solve real problems.",
  subcopy:
    "Selected AI, mobile, web, IoT, and UI/UX builds—engineered from research prototypes to institutional deployments.",
  githubProfileUrl: "https://github.com/rezyseptianda",
} as const;

/**
 * Verified project archive.
 *
 * HOW TO ADD A FUTURE PROJECT (non-CV / personal / archive):
 * 1. Drop a screenshot or 1600x1000 / 4:3 composite into `public/projects/<slug>.jpg` (optional; falls back to SVG blueprint).
 * 2. Append one typed `ProjectEntry` object to `PROJECTS_ARCHIVE` below:
 *    {
 *      id: "07", slug: "my-build", code: "[07 · PERSONAL_LAB]", title: "MY BUILD",
 *      subtitle: "...", category: "WEB & SYSTEMS", year: "2026", featured: false,
 *      source: "personal", status: "Shipped", role: "...", impactHook: "...",
 *      heroMetric: "...", metricLabel: "...", summary: "...", highlights: ["..."],
 *      tags: ["Next.js", "TypeScript"], links: { github: "https://..." },
 *      imagePath: "/projects/my-build.jpg", blueprintMotif: "RESERVATION_MATRIX_UI",
 *      previewMode: "stage", previewFrame: "browser",
 *    }
 * 3. Row numbers, bracket caption counters, filter counts, reel slides, and grid cards update automatically.
 */
export const PROJECTS_ARCHIVE: ProjectEntry[] = [
  {
    id: "01",
    slug: "temankamu",
    code: "[01 · IEEE_COSITE_2025]",
    title: "TEMANKAMU",
    subtitle: "Real-Time Pharmaceutical Drug Identification App",
    category: "AI & MOBILE",
    year: "2025",
    featured: true,
    source: "cv",
    status: "Published",
    role: "Lead Researcher & Mobile AI Developer",
    impactHook: "IEEE COSITE '25 · 90% Accuracy",
    heroMetric: "90%",
    metricLabel: "Model Accuracy (On-Device)",
    summary:
      "Real-time mobile computer vision app using YOLOv11 optimized with TensorFlow Lite to identify pharmaceutical drugs on resource-constrained mobile devices.",
    highlights: [
      "Engineered and optimized YOLOv11 object detection inference to run accurately on mobile hardware with 90% accuracy.",
      "Authored and presented findings at IEEE COSITE 2025 to 20+ participants.",
      "Awarded full academic thesis exemption (proposal seminar and final defense) for research excellence.",
    ],
    tags: ["YOLOv11", "TensorFlow Lite", "Flutter", "Python", "Computer Vision"],
    links: {
      github: "https://github.com/rezyseptianda/TemanKamu",
    },
    imagePath: "/projects/temankamu.jpg",
    blueprintMotif: "CV_BOUNDING_BOX_RETICLE",
    previewMode: "stage",
    previewFrame: "none",
  },
  {
    id: "03",
    slug: "ecoflow",
    code: "[03 · PIMNAS_37]",
    title: "ECOFLOW",
    subtitle: "IoT Irrigation Waste Management System",
    category: "IOT",
    year: "2024",
    featured: true,
    source: "cv",
    status: "Finalist",
    role: "Lead Hardware-Software Engineer",
    impactHook: "PIMNAS 37 Finalist · PKM Grant",
    heroMetric: "PIMNAS 37",
    metricLabel: "National Finalist & PKM Grant",
    summary:
      "Automated ESP32-based irrigation waste monitoring system paired with a synchronized Flutter mobile app for real-time telemetry and accumulation alerts.",
    highlights: [
      "Led end-to-end engineering execution from hardware-software co-design (ESP32, MQTT, Firebase) to field testing.",
      "Secured a competitive Kemendikbudristek PKM national research grant and represented Syiah Kuala University at the PIMNAS ke-37 National Finals (Oct 2024).",
    ],
    tags: ["Flutter", "ESP32", "MQTT", "Firebase", "IoT"],
    links: {
      article: "https://usk.ac.id/usk-lepas-kontingen-pimnas-ke-37/", // TODO: Insert verified EcoFlow PIMNAS article URL
    },
    imagePath: "/projects/ecoflow.jpg",
    blueprintMotif: "IOT_SENSOR_TOPOLOGY",
    previewMode: "stage",
    previewFrame: "none",
  },
  {
    id: "02",
    slug: "maintenx",
    code: "[02 · ASAH_CAPSTONE]",
    title: "MAINTENX",
    subtitle: "Predictive Maintenance Co-Pilot",
    category: "WEB & SYSTEMS",
    year: "2025",
    featured: true,
    source: "cv",
    status: "Shipped",
    role: "Frontend Developer (Capstone)",
    impactHook: "Dicoding × Accenture Capstone",
    heroMetric: "2025",
    metricLabel: "ASAH Independent Study",
    summary:
      "Responsive React.js web dashboard for an AI-driven predictive maintenance platform visualizing real-time industrial equipment health and telemetry.",
    highlights: [
      "Integrated backend REST APIs to stream and display real-time machine diagnostics and telemetry indicators.",
      "Delivered the end-to-end front-end interface as the capstone project for the Dicoding x Accenture ASAH (React & Back-End with AI) cohort.",
    ],
    tags: ["React.js", "JavaScript", "REST API", "Predictive Analytics"],
    links: {
      github:
        "https://github.com/rezyseptianda/MaintenX-Capstone-Project-A25-CS057",
    },
    imagePath: "/projects/maintenx.jpg",
    blueprintMotif: "TELEMETRY_DASHBOARD_GRID",
    previewMode: "stage",
    previewFrame: "browser",
  },
  {
    id: "04",
    slug: "foodsaver",
    code: "[04 · NATIONAL_UIUX]",
    title: "FOODSAVER",
    subtitle: "Mobile Food-Waste UX Prototype",
    category: "UI/UX",
    year: "2024",
    featured: true,
    source: "cv",
    status: "Awarded",
    role: "UI/UX Co-Designer",
    impactHook: "2nd Place National UI/UX",
    heroMetric: "2nd",
    metricLabel: "National UI/UX Winner",
    summary:
      "Human-Centered mobile application prototype co-designed in Figma applying HCI methodologies for the Computer Multi-Challenge Day national competition.",
    highlights: [
      "Applied structured Human-Computer Interaction (HCI) methodologies to craft user flows and high-fidelity mobile screens in Figma.",
      "Won 2nd Place at the National UI/UX Design Competition, Computer Multi-Challenge Day, HIMATEKKOM (Oct 2024).",
    ],
    tags: ["Figma", "HCI", "UI/UX Design", "Mobile Prototyping"],
    links: {
      prototype: "https://www.figma.com/proto/snSwiDOPUYfpDuENJqSPAn/FoodSaver?page-id=0%3A1&node-id=551-5816&starting-point-node-id=551%3A5739&t=MLsZvybTeV2mYsP3-1", // TODO: Insert verified FoodSaver Figma prototype URL
    },
    imagePath: "/projects/foodsaver.jpeg",
    blueprintMotif: "MOBILE_WIREFRAME_FLOW",
    previewMode: "stage",
    previewFrame: "none",
  },
  {
    id: "05",
    slug: "upt-dti-booking",
    code: "[05 · INSTITUTIONAL_WEB]",
    title: "UPT DTI BOOKING",
    subtitle: "Campus Facility Room Reservation Platform",
    category: "WEB & SYSTEMS",
    year: "2026",
    featured: true,
    source: "cv",
    status: "Shipped",
    role: "Junior Web Developer (Maganghub)",
    impactHook: "15+ Campus Facilities Digitized",
    heroMetric: "15+",
    metricLabel: "ICT / UPT DTI Facilities",
    summary:
      "Full-stack web-based room reservation system built at UPT DTI Syiah Kuala University to replace manual booking workflows across campus facilities.",
    highlights: [
      "Architected and deployed the platform with React, Vite, Tailwind CSS, and PostgreSQL during Kemnaker's Pemagangan Nasional 2026 internship.",
      "Digitized manual reservation requests and scheduling visibility across 15+ ICT and UPT DTI rooms.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "PostgreSQL", "Full-Stack"],
    imagePath: "/projects/upt-dti-booking.jpg",
    blueprintMotif: "RESERVATION_MATRIX_UI",
    previewMode: "stage",
    previewFrame: "browser",
  },
  {
    id: "06",
    slug: "samsat-inventory",
    code: "[06 · GOV_TECH_GUI]",
    title: "SAMSAT INVENTORY",
    subtitle: "Offline Desktop Asset Management GUI",
    category: "WEB & SYSTEMS",
    year: "2025",
    featured: true,
    source: "cv",
    status: "Internal",
    role: "IT Developer Intern",
    impactHook: "100+ Assets · Offline Gov-Tech",
    heroMetric: "100+",
    metricLabel: "Inventory Items Managed",
    summary:
      "Offline-capable Python & Tkinter desktop inventory application built for SAMSAT Banda Aceh to eliminate duplicate records and accelerate asset auditing.",
    highlights: [
      "Applied Human-Centered Design via direct observation and 2 stakeholder interviews to match backend logic and UI flows to staff operations.",
      "Engineered automated Excel recapitulation exports to streamline institutional reporting.",
    ],
    tags: ["Python", "Tkinter", "HCD", "Excel Automation", "Desktop GUI"],
    imagePath: "/projects/samsat-inventory.jpg",
    blueprintMotif: "DESKTOP_INVENTORY_SCHEMA",
    previewMode: "stage",
    previewFrame: "desktop",
  },
];

export function getProjectTagCode(project: ProjectEntry): string {
  return project.code.replace(/^\[\d+\s*·\s*/, "").replace(/\]$/, "");
}

export function formatProjectCaption(
  project: ProjectEntry,
  displayIndex: number,
  totalCount: number
): string {
  const pos = String(displayIndex + 1).padStart(2, "0");
  const total = String(totalCount).padStart(2, "0");
  return `[${pos}/${total} · ${getProjectTagCode(project)}]`;
}

export function filterProjects(
  entries: ProjectEntry[],
  activeCategory: ProjectCategory,
  featuredOnly = false
): ProjectEntry[] {
  return entries.filter((entry) => {
    if (featuredOnly && !entry.featured) return false;
    if (activeCategory === "ALL") return true;
    return entry.category === activeCategory;
  });
}

export function getProjectCounts(
  entries: ProjectEntry[],
  featuredOnly = false
): Record<ProjectCategory, number> {
  const scoped = featuredOnly
    ? entries.filter((entry) => entry.featured)
    : entries;

  return {
    ALL: scoped.length,
    "AI & MOBILE": scoped.filter((e) => e.category === "AI & MOBILE").length,
    "WEB & SYSTEMS": scoped.filter((e) => e.category === "WEB & SYSTEMS").length,
    IOT: scoped.filter((e) => e.category === "IOT").length,
    "UI/UX": scoped.filter((e) => e.category === "UI/UX").length,
  };
}
