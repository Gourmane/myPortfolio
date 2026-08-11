"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Project = {
  title: string;
  description: string;
  eyebrow: string;
  tags: Array<{ label: string; tone: string }>;
  preview: ReactNode;
};

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.82a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function DashboardPreview() {
  return (
    <div className="project-preview dashboard-preview" aria-hidden="true">
      <div className="preview-bar">
        <span className="preview-brand"><i />Fixora</span>
        <span className="preview-search" />
      </div>
      <div className="dashboard-layout">
        <div className="dashboard-nav">
          <span className="is-selected" />
          <span />
          <span />
          <span />
        </div>
        <div className="dashboard-main">
          <div className="preview-caption"><span>Tickets overview</span><i>7 days</i></div>
          <div className="chart-stage">
            <span className="chart-grid" />
            <svg viewBox="0 0 320 90" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ff3344" stopOpacity=".35" />
                  <stop offset="1" stopColor="#ff3344" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 74 34 57 69 61 104 36 139 46 174 24 208 38 244 16 281 39 320 9V90H0Z" fill="url(#chartFill)" />
              <path d="M0 74 34 57 69 61 104 36 139 46 174 24 208 38 244 16 281 39 320 9" fill="none" stroke="#ff3344" strokeWidth="3" />
            </svg>
          </div>
          <div className="metric-row"><span><b>24</b>Open</span><span><b>89</b>Resolved</span><span><b>15</b>Closed</span></div>
        </div>
      </div>
    </div>
  );
}

function TravelPreview() {
  return (
    <div className="project-preview travel-preview" aria-hidden="true">
      <div className="preview-bar">
        <span className="preview-brand"><i />MaghrebPass</span>
        <span className="travel-nav">Places&nbsp;&nbsp; Stays&nbsp;&nbsp; Reviews</span>
      </div>
      <div className="travel-sky">
        <span className="travel-sun" />
        <span className="travel-tower"><i /><b /></span>
        <span className="travel-horizon" />
        <div className="travel-copy">
          <strong>Discover Morocco,<br />one place at a time.</strong>
          <span>Curated stays and local experiences.</span>
        </div>
        <div className="travel-search"><span>Where next?</span><b>Search</b></div>
      </div>
    </div>
  );
}

function OcrPreview() {
  return (
    <div className="project-preview ocr-preview" aria-hidden="true">
      <div className="preview-bar">
        <span className="preview-brand"><i />Reservation OCR</span>
        <span className="upload-mini">Upload file</span>
      </div>
      <div className="ocr-layout">
        <div className="drop-zone">
          <svg viewBox="0 0 32 40" fill="none"><path d="M5 1h14l8 8v30H5V1Z" stroke="currentColor" strokeWidth="2" /><path d="M19 1v8h8" stroke="currentColor" strokeWidth="2" /></svg>
          <b>Drop your file here</b>
          <span>PDF, JPG or PNG</span>
        </div>
        <div className="extract-panel">
          <strong>Extracted information</strong>
          <span><i>Client</i><b>John Doe</b></span>
          <span><i>Reference</i><b>RES-124</b></span>
          <span><i>Check-in</i><b>12 Jun</b></span>
          <span><i>Hotel</i><b>Casablanca</b></span>
        </div>
      </div>
    </div>
  );
}

const projects: Project[] = [
  {
    title: "Fixora AI",
    eyebrow: "AI support platform",
    description: "A smarter support workspace that organizes tickets, surfaces trends, and helps teams resolve issues faster.",
    tags: [
      { label: "React", tone: "cyan" },
      { label: "Laravel", tone: "red" },
      { label: "MySQL", tone: "blue" },
      { label: "Tailwind", tone: "sky" },
    ],
    preview: <DashboardPreview />,
  },
  {
    title: "MaghrebPass",
    eyebrow: "Travel discovery",
    description: "A travel and booking experience for discovering Moroccan places, stays, and trusted local reviews.",
    tags: [
      { label: "React", tone: "cyan" },
      { label: "Laravel", tone: "red" },
      { label: "MySQL", tone: "blue" },
      { label: "Leaflet", tone: "green" },
    ],
    preview: <TravelPreview />,
  },
  {
    title: "Reservation OCR",
    eyebrow: "Document automation",
    description: "An OCR tool that extracts reservation details and turns messy uploads into clean, useful documents.",
    tags: [
      { label: "React", tone: "cyan" },
      { label: "Node.js", tone: "green" },
      { label: "Express", tone: "paper" },
      { label: "DOCX", tone: "blue" },
    ],
    preview: <OcrPreview />,
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -7%" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`projects-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="projects-title"
    >
      <div className="projects-grid-field" aria-hidden="true" />
      <div className="projects-orbit projects-orbit-left" aria-hidden="true" />
      <div className="projects-orbit projects-orbit-right" aria-hidden="true" />

      <div className="projects-content">
        <header className="projects-heading">
          <div className="projects-heading-copy">
            <p className="projects-kicker projects-reveal projects-reveal-1">
              <span className="projects-kicker-line" aria-hidden="true" />
              <span>Selected projects</span>
            </p>
            <h2 id="projects-title" className="projects-title projects-reveal projects-reveal-2">
              Built to <span>work.</span>
            </h2>
            <p className="projects-intro projects-reveal projects-reveal-3">
              Practical products where thoughtful interfaces meet dependable full-stack engineering.
            </p>
          </div>

          <a
            className="github-cta projects-reveal projects-reveal-3"
            href="https://github.com/Gourmane"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon />
            <span>Explore GitHub</span>
            <ArrowUpRight />
          </a>
        </header>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card"
              style={{ "--project-index": index } as CSSProperties}
            >
              <div className="project-card-preview">{project.preview}</div>
              <div className="project-card-body">
                <p className="project-eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li key={tag.label} className={`tag-${tag.tone}`}><span aria-hidden="true" />{tag.label}</li>
                  ))}
                </ul>
              </div>
              <footer className="project-card-footer">
                <span>Project {String(index + 1).padStart(2, "0")}</span>
                <a href="https://github.com/Gourmane" target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  <GithubIcon />
                  <span>View on GitHub</span>
                  <ArrowUpRight />
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
