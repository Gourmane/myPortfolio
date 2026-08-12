"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Skill = {
  name: string;
  group: string;
  className: string;
  icon: ReactNode;
};

const skills: Skill[] = [
  {
    name: "React",
    group: "Frontend",
    className: "skill-react",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="5" fill="currentColor" />
        <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="currentColor" strokeWidth="2.4" />
        <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="currentColor" strokeWidth="2.4" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="27" ry="10.5" stroke="currentColor" strokeWidth="2.4" transform="rotate(120 32 32)" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    group: "Language",
    className: "skill-javascript",
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="7" y="7" width="50" height="50" rx="7" fill="currentColor" />
        <text x="31" y="47" textAnchor="middle">JS</text>
      </svg>
    ),
  },
  {
    name: "Git",
    group: "Tooling",
    className: "skill-git",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="12" y="12" width="40" height="40" rx="5" transform="rotate(45 32 32)" fill="currentColor" />
        <path d="m23 21 18 18M32 30v12" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="21" r="3.7" fill="white" />
        <circle cx="32" cy="30" r="3.7" fill="white" />
        <circle cx="32" cy="43" r="3.7" fill="white" />
      </svg>
    ),
  },
  {
    name: "CSS",
    group: "Styling",
    className: "skill-css",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 6h44l-4 46-18 6-18-6-4-46Z" fill="currentColor" />
        <path d="M18 17h29l-.8 8H27.1l.6 7.2h17.9l-1.5 14.2L32 50l-12.1-3.6-.8-9.3h8.1l.4 3.3 4.4 1.3 4.5-1.3.5-5H18.8L18 17Z" fill="white" />
      </svg>
    ),
  },
  {
    name: "Laravel",
    group: "Backend",
    className: "skill-laravel",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="m10 15 14-8 14 8v17L24 40l-14-8V15Zm28 0 14-8 8 5v17l-14 8-8-5V15ZM24 40l14-8 14 8v11l-14 8-14-8V40Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="m10 15 14 8 14-8m-14 8v17m14-25 14 8 8-5m-8 5v14M24 40l14 8 14-8m-14 8v11" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "PHP",
    group: "Backend",
    className: "skill-php",
    icon: (
      <svg viewBox="0 0 76 64" aria-hidden="true">
        <ellipse cx="38" cy="32" rx="34" ry="20" fill="currentColor" />
        <text x="38" y="41" textAnchor="middle">php</text>
      </svg>
    ),
  },
  {
    name: "MySQL",
    group: "Database",
    className: "skill-mysql",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="14" rx="22" ry="8" stroke="currentColor" strokeWidth="2.2" />
        <path d="M10 14v15c0 4 10 8 22 8s22-4 22-8V14M10 29v15c0 4 10 8 22 8s22-4 22-8V29" stroke="currentColor" strokeWidth="2.2" />
        <path d="M46 46h10m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "REST APIs",
    group: "Integration",
    className: "skill-api",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 5 55 18v28L32 59 9 46V18L32 5Z" stroke="currentColor" strokeWidth="2.2" />
        <path d="M18 24h28M18 40h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 6" />
        <text x="32" y="37" textAnchor="middle">API</text>
      </svg>
    ),
  },
];

function LearningIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M10.2 22.4c-2.3-1.8-3.7-4.5-3.7-7.5a9.5 9.5 0 1 1 19 0c0 3-1.4 5.8-3.7 7.5-1 .8-1.8 1.9-2 3.1h-7.6c-.2-1.2-1-2.3-2-3.1Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12.4 28h7.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function SkillsSection() {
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
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`skills-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="skills-title"
    >
      <div className="skills-ambient skills-ambient-left" aria-hidden="true" />
      <div className="skills-ambient skills-ambient-right" aria-hidden="true" />

      <div className="skills-content">
        <header className="skills-heading">
          <p className="skills-kicker skills-reveal skills-reveal-1">
            <span className="skills-kicker-dot" aria-hidden="true" />
            <span>Skills</span>
          </p>

          <h2 id="skills-title" className="skills-title skills-reveal skills-reveal-2">
            My <span>Skills</span>
          </h2>

          <p className="skills-intro skills-reveal skills-reveal-3">
            Technologies I use to turn ideas into fast, reliable web experiences.
          </p>

          <div className="skills-trace skills-reveal skills-reveal-3" aria-hidden="true">
            <span />
          </div>
        </header>

        <ul className="skills-grid" aria-label="Technical skills">
          {skills.map((skill, index) => (
            <li
              key={skill.name}
              className={`skill-card ${skill.className}`}
              style={{ "--skill-index": index } as CSSProperties}
            >
              <span className="skill-node" aria-hidden="true" />
              <div className="skill-card-topline">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{skill.group}</span>
              </div>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
            </li>
          ))}
        </ul>

        <aside className="learning-strip skills-reveal skills-reveal-4" aria-label="Currently learning">
          <div className="learning-label">
            <LearningIcon />
            <span>Currently learning</span>
          </div>
          <ul>
            <li>Java</li>
            <li>Spring Boot</li>
            <li>AI Automation</li>
          </ul>
        </aside>

        <a className="skills-project-handoff skills-reveal skills-reveal-4" href="#projects">
          <span className="handoff-label">From toolkit to shipped work</span>
          <span className="handoff-line" aria-hidden="true"><i /></span>
          <span className="handoff-action">
            See selected projects
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4v15m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
