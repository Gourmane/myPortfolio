"use client";

import { useForm } from "@formspree/react";
import { useEffect, useRef, useState, type FormEvent } from "react";

const emailAddress = "mh.gourmane@gmail.com";
const linkedinUrl = "https://www.linkedin.com/in/mostafa-gourmane-a8a701395/";
const formspreeFormId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

type ContactFormFields = {
  _gotcha: string;
  email: string;
  message: string;
  name: string;
};

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v15m0 0 5-5m-5 5-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 20c.6-4 3-6 7-6s6.4 2 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 14.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8 8h8M8 12h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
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

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19h3.38V8.5ZM5.25 3A1.96 1.96 0 1 0 5.25 6.92 1.96 1.96 0 0 0 5.25 3ZM20.44 12.98c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.08 1.7V8.5h-3.38V19h3.38v-5.2c0-1.37.26-2.7 1.96-2.7 1.68 0 1.7 1.57 1.7 2.79V19h3.37l-.01-6.02Z" />
    </svg>
  );
}

function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 46 38" className="contact-brand-mark">
      <path d="M5 33V6l18 16L41 6v27" />
      <path d="M23 22v11" />
    </svg>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submissionLockRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);
  const [formState, submitToFormspree, resetFormState] = useForm<ContactFormFields>(
    formspreeFormId ?? "not-configured",
  );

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

  useEffect(() => {
    if (formState.succeeded) {
      formRef.current?.reset();
    }
  }, [formState.succeeded]);

  function handleFormInput(event: FormEvent<HTMLFormElement>) {
    const field = event.target;

    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("");
    }

    setClientError(null);

    if (formState.succeeded || formState.errors) {
      resetFormState();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submissionLockRef.current || formState.submitting) return;

    const form = event.currentTarget;
    const nameField = form.elements.namedItem("name");
    const emailField = form.elements.namedItem("email");
    const messageField = form.elements.namedItem("message");

    if (
      !(nameField instanceof HTMLInputElement) ||
      !(emailField instanceof HTMLInputElement) ||
      !(messageField instanceof HTMLTextAreaElement)
    ) {
      setClientError("Something went wrong. Please refresh the page and try again.");
      return;
    }

    nameField.value = nameField.value.trim();
    emailField.value = emailField.value.trim();
    messageField.value = messageField.value.trim();
    nameField.setCustomValidity(nameField.value.length < 2 ? "Please enter your name." : "");
    messageField.setCustomValidity(
      messageField.value.length < 10 ? "Please enter a message with at least 10 characters." : "",
    );

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!formspreeFormId) {
      setClientError("The contact form is not configured yet. Please try again later.");
      return;
    }

    submissionLockRef.current = true;
    setClientError(null);

    try {
      await submitToFormspree(new FormData(form));
    } catch {
      resetFormState();
      setClientError("I couldn’t send your message right now. Please try again in a moment.");
    } finally {
      submissionLockRef.current = false;
    }
  }

  const formStatus = formState.succeeded
    ? "Thanks! Your message was sent successfully."
    : formState.submitting
      ? "Sending your message…"
      : clientError || formState.errors
        ? clientError ?? "I couldn’t send your message. Please check the fields and try again."
        : "I’ll reply to the email address you provide.";

  const formStatusType = clientError || formState.errors ? "error" : formState.succeeded ? "success" : "idle";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`contact-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="contact-title"
    >
      <a className="projects-contact-handoff" href="#contact" aria-label="Continue to contact section">
        <span>Start a conversation</span>
        <i aria-hidden="true" />
        <ArrowDown />
      </a>

      <div className="contact-grid-field" aria-hidden="true" />
      <div className="contact-orbit" aria-hidden="true" />

      <div className="contact-content">
        <div className="contact-intro">
          <p className="contact-kicker contact-reveal contact-reveal-1">
            <span aria-hidden="true" />
            Get in touch
          </p>
          <h2 id="contact-title" className="contact-title contact-reveal contact-reveal-2">
            Let&apos;s build<br />something <span>solid.</span>
          </h2>
          <p className="contact-copy contact-reveal contact-reveal-3">
            I&apos;m open to junior opportunities, internships, freelance projects, and remote work.
          </p>

          <div className="contact-details contact-reveal contact-reveal-4">
            <a href={`mailto:${emailAddress}`} className="contact-detail">
              <span className="contact-detail-icon"><MailIcon /></span>
              <span>
                <small>Email</small>
                <strong>{emailAddress}</strong>
              </span>
            </a>
            <div className="contact-detail">
              <span className="contact-detail-icon"><PinIcon /></span>
              <span>
                <small>Based in</small>
                <strong>Casablanca, Morocco</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="contact-panel contact-reveal contact-reveal-3">
          <span className="contact-panel-node" aria-hidden="true" />
          <div className="contact-panel-heading">
            <div>
              <p>New message</p>
              <h3>Tell me about your idea.</h3>
            </div>
            <span className="contact-availability"><i />Available</span>
          </div>

          <form
            ref={formRef}
            className="contact-form"
            onInput={handleFormInput}
            onSubmit={handleSubmit}
            aria-busy={formState.submitting}
          >
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="contact-field-row">
              <label className="contact-field">
                <span className="contact-field-label">Your name</span>
                <span className="contact-input-shell">
                  <UserIcon />
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Mostafa Gourmane"
                    minLength={2}
                    maxLength={80}
                    aria-describedby="contact-form-status"
                    required
                  />
                </span>
              </label>

              <label className="contact-field">
                <span className="contact-field-label">Your email</span>
                <span className="contact-input-shell">
                  <MailIcon />
                  <input
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={254}
                    aria-describedby="contact-form-status"
                    required
                  />
                </span>
              </label>
            </div>

            <label className="contact-field contact-message-field">
              <span className="contact-field-label">Your message</span>
              <span className="contact-input-shell">
                <MessageIcon />
                <textarea
                  name="message"
                  rows={6}
                  placeholder="What are we building?"
                  minLength={10}
                  maxLength={5000}
                  aria-describedby="contact-form-status"
                  required
                />
              </span>
            </label>

            <button className="contact-submit" type="submit" disabled={formState.submitting}>
              <span>{formState.submitting ? "Sending…" : "Send message"}</span>
              <ArrowRight />
            </button>
            <p
              id="contact-form-status"
              className="contact-form-note"
              data-status={formStatusType}
              role={formStatusType === "error" ? "alert" : "status"}
              aria-live="polite"
              aria-atomic="true"
            >
              {formStatus}
            </p>
          </form>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#home" className="footer-brand" aria-label="Mostafa Gourmane, back to home">
            <Mark />
            <span>
              <strong>Mostafa Gourmane</strong>
              <small>Full Stack Web Developer</small>
            </span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-socials">
            <a href="https://github.com/Gourmane" target="_blank" rel="noreferrer" aria-label="Mostafa Gourmane on GitHub">
              <GithubIcon />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="Mostafa Gourmane on LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${emailAddress}`} aria-label="Email Mostafa Gourmane">
              <MailIcon />
            </a>
          </div>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Mostafa Gourmane. All rights reserved.</span>
          <a href="#home">Back to top <ArrowDown /></a>
        </div>
      </footer>
    </section>
  );
}
