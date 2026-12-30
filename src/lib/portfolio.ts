import type { ProjectItem } from "@/types/portfolio";

/**
 * Build a properly encoded mailto URL with optional default subject and body.
 */
export function buildMailtoHref(
  email: string,
  subject?: string,
  body?: string
): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  // Encode spaces as %20 instead of + for better compatibility across mail clients.
  const normalizedQuery = query.replace(/\+/g, "%20");
  return normalizedQuery ? `mailto:${email}?${normalizedQuery}` : `mailto:${email}`;
}

/**
 * Extract unique project categories while preserving insertion order,
 * prefixed with the provided "All" label.
 */
export function getProjectCategories(
  projects: ProjectItem[],
  allLabel = "All"
): string[] {
  const categories = new Set<string>();
  for (const project of projects) {
    if (project.category.trim()) {
      categories.add(project.category.trim());
    }
  }
  return [allLabel, ...Array.from(categories)];
}

/**
 * Filter projects by category name. Returns all items when activeCategory matches allLabel.
 */
export function filterProjectsByCategory(
  projects: ProjectItem[],
  activeCategory: string,
  allLabel = "All"
): ProjectItem[] {
  if (!activeCategory || activeCategory === allLabel) {
    return projects;
  }
  return projects.filter((project) => project.category === activeCategory);
}

/**
 * Validate that a URL uses an allowed safe protocol before rendering as an href.
 */
export function isSafeExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
