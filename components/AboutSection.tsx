"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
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
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="about-title"
    >
      <div className="about-ambient" aria-hidden="true" />

      <div className="about-content">
        <div className="about-kicker about-reveal about-reveal-1">
          <span className="about-dot" />
          <span>About</span>
        </div>

        <h2 id="about-title" className="about-title about-reveal about-reveal-2">
          <span>About </span>
          <span className="about-accent">Me</span>
        </h2>

        <div
          className="about-rule about-reveal about-reveal-3"
          aria-hidden="true"
        />

        <p className="about-copy about-reveal about-reveal-4">
          I’m Mostafa Gourmane, a Full Stack Web Developer from Casablanca,
          Morocco, with a background in Digital Development – Web Full Stack. I
          build modern, responsive web applications using React, Laravel,
          JavaScript, PHP, and MySQL, and I enjoy turning ideas into practical
          products while continuously improving my skills in software
          engineering and AI automation.
        </p>
      </div>
    </section>
  );
}
