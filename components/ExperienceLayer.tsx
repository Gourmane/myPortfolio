"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

type SignalPoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
};

export default function ExperienceLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const canvas = canvasRef.current;
    const shell = document.querySelector<HTMLElement>(".site-shell");

    if (!canvas || !shell) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    let reducedMotion = reducedMotionQuery.matches;
    let coarsePointer = coarsePointerQuery.matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    let lastTime = 0;
    let visible = !document.hidden;
    let pointerSeen = false;
    let scrollFrame = 0;
    let points: SignalPoint[] = [];

    const pointer = {
      x: width * 0.68,
      y: height * 0.36,
      targetX: width * 0.68,
      targetY: height * 0.36,
    };

    const createPoints = () => {
      const count = coarsePointer ? 18 : Math.min(44, Math.max(28, Math.round(width / 38)));
      points = Array.from({ length: count }, (_, index) => ({
        x: ((index * 97) % count) / count * width,
        y: ((index * 53 + 17) % count) / count * height,
        vx: (Math.sin(index * 1.7) * 0.07 + 0.025) * (coarsePointer ? 0.45 : 1),
        vy: Math.cos(index * 2.13) * 0.055 * (coarsePointer ? 0.45 : 1),
        phase: index * 0.83,
        radius: 0.7 + (index % 4) * 0.22,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createPoints();
    };

    const draw = (time = 0) => {
      const delta = Math.min(32, Math.max(0, time - lastTime));
      lastTime = time;
      context.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.065;
      pointer.y += (pointer.targetY - pointer.y) * 0.065;

      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, Math.min(width, 520));
      glow.addColorStop(0, pointerSeen ? "rgba(255, 38, 56, 0.095)" : "rgba(255, 38, 56, 0.055)");
      glow.addColorStop(0.42, "rgba(142, 11, 31, 0.035)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (const point of points) {
        if (!reducedMotion) {
          point.x += point.vx * delta;
          point.y += point.vy * delta;

          if (point.x < -24) point.x = width + 24;
          if (point.x > width + 24) point.x = -24;
          if (point.y < -24) point.y = height + 24;
          if (point.y > height + 24) point.y = -24;
        }
      }

      const linkDistance = coarsePointer ? 104 : 132;
      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];

        for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
          const next = points[nextIndex];
          const dx = point.x - next.x;
          const dy = point.y - next.y;
          const distance = Math.hypot(dx, dy);

          if (distance < linkDistance) {
            const alpha = (1 - distance / linkDistance) * 0.12;
            context.strokeStyle = `rgba(255, 48, 61, ${alpha})`;
            context.lineWidth = 0.55;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(next.x, next.y);
            context.stroke();
          }
        }

        const pointerDistance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
        if (pointerSeen && pointerDistance < 180 && !coarsePointer) {
          context.strokeStyle = `rgba(255, 65, 79, ${(1 - pointerDistance / 180) * 0.24})`;
          context.lineWidth = 0.75;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }

        const pulse = reducedMotion ? 0.45 : 0.5 + Math.sin(time * 0.0014 + point.phase) * 0.25;
        context.fillStyle = `rgba(255, 57, 71, ${0.18 + pulse * 0.24})`;
        context.beginPath();
        context.arc(point.x, point.y, point.radius + pulse * 0.45, 0, Math.PI * 2);
        context.fill();
      }

      if (visible && !reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    const updateScroll = () => {
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      shell.style.setProperty("--scroll-progress", progress.toFixed(4));
      shell.toggleAttribute("data-scrolled", window.scrollY > 48);
      scrollFrame = 0;
    };

    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (coarsePointer) return;
      pointerSeen = true;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;

      const x = event.clientX / Math.max(1, width);
      const y = event.clientY / Math.max(1, height);
      shell.style.setProperty("--pointer-x", `${event.clientX}px`);
      shell.style.setProperty("--pointer-y", `${event.clientY}px`);
      shell.style.setProperty("--hero-shift-x", `${(x - 0.5) * 18}px`);
      shell.style.setProperty("--hero-shift-y", `${(y - 0.5) * 12}px`);
    };

    const interactiveSurfaces = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".skill-card, .project-card, .contact-panel, .button, .github-cta, .hire-link, .contact-submit",
      ),
    );

    const surfaceHandlers = interactiveSurfaces.map((surface) => {
      const move = (event: PointerEvent) => {
        if (coarsePointer) return;
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        surface.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        surface.setAttribute("data-signal-hover", "");

        if (surface.matches(".button, .github-cta, .hire-link, .contact-submit")) {
          const magnetX = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
          const magnetY = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
          surface.style.setProperty("--magnet-x", `${magnetX}px`);
          surface.style.setProperty("--magnet-y", `${magnetY}px`);
        }
      };

      const leave = () => {
        surface.removeAttribute("data-signal-hover");
        surface.style.setProperty("--magnet-x", "0px");
        surface.style.setProperty("--magnet-y", "0px");
      };

      surface.addEventListener("pointermove", move);
      surface.addEventListener("pointerleave", leave);
      return { surface, move, leave };
    });

    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (active?.target.id) setActiveSection(active.target.id);
      },
      { rootMargin: "-34% 0px -48%", threshold: [0, 0.08, 0.2, 0.45] },
    );
    sectionElements.forEach((section) => sectionObserver.observe(section));

    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (visible && !reducedMotion) {
        lastTime = performance.now();
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(draw);
      } else {
        window.cancelAnimationFrame(frame);
      }
    };

    const onMotionChange = () => {
      reducedMotion = reducedMotionQuery.matches;
      shell.toggleAttribute("data-reduced-motion", reducedMotion);
      window.cancelAnimationFrame(frame);
      draw(performance.now());
    };

    const onPointerChange = () => {
      coarsePointer = coarsePointerQuery.matches;
      shell.toggleAttribute("data-coarse-pointer", coarsePointer);
      resize();
      draw(performance.now());
    };

    shell.toggleAttribute("data-reduced-motion", reducedMotion);
    shell.toggleAttribute("data-coarse-pointer", coarsePointer);
    resize();
    updateScroll();
    draw(performance.now());

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotionQuery.addEventListener("change", onMotionChange);
    coarsePointerQuery.addEventListener("change", onPointerChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
      coarsePointerQuery.removeEventListener("change", onPointerChange);
      sectionObserver.disconnect();
      surfaceHandlers.forEach(({ surface, move, leave }) => {
        surface.removeEventListener("pointermove", move);
        surface.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  const activeIndex = sections.findIndex((section) => section.id === activeSection);

  return (
    <>
      <div className="experience-layer" aria-hidden="true">
        <canvas ref={canvasRef} className="signal-canvas" />
        <div className="signal-cursor" />
        <div className="signal-progress-track">
          <span />
        </div>
      </div>

      <nav className="signal-rail" aria-label="Portfolio sections">
        <span className="signal-rail-status" aria-hidden="true">
          <i /> Signal online
        </span>
        <ol>
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={section.id === activeSection ? "is-active" : ""}
                aria-current={section.id === activeSection ? "location" : undefined}
                aria-label={`Go to ${section.label}`}
                style={{ "--rail-index": index } as CSSProperties}
              >
                <span>{section.label}</span>
                <i />
              </a>
            </li>
          ))}
        </ol>
        <span className="signal-rail-count" aria-hidden="true">
          {String(Math.max(0, activeIndex) + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
        </span>
      </nav>
    </>
  );
}
