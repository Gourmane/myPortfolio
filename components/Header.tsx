"use client";

import { useEffect, useState } from "react";

const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 46 38" className="brand-mark">
      <path d="M5 33V6l18 16L41 6v27" />
      <path d="M23 22v11" />
    </svg>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -55%", threshold: [0, 0.1, 0.25] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header reveal reveal-header">
      <a href="#home" className="brand" aria-label="Mostafa Gourmane, home">
        <Mark />
        <span>Mostafa</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <nav id="primary-navigation" className={open ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
        {navItems.map((item) => {
          const sectionId = item.toLowerCase();
          const isActive = activeSection === sectionId;

          return (
          <a
            key={item}
            href={`#${sectionId}`}
            className={isActive ? "active" : ""}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
          );
        })}
      </nav>

      <a className="hire-link" href="#contact">
        <span>Hire Me</span>
        <Arrow className="icon-arrow" />
      </a>
    </header>
  );
}
