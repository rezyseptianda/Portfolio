export type IconKey =
  | "code"
  | "layers"
  | "sparkles"
  | "compass"
  | "users"
  | "terminal"
  | "globe"
  | "zap"
  | "shield"
  | "target"
  | "message"
  | "book"
  | "coffee"
  | "camera"
  | "cpu"
  | "award";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "linkedin" | "github" | "instagram" | "x" | "email" | "website";
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  role: string;
  period: string;
  summary: string;
  impact: string;
  thumbnail: string;
  thumbnailAlt: string;
  tools: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface OrganizationItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface PersonalityTrait {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: IconKey;
}

export interface WorkingPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  site: {
    name: string;
    domain: string;
    locale: string;
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    ogImageAlt: string;
  };
  navigation: NavItem[];
  profile: {
    fullName: string;
    shortName: string;
    initials: string;
    role: string;
    tagline: string;
    availability: string;
    location: string;
    timezone: string;
    email: string;
    emailSubject: string;
    emailBody: string;
    cvPath: string;
    cvFileName: string;
    avatarPath: string;
    avatarAlt: string;
    socialLinks: SocialLink[];
  };
  hero: {
    greeting: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    quickMeta: QuickFact[];
    scrollLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    supportingText: string;
    highlights: string[];
    aboutStats: QuickFact[];
    techStack: string[];
    photoCaption: {
      location: string;
      status: string;
    };
    paragraphs: string[];
    facts: QuickFact[];
    skillGroups: SkillGroup[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    emptyMessage: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    allCategoriesLabel: string;
    emptyMessage: string;
    items: ProjectItem[];
  };
  organizations: {
    eyebrow: string;
    title: string;
    description: string;
    emptyMessage: string;
    items: OrganizationItem[];
  };
  personalities: {
    eyebrow: string;
    title: string;
    description: string;
    traits: PersonalityTrait[];
    principlesTitle: string;
    principles: WorkingPrinciple[];
    beyondWorkTitle: string;
    beyondWorkItems: string[];
    emptyMessage: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    responseNote: string;
    emailCardLabel: string;
    directEmailLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    downloadCvLabel: string;
  };
  footer: {
    copyrightHolder: string;
    note: string;
    backToTopLabel: string;
  };
}
