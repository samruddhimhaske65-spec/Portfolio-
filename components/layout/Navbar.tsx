"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  NAV_ITEMS,
  scrollToSection,
  type NavItem,
  type NavSectionId,
} from "@/lib/navigation";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

const SCROLL_THRESHOLD = 16;

export function Navbar() {
  const [activeId, setActiveId] = useState<NavSectionId>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Track scroll position for subtle header backdrop transition and bottom-of-page active state
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > SCROLL_THRESHOLD);

      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom && document.getElementById("contact")) {
        setActiveId("contact");
      } else if (scrollY < 120) {
        setActiveId("home");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track visible section to highlight the active nav link
  useEffect(() => {
    const observedSections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (observedSections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveId(id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape, outside click, or resize to desktop
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [isMobileMenuOpen]);

  const handleNavSelect = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
      setIsMobileMenuOpen(false);
      if (scrollToSection(item.id)) {
        event.preventDefault();
        setActiveId(item.id);
      }
    },
    []
  );

  const handleLogoClick = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveId("home");
    scrollToSection("home");
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "bg-background/45 backdrop-blur-md border-b border-white/[0.05]"
      )}
    >
      <div className="container-portfolio flex h-16 items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={handleLogoClick}
          className="group relative inline-flex items-center text-lg font-semibold tracking-tight text-white transition-colors duration-200 hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary rounded-md sm:text-xl"
        >
          <span>Samruddhi</span>
          <span className="text-accent-primary transition-colors duration-200 group-hover:text-accent-secondary">
            .
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  item={item}
                  isActive={activeId === item.id}
                  variant="desktop"
                  onSelect={handleNavSelect}
                />
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/70 text-white transition-all duration-200 hover:border-accent-primary/50 hover:bg-surface-elevated hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary cursor-pointer"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence initial={false}>
        {isMobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_STANDARD }}
            className="overflow-hidden border-t border-border/80 bg-surface/95 backdrop-blur-xl md:hidden"
          >
            <ul className="container-portfolio flex flex-col gap-1.5 py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink
                    item={item}
                    isActive={activeId === item.id}
                    variant="mobile"
                    onSelect={handleNavSelect}
                  />
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
