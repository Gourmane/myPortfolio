import Image from "next/image";
import AboutSection from "@/components/AboutSection";
import Header from "@/components/Header";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import ExperienceLayer from "@/components/ExperienceLayer";
import portrait from "../pic1.png";

function CodeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m8.5 6-6 6 6 6M15.5 6l6 6-6 6M14 3l-4 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20 10c0 5.1-8 11-8 11S4 15.1 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <ExperienceLayer />
      <Header />
      <div id="home" className="hero-shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="portrait-stage" aria-hidden="true">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <Image
                src={portrait}
                alt=""
                fill
                priority
                quality={75}
                sizes="(max-width: 767px) 100vw, 68vw"
                className="portrait"
              />
            </div>
            <div className="portrait-ring ring-outer" />
            <div className="portrait-ring ring-inner" />
            <div className="portrait-grid" />
            <span className="corner corner-top" />
            <span className="corner corner-bottom" />
          </div>

          <div className="hero-content">
            <div className="availability reveal reveal-1">
              <span className="status-dot" />
              <span>Open to junior roles</span>
            </div>

            <h1 id="hero-title" className="hero-title reveal reveal-2">
              <span>Mostafa</span>
              <span className="surname">Gourmane</span>
            </h1>

            <p className="role reveal reveal-3">Full Stack Developer</p>
            <div className="title-rule reveal reveal-3" aria-hidden="true" />

            <p className="intro reveal reveal-4">
              I build modern web applications with React, Laravel, and MySQL.
            </p>

            <p className="location reveal reveal-4">
              <PinIcon />
              <span>Casablanca, Morocco</span>
              <span className="separator" aria-hidden="true" />
              <span>Open to opportunities</span>
            </p>

            <div className="hero-actions reveal reveal-5">
              <a className="button button-primary" href="#projects">
                <CodeIcon />
                <span>View Projects</span>
              </a>
              <a
                className="button button-secondary"
                href="/Mostafa-Gourmane-CV.pdf"
                download
              >
                <DownloadIcon />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <div className="side-index reveal reveal-5" aria-hidden="true">
            <span className="active" />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </section>

        <div className="section-bridge" aria-hidden="true">
          <span />
        </div>
      </div>

      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
