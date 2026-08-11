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

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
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
        {navItems.map((item, index) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
        ))}
      </nav>

      <a className="hire-link" href="#contact">
        <span>Hire Me</span>
        <Arrow className="icon-arrow" />
      </a>
    </header>
  );
}
