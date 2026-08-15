"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Project = {
  title: string;
  description: string;
  eyebrow: string;
  tags: Array<{ label: string; tone: string }>;
  image: {
    src: string;
    alt: string;
    className: string;
  };
  repositoryUrl: string;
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

const projects: Project[] = [
  {
    title: "Fixora AI",
    eyebrow: "AI-assisted IT support",
    description: "An internal support platform that centralizes clients and tickets, assigns technicians, tracks resolution workflows, and uses Groq to summarize and categorize requests.",
    tags: [
      { label: "React 19", tone: "cyan" },
      { label: "Laravel 12", tone: "red" },
      { label: "MySQL", tone: "blue" },
      { label: "Groq API", tone: "green" },
    ],
    image: {
      src: "/projects/fixora-admin-dashboard.png",
      alt: "Fixora AI admin dashboard showing the pending ticket queue, support metrics, and recent client requests",
      className: "fixora-preview",
    },
    repositoryUrl: "https://github.com/Gourmane/FixoraAi",
  },
  {
    title: "MaghrebPass",
    eyebrow: "World Cup travel planner",
    description: "A bilingual platform that brings Morocco 2030 match schedules, stays, restaurants, attractions, favorites, and trip planning into one experience.",
    tags: [
      { label: "React 19", tone: "cyan" },
      { label: "Laravel 12", tone: "red" },
      { label: "MySQL", tone: "blue" },
      { label: "Sanctum", tone: "green" },
    ],
    image: {
      src: "/projects/maghrebpass-home.png",
      alt: "MaghrebPass homepage for planning World Cup matches, stays, restaurants, and attractions in Morocco",
      className: "maghrebpass-preview",
    },
    repositoryUrl: "https://github.com/Gourmane/maghreb_pass_v2",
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

    if (typeof window.IntersectionObserver === "undefined") {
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
      <div className="projects-content">
        <header className="projects-heading">
          <div className="projects-heading-copy">
            <h2 id="projects-title" className="projects-title projects-reveal projects-reveal-1">
              Built to <span>work.</span>
            </h2>
            <p className="projects-intro projects-reveal projects-reveal-2">
              Two real products that bring thoughtful interfaces and dependable full-stack engineering together.
            </p>
          </div>

          <div className="github-discovery projects-reveal projects-reveal-3">
            <p>More code lives on GitHub</p>
            <span>Coursework, experiments, and ongoing practice.</span>
            <a
              className="github-cta"
              href="https://github.com/Gourmane"
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon />
              <span>Browse my GitHub</span>
              <ArrowUpRight />
            </a>
          </div>
        </header>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card"
              style={{ "--project-index": index } as CSSProperties}
            >
              <div className={`project-card-preview ${project.image.className}`}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1180px) calc(50vw - 36px), 686px"
                />
              </div>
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
                <span className="repository-status"><i aria-hidden="true" />Public repository</span>
                <a href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  <GithubIcon />
                  <span>View source</span>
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
