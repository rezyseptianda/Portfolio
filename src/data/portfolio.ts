import type { PortfolioData } from "@/types/portfolio";

/**
 * Centralized portfolio content for Rezy Septianda.
 *
 * Update this single file to customize your bio, contact email, social links,
 * work experience, projects, organizational roles, and personality highlights
 * without touching any layout or component files.
 *
 * Before publishing to https://rezyseptianda.com:
 * 1. Replace the placeholder PDF at `public/cv/Rezy-Septianda-CV.pdf` with your real CV.
 * 2. Update `profile.email`, `profile.socialLinks`, and any project URLs below.
 * 3. Swap `public/images/hero-visual.svg` and project thumbnails with your own visuals if desired.
 */
export const portfolioData: PortfolioData = {
  site: {
    name: "Rezy Septianda",
    domain: "https://rezyseptianda.site",
    locale: "en_US",
    title: "Rezy Septianda — Product-Minded Software Engineer & Frontend Builder",
    description:
      "Official portfolio of Rezy Septianda. Explore selected engineering projects, work experience, organizational leadership, and working principles. Available for full-time roles and international collaborations.",
    keywords: [
      "Rezy Septianda",
      "Rezy Septianda portfolio",
      "Software Engineer",
      "Frontend Engineer",
      "Full-Stack Developer",
      "React Developer",
      "Next.js Developer",
      "TypeScript",
      "Indonesia Software Engineer",
    ],
    ogImage: "/opengraph-image",
    ogImageAlt: "Rezy Septianda — Personal Portfolio",
  },

  navigation: [
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "Organizations", href: "#organizations", sectionId: "organizations" },
    { label: "Personalities", href: "#personalities", sectionId: "personalities" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],

  profile: {
    fullName: "Rezy Septianda",
    shortName: "Rezy",
    initials: "RS",
    role: "Software Engineer & Product-Minded Builder",
    tagline:
      "I craft fast, accessible, and thoughtfully structured web applications that help teams move clearly from idea to shipped product.",
    availability: "Open to full-time roles & remote collaborations",
    location: "Banda Aceh, ID (Remote-ready)",
    timezone: "UTC+7 (WIB)",
    email: "hello@rezyseptianda.com",
    emailSubject: "Opportunity / Collaboration with Rezy Septianda",
    emailBody:
      "Hi Rezy,\n\nI came across your portfolio at rezyseptianda.com and would love to discuss...",
    cvPath: "/cv/Rezy-Septianda-CV.pdf",
    cvFileName: "Rezy-Septianda-CV.pdf",
    avatarPath: "/images/hero-visual.svg",
    avatarAlt: "Minimalist editorial portrait frame representing Rezy Septianda",
    socialLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/rezyseptianda",
        handle: "in/rezyseptianda",
        platform: "linkedin",
      },
      {
        label: "GitHub",
        href: "https://github.com/rezyseptianda",
        handle: "@rezyseptianda",
        platform: "github",
      },
      {
        label: "Instagram",
        href: "https://instagram.com/rezyseptianda",
        handle: "@rezyseptianda",
        platform: "instagram",
      },
    ],
  },

  hero: {
    greeting: "Hello, I am Rezy Septianda",
    headline: "Building clear, resilient digital products that feel effortless to use.",
    subheadline:
      "I combine modern React, Next.js, and TypeScript engineering with strong product judgment and collaborative leadership—turning complex workflows into fast, memorable web experiences for recruiters, startups, and global teams.",
    primaryCtaLabel: "Download CV",
    secondaryCtaLabel: "Get in Touch",
    quickMeta: [
      { label: "Focus", value: "Frontend & Full-Stack Web" },
      { label: "Core Stack", value: "React · Next.js · TypeScript" },
      { label: "Working Style", value: "Async & Remote Friendly" },
    ],
    scrollLabel: "Scroll to explore",
  },

  about: {
    eyebrow: "01 / About Me",
    title: "Engineering clarity, with a human perspective.",
    lead: "I'm a Computer Engineering graduate building real-world solutions across Mobile Apps, Web Development, and On-Device AI.",
    supportingText:
      "IEEE COSITE 2025 published researcher and PIMNAS 37 finalist turning complex ideas into intuitive, impactful digital products.",
    highlights: ["IEEE COSITE 2025", "PIMNAS 37"],
    aboutStats: [
      { value: "3.58", label: "Cum Laude GPA" },
      { value: "5+", label: "Projects Shipped" },
      { value: "4", label: "National & Int'l Honors" },
    ],
    techStack: [
      "Flutter",
      "React & Tailwind",
      "YOLOv11 / TFLite",
      "PostgreSQL",
      "UI/UX & Figma",
    ],
    photoCaption: {
      location: "Banda Aceh, ID",
      status: "Open to Work",
    },
    paragraphs: [
      "I am a software engineer focused on building modern web interfaces and maintainable full-stack applications. Whether architecting a reusable component system, optimizing page speed for global search visibility, or collaborating with designers and product managers, I prefer simple solutions that age well.",
      "Outside of shipping code, I enjoy stepping into organizational roles, mentoring peers, and documenting decisions clearly so distributed teams can move faster without guesswork. I thrive in environments that value curiosity, ownership, and thoughtful communication.",
    ],
    facts: [
      { label: "Location", value: "Indonesia" },
      { label: "Timezone", value: "UTC+7 (Overlap with APAC & EU)" },
      { label: "Languages", value: "English & Indonesian" },
      { label: "Availability", value: "Immediate / Flexible" },
    ],
    skillGroups: [
      {
        category: "Frontend & UI",
        items: [
          "React",
          "Next.js (App Router)",
          "TypeScript",
          "Tailwind CSS",
          "Framer Motion",
          "Accessible HTML/ARIA",
        ],
      },
      {
        category: "Backend & Data",
        items: [
          "Node.js",
          "REST APIs",
          "PostgreSQL",
          "Prisma",
          "Input Validation",
          "Authentication Flows",
        ],
      },
      {
        category: "Engineering & Delivery",
        items: [
          "Git & GitHub",
          "Vercel Deployment",
          "SEO & Core Web Vitals",
          "Design Systems",
          "Technical Documentation",
          "Agile Collaboration",
        ],
      },
    ],
  },

  experience: {
    eyebrow: "02 / Work Experience",
    title: "Field notes from building systems, research, and teams.",
    description:
      "Five roles across campus infrastructure, gov-tech, executive strategy, international fieldwork, and HCI mentoring.",
    emptyMessage: "No work experience entries match this filter.",
    // Verified dossier entries live in `src/data/experience.ts` (`EXPERIENCE_DOSSIERS`).
    items: [],
  },

  projects: {
    eyebrow: "03 / Selected Projects",
    title: "Things I built to solve real problems.",
    description:
      "Selected AI, mobile, web, IoT, and UI/UX builds—engineered from research prototypes to institutional deployments.",
    allCategoriesLabel: "All",
    emptyMessage: "No projects match the selected category yet.",
    // Verified project archive lives in `src/data/projects.ts` (`PROJECTS_ARCHIVE`).
    items: [],
  },

  organizations: {
    eyebrow: "04 / Organizational Experiences",
    title: "Leadership, communities, and teamwork beyond code.",
    description:
      "Experiences that shaped how I coordinate people, organize events, and communicate across different disciplines.",
    emptyMessage: "Organizational experience entries will be updated soon.",
    items: [
      {
        id: "org-1",
        title: "Head of Technology & Media",
        role: "Division Lead",
        organization: "Student Technology Community (Sample Entry)",
        location: "Indonesia",
        period: "2023 — 2024",
        summary:
          "Coordinated technical workshops, internal digital tools, and publication schedules for a cross-disciplinary student organization.",
        highlights: [
          "Organized hands-on web development sessions covering Git workflows, responsive design, and deployment basics.",
          "Led a small volunteer squad to ship event registration pages ahead of schedule.",
        ],
        tools: ["Event Coordination", "Mentoring", "Notion", "GitHub"],
      },
      {
        id: "org-2",
        title: "Program Committee Member",
        role: "Operations & Speaker Liaison",
        organization: "Campus Innovation Summit (Sample Entry)",
        location: "Indonesia",
        period: "2022 — 2023",
        summary:
          "Helped design event agendas, align speaker briefs, and keep session timelines running smoothly for attendees.",
        highlights: [
          "Maintained clear run-of-show documentation across technical, creative, and logistics teams.",
          "Gathered post-event participant feedback to refine future workshop formats.",
        ],
        tools: ["Stakeholder Communication", "Scheduling", "Documentation"],
      },
      {
        id: "org-3",
        title: "Peer Study Facilitator",
        role: "Volunteer Mentor",
        organization: "Frontend Study Group (Sample Entry)",
        location: "Remote",
        period: "2022",
        summary:
          "Facilitated weekly peer reviews where beginners practiced semantic HTML, CSS layout, and core JavaScript fundamentals.",
        highlights: [
          "Reviewed pull requests with constructive, approachable feedback focused on readability and accessibility.",
        ],
        tools: ["Code Review", "Teaching", "HTML/CSS", "JavaScript"],
      },
    ],
  },

  personalities: {
    eyebrow: "05 / Personalities & How I Work",
    title: "What it feels like to work with me.",
    description:
      "Skills get products built; personality determines how enjoyable and sustainable the collaboration feels along the way.",
    traits: [
      {
        id: "trait-structured",
        title: "Structured Thinker",
        subtitle: "Calm in ambiguity",
        description:
          "I enjoy breaking broad, messy ideas into concise milestones, clean interfaces, and clear written notes everyone can follow.",
        icon: "compass",
      },
      {
        id: "trait-curious",
        title: "Genuinely Curious",
        subtitle: "Always learning the why",
        description:
          "Before picking a library or pattern, I ask what problem it solves for the user and how easy it will be to maintain six months later.",
        icon: "sparkles",
      },
      {
        id: "trait-collaborative",
        title: "Team-First Communicator",
        subtitle: "Async & empathetic",
        description:
          "I write proactive updates, welcome candid feedback, and bridge naturally between design details and technical constraints.",
        icon: "users",
      },
      {
        id: "trait-detail",
        title: "Detail-Oriented Builder",
        subtitle: "Polish without bloat",
        description:
          "Spacing rhythm, keyboard focus rings, responsive states, and fast page loads matter to me—subtle craft creates real trust.",
        icon: "target",
      },
    ],
    principlesTitle: "Working Principles",
    principles: [
      {
        number: "01",
        title: "Clarity over cleverness",
        description:
          "Readable code and straightforward UI beat flashy abstractions every time.",
      },
      {
        number: "02",
        title: "Ship small, iterate thoughtfully",
        description:
          "Real user feedback sharpens decisions faster than endless internal debate.",
      },
      {
        number: "03",
        title: "Leave systems better than found",
        description:
          "Consistent tokens, clean documentation, and honest tests compound over time.",
      },
    ],
    beyondWorkTitle: "Outside the Editor",
    beyondWorkItems: [
      "Exploring minimalist editorial design & typography",
      "Documenting technical notes & workflows",
      "Coffee walks & recharge time away from screens",
      "Following international remote-first product teams",
    ],
    emptyMessage: "Personality highlights will be updated soon.",
  },

  contact: {
    eyebrow: "06 / Contact",
    title: "Let us build something thoughtful together.",
    description:
      "Whether you are hiring for a software engineering role, looking for a reliable collaborator on an international project, or simply want to connect—send an email directly.",
    responseNote: "Typically replies within 24 hours (UTC+7).",
    emailCardLabel: "Direct Email",
    directEmailLabel: "Send Email",
    copyEmailLabel: "Copy Email",
    copiedEmailLabel: "Email Copied",
    downloadCvLabel: "Download CV (PDF)",
  },

  footer: {
    copyrightHolder: "Rezy Septianda",
    note: "Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.",
    backToTopLabel: "Back to top",
  },
};
