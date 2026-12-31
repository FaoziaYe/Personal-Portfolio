import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

import {
  Flower2,
  Network,
  Radar,
  Activity,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  LockKeyhole,
  HardDrive,
  Fingerprint,
  Flag,
  Award,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Target,
  BookOpen,
  Search,
  Wrench,
  X
} from "lucide-react";

import {
  cybersecurityLabs,
  cybersecurityCategories,
  securityToolkit
} from "../../data/cybersecurity";

import {
  useAccessibility
} from "../../context/AccessibilityContext";

import "../../styles/cybersecurity.css";

const labIcons = {
  network: Network,
  radar: Radar,
  activity: Activity,
  "shield-alert": ShieldAlert,
  "shield-check": ShieldCheck,
  terminal: Terminal,
  lock: LockKeyhole,
  "hard-drive": HardDrive,
  fingerprint: Fingerprint,
  flag: Flag,
  award: Award
};

/* =========================
   Cybersecurity Card
========================= */

function LabCard({ lab, onOpen }) {
  const Icon = labIcons[lab.icon] || ShieldCheck;

  return (
    <article className="cyber-card">

      <div className="cyber-card-top">
        <div className="cyber-card-icon">
          <Icon aria-hidden="true" />
        </div>

        <span className="cyber-card-type">
          {lab.type}
        </span>
      </div>

      <p className="cyber-card-category">
        {lab.category}
      </p>

      <h3>{lab.title}</h3>

      <p className="cyber-card-description">
        {lab.description}
      </p>

      <ul
        className="cyber-tools"
        aria-label="Tools and technologies"
      >
        {lab.tools.slice(0, 4).map((tool) => (
          <li key={tool}>{tool}</li>
        ))}

        {lab.tools.length > 4 && (
          <li>+{lab.tools.length - 4} more</li>
        )}
      </ul>

      <div className="cyber-card-footer">
        <button
          type="button"
          className="cyber-explore-button"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={`Explore ${lab.title}`}
        >
          {lab.credential
            ? "View Achievement"
            : "Explore Lab"}

          <ArrowUpRight aria-hidden="true" />
        </button>
      </div>

    </article>
  );
}

/* =========================
   Lab Screenshot Gallery
========================= */

function LabGallery({ screenshots, title }) {
  const [activeImage, setActiveImage] = useState(0);

  const imageRef = useRef(null);

  const { effectiveReducedMotion } =
    useAccessibility();

  useEffect(() => {
    const image = imageRef.current;

    if (!image) return;

    if (effectiveReducedMotion) {
      gsap.set(image, {
        clearProps: "opacity"
      });

      return;
    }

    const animation = gsap.fromTo(
      image,
      { opacity: 0.65 },
      {
        opacity: 1,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "opacity"
      }
    );

    return () => animation.kill();

  }, [activeImage, effectiveReducedMotion]);

  if (!screenshots.length) return null;

  const currentImage = screenshots[activeImage];

  function previousImage() {
    setActiveImage(
      (current) =>
        (current - 1 + screenshots.length) %
        screenshots.length
    );
  }

  function nextImage() {
    setActiveImage(
      (current) =>
        (current + 1) % screenshots.length
    );
  }

  return (
    <section
      className="cyber-gallery"
      aria-label={`${title} evidence gallery`}
    >
      <h3>Lab Evidence & Documentation</h3>

      <figure className="cyber-gallery-main">
        <img
          ref={imageRef}
          src={currentImage.src}
          alt={`${title}: ${currentImage.caption}`}
        />

        <figcaption aria-live="polite">
          {currentImage.caption}
        </figcaption>
      </figure>

      {screenshots.length > 1 && (
        <>
          <div className="cyber-gallery-controls">

            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous screenshot"
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <span aria-live="polite">
              {activeImage + 1} / {screenshots.length}
            </span>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next screenshot"
            >
              <ChevronRight aria-hidden="true" />
            </button>

          </div>

          <div
            className="cyber-gallery-thumbnails"
            role="group"
            aria-label="Select a screenshot"
          >
            {screenshots.map((screenshot, index) => (
              <button
                type="button"
                key={screenshot.src}
                onClick={() => setActiveImage(index)}
                aria-label={`Show ${screenshot.caption}`}
                aria-pressed={activeImage === index}
              >
                <img
                  src={screenshot.src}
                  alt=""
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

/* =========================
   Detailed Lab Report
========================= */

function LabReportSection({
  title,
  icon: Icon,
  items
}) {
  return (
    <section className="cyber-report-section">

      <h3>
        <Icon aria-hidden="true" />
        {title}
      </h3>

      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

    </section>
  );
}

/* =========================
   Lab Details Dialog
========================= */

function LabDetails({ lab, onClose }) {
  const dialogRef = useRef(null);
  const animationRef = useRef(null);
  const isClosingRef = useRef(false);

  const { effectiveReducedMotion } =
    useAccessibility();

  const Icon = labIcons[lab.icon] || ShieldCheck;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    animationRef.current?.kill();

    if (effectiveReducedMotion) {
      gsap.set(dialog, {
        clearProps: "opacity,transform"
      });

      if (isClosingRef.current) {
        dialog.close();
      }

    } else if (!isClosingRef.current) {

      animationRef.current = gsap.fromTo(
        dialog,
        {
          opacity: 0,
          y: 8
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out",
          clearProps: "opacity,transform"
        }
      );
    }

    return () => {
      animationRef.current?.kill();
    };

  }, [effectiveReducedMotion]);

  function closeDialog() {
    const dialog = dialogRef.current;

    if (!dialog?.open || isClosingRef.current) {
      return;
    }

    animationRef.current?.kill();

    if (effectiveReducedMotion) {
      dialog.close();
      return;
    }

    isClosingRef.current = true;

    dialog.classList.add("is-closing");

    animationRef.current = gsap.to(dialog, {
      opacity: 0,
      y: 5,
      duration: 0.18,
      ease: "power2.in",

      onComplete: () => {
        dialog.close();
        dialog.classList.remove("is-closing");

        isClosingRef.current = false;

        gsap.set(dialog, {
          clearProps: "opacity,transform"
        });
      }
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="cyber-dialog"
      aria-labelledby="cyber-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
    >

      <header className="cyber-dialog-header">

        <div className="cyber-dialog-heading">

          <div className="cyber-dialog-icon">
            <Icon aria-hidden="true" />
          </div>

          <div>
            <p className="cyber-dialog-category">
              {lab.category} · {lab.type}
            </p>

            <h2 id="cyber-dialog-title">
              {lab.title}
            </h2>
          </div>

        </div>

        <button
          type="button"
          className="cyber-dialog-close"
          onClick={closeDialog}
          aria-label="Close lab details"
          autoFocus
        >
          <X aria-hidden="true" />
        </button>

      </header>

      <div className="cyber-dialog-content">

        <section className="cyber-objective">

          <h3>
            <Target aria-hidden="true" />
            Objective
          </h3>

          <p>{lab.objective}</p>

        </section>

        <LabGallery
          screenshots={lab.screenshots}
          title={lab.title}
        />

        <LabReportSection
          title="Methodology"
          icon={BookOpen}
          items={lab.methodology}
        />

        <LabReportSection
          title="Findings & Results"
          icon={Search}
          items={lab.findings}
        />

        <LabReportSection
          title="Security Lessons"
          icon={ShieldCheck}
          items={lab.lessons}
        />

        <section className="cyber-report-section">

          <h3>
            <Wrench aria-hidden="true" />
            Tools & Technologies
          </h3>

          <ul className="cyber-tools">
            {lab.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>

        </section>

        {lab.credential && (
          <section className="cyber-credential">

            <h3>
              <Award aria-hidden="true" />
              Credential Information
            </h3>

            <dl>
              <dt>Issuer</dt>
              <dd>{lab.credential.issuer}</dd>

              <dt>Date</dt>
              <dd>{lab.credential.date}</dd>

              {lab.credential.id && (
                <>
                  <dt>Credential ID</dt>
                  <dd>{lab.credential.id}</dd>
                </>
              )}
            </dl>

            {lab.credential.url && (
              <a
                href={lab.credential.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-verify-link"
              >
                Verify Credential (new tab)
                <ExternalLink aria-hidden="true" />
              </a>
            )}

          </section>
        )}

      </div>

      <footer className="cyber-dialog-footer">
        <button
          type="button"
          className="cyber-close-button"
          onClick={closeDialog}
        >
          Close Details
        </button>
      </footer>

    </dialog>
  );
}

/* =========================
   Security Toolkit
========================= */

function SecurityToolkit() {
  return (
    <section
      className="security-toolkit"
      aria-labelledby="toolkit-title"
    >

      <header className="toolkit-heading">
        <Wrench aria-hidden="true" />

        <div>
          <h3 id="toolkit-title">
            My Security Toolkit
          </h3>

          <p>
            Technologies and tools explored through
            coursework, practical labs and
            cybersecurity challenges.
          </p>
        </div>
      </header>

      <div className="toolkit-grid">

        {securityToolkit.map((group) => (
          <article
            className="toolkit-category"
            key={group.category}
          >
            <h4>{group.category}</h4>

            <ul className="cyber-tools">
              {group.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>

          </article>
        ))}

      </div>

    </section>
  );
}

/* =========================
   Main Cybersecurity Section
========================= */

export default function Cybersecurity() {
  const [activeCategory, setActiveCategory] =
    useState("All Activities");

  const [selectedLab, setSelectedLab] =
    useState(null);

  const triggerRef = useRef(null);

  const filteredLabs =
    activeCategory === "All Activities"
      ? cybersecurityLabs
      : cybersecurityLabs.filter(
          (lab) => lab.category === activeCategory
        );

  function openLab(lab) {
    triggerRef.current = document.activeElement;
    setSelectedLab(lab);
  }

  function closeLab() {
    setSelectedLab(null);
    triggerRef.current?.focus();
  }

  return (
    <section
      id="cybersecurity"
      className="cybersecurity-section"
      aria-labelledby="cybersecurity-title"
      tabIndex={-1}
    >

      <header className="cybersecurity-heading">

        <p className="cybersecurity-eyebrow">
          Defending the Digital World
        </p>

        <h2 id="cybersecurity-title">
          Cybersecurity & Research
        </h2>

        <div
          className="cybersecurity-decoration"
          aria-hidden="true"
        >
          <span />
          <Flower2 />
          <span />
        </div>

        <p className="cybersecurity-introduction">
          Exploring the intersection of security,
          technology and investigation through
          hands-on laboratories, technical challenges
          and continuous learning.
        </p>

      </header>

      <div className="cybersecurity-summary">

        <div className="cyber-summary-item">
          <ShieldCheck aria-hidden="true" />
          <strong>
            {cybersecurityLabs.filter(
              (lab) => !lab.credential
            ).length}
          </strong>
          <span>Practical Labs</span>
        </div>

        <div className="cyber-summary-item">
          <Flag aria-hidden="true" />
          <strong>
            {cybersecurityLabs.filter(
              (lab) => lab.credential
            ).length}
          </strong>
          <span>Competitions & Achievements</span>
        </div>

        <div className="cyber-summary-item">
          <Wrench aria-hidden="true" />
          <strong>
            {new Set(
              securityToolkit.flatMap(
                (group) => group.tools
              )
            ).size}
          </strong>
          <span>Tools & Technologies</span>
        </div>

        <div className="cyber-summary-item">
          <Fingerprint aria-hidden="true" />
          <strong>
            {cybersecurityLabs.filter(
              (lab) =>
                lab.category === "Digital Forensics"
            ).length}
          </strong>
          <span>Forensic Labs</span>
        </div>

      </div>

      <div
        className="cybersecurity-filters"
        role="group"
        aria-label="Filter cybersecurity activities"
      >

        {cybersecurityCategories.map((category) => (
          <button
            type="button"
            key={category}
            className="cybersecurity-filter"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      <p className="sr-only" role="status">
        Showing {filteredLabs.length} activities.
      </p>

      <div className="cybersecurity-grid">

        {filteredLabs.map((lab) => (
          <LabCard
            key={lab.id}
            lab={lab}
            onOpen={() => openLab(lab)}
          />
        ))}

      </div>

      <SecurityToolkit />

      <p className="cybersecurity-ethics">
        <ShieldCheck aria-hidden="true" />

        All security testing and investigations
        presented here were conducted in educational,
        authorized or controlled training environments.
      </p>

      {selectedLab && (
        <LabDetails
          key={selectedLab.id}
          lab={selectedLab}
          onClose={closeLab}
        />
      )}

    </section>
  );
}