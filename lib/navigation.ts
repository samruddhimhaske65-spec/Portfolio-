export type NavSectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export interface NavItem {
  id: NavSectionId;
  label: string;
  href: `#${NavSectionId}`;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

/**
 * Returns reduced-motion-safe scroll behavior.
 */
export function getPreferredScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

/**
 * Smoothly scrolls to a section ID if it exists in the DOM.
 * Returns true when scrolling was handled.
 */
export function scrollToSection(sectionId: string): boolean {
  const behavior = getPreferredScrollBehavior();
  const target = document.getElementById(sectionId);

  if (target) {
    target.scrollIntoView({ behavior, block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);
    return true;
  }

  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, "", "#home");
    return true;
  }

  return false;
}
