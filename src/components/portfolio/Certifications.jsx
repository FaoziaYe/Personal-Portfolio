import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

import {
  Flower2,
  ShieldCheck,
  Award,
  Flag,
  GraduationCap,
  FileCheck,
  ArrowUpRight,
  ExternalLink,
  CalendarDays,
  Building2,
  X
} from "lucide-react";

import {
  certifications,
  certificationCategories
} from "../../data/certifications";

import {
  useAccessibility
} from "../../context/AccessibilityContext";

import "../../styles/certifications.css";

const credentialIcons = {
  "shield-check": ShieldCheck,
  award: Award,
  flag: Flag,
  "graduation-cap": GraduationCap
};

/* =========================
   Credential Image
========================= */

function CredentialImage({ credential, fullSize = false }) {
  const [imageError, setImageError] = useState(false);

  const Icon =
    credentialIcons[credential.icon] || Award;

  return (
    <div
      className={`credential-image ${
        fullSize ? "credential-image-full" : ""
      }`}
    >
      {credential.image && !imageError ? (
        <img
          src={credential.image}
          alt={`${credential.title} credential issued by ${credential.issuer}`}
          loading={fullSize ? "eager" : "lazy"}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="credential-image-placeholder">

          <Icon aria-hidden="true" />

          <span>
            {credential.image
              ? "Credential image unavailable"
              : credential.type}
          </span>

        </div>
      )}
    </div>
  );
}

/* =========================
   Credential Card
========================= */

function CredentialCard({ credential, onOpen }) {
  return (
    <article className="credential-card">

      <CredentialImage credential={credential} />

      <div className="credential-card-content">

        <div className="credential-card-top">

          <span className="credential-type">
            {credential.type}
          </span>

          <span className="credential-status">
            <ShieldCheck aria-hidden="true" />
            {credential.status}
          </span>

        </div>

        <h3>{credential.title}</h3>

        <p className="credential-issuer">
          {credential.issuer}
        </p>

        {credential.platform && (
          <p className="credential-platform">
            {credential.platform}
          </p>
        )}

        {credential.date && (
          <p className="credential-date">
            <CalendarDays aria-hidden="true" />
            {credential.date}
          </p>
        )}

        <p className="credential-description">
          {credential.description}
        </p>

        <div className="credential-card-footer">

          <button
            type="button"
            className="credential-details-button"
            aria-haspopup="dialog"
            aria-label={`View details for ${credential.title}`}
            onClick={onOpen}
          >
            View Details
            <ArrowUpRight aria-hidden="true" />
          </button>

          {credential.credentialUrl && (
            <a
              href={credential.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-verify-button"
              aria-label={`Verify ${credential.title} (opens in a new tab)`}
            >
              Verify
              <ExternalLink aria-hidden="true" />
            </a>
          )}

        </div>

      </div>

    </article>
  );
}

/* =========================
   Credential Details Dialog
========================= */

function CredentialDetails({ credential, onClose }) {
  const dialogRef = useRef(null);
  const animationRef = useRef(null);
  const isClosingRef = useRef(false);

  const { effectiveReducedMotion } =
    useAccessibility();

  const Icon =
    credentialIcons[credential.icon] || Award;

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
        isClosingRef.current = false;
        dialog.classList.remove("is-closing");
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
        dialog.classList.remove("is-closing");

        isClosingRef.current = false;

        gsap.set(dialog, {
          clearProps: "opacity,transform"
        });

        dialog.close();
      }
    });
  }

  return (
    <dialog
      ref={dialogRef}
      className="credential-dialog"
      aria-labelledby="credential-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
    >

      <header className="credential-dialog-header">

        <div className="credential-dialog-heading">

          <div className="credential-dialog-icon">
            <Icon aria-hidden="true" />
          </div>

          <div>
            <p className="credential-dialog-category">
              {credential.type}
            </p>

            <h2 id="credential-dialog-title">
              {credential.title}
            </h2>
          </div>

        </div>

        <button
          type="button"
          className="credential-dialog-close"
          onClick={closeDialog}
          aria-label="Close credential details"
          autoFocus
        >
          <X aria-hidden="true" />
        </button>

      </header>

      <div className="credential-dialog-content">

        {credential.image && (
          <CredentialImage
            credential={credential}
            fullSize
          />
        )}

        <section className="credential-information">

          <h3>
            <Building2 aria-hidden="true" />
            Credential Information
          </h3>

          <dl>

            <dt>Issuing Organization</dt>
            <dd>{credential.issuer}</dd>

            {credential.platform && (
              <>
                <dt>Platform / Institution</dt>
                <dd>{credential.platform}</dd>
              </>
            )}

            <dt>Credential Type</dt>
            <dd>{credential.type}</dd>

            <dt>Status</dt>
            <dd>{credential.status}</dd>

            {credential.date && (
              <>
                <dt>Date</dt>
                <dd>{credential.date}</dd>
              </>
            )}

            {credential.credentialId && (
              <>
                <dt>Credential ID</dt>
                <dd>{credential.credentialId}</dd>
              </>
            )}

          </dl>

        </section>

        <section className="credential-about">

          <h3>
            <FileCheck aria-hidden="true" />
            About This Credential
          </h3>

          <p>{credential.description}</p>

        </section>

        {credential.skills.length > 0 && (
          <section className="credential-skills-section">

            <h3>
              <ShieldCheck aria-hidden="true" />
              Related Skills & Knowledge
            </h3>

            <ul className="credential-skills">

              {credential.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}

            </ul>

          </section>
        )}

        {credential.credentialUrl && (
          <section className="credential-verification">

            <h3>
              <ShieldCheck aria-hidden="true" />
              Credential Verification
            </h3>

            <p>
              Visit the credential provider's official
              verification page to confirm this credential.
            </p>

            <a
              href={credential.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-verification-link"
            >
              Verify Credential (new tab)
              <ExternalLink aria-hidden="true" />
            </a>

          </section>
        )}

      </div>

      <footer className="credential-dialog-footer">

        <button
          type="button"
          className="credential-close-button"
          onClick={closeDialog}
        >
          Close Details
        </button>

      </footer>

    </dialog>
  );
}

/* =========================
   Main Certifications Section
========================= */

export default function Certifications() {
  const [activeCategory, setActiveCategory] =
    useState("All Credentials");

  const [selectedCredential, setSelectedCredential] =
    useState(null);

  const triggerRef = useRef(null);

  const availableCategories =
    certificationCategories.filter(
      (category) =>
        category === "All Credentials" ||
        certifications.some(
          (credential) =>
            credential.category === category
        )
    );

  const filteredCredentials =
    activeCategory === "All Credentials"
      ? certifications
      : certifications.filter(
          (credential) =>
            credential.category === activeCategory
        );

  const statistics = [
    {
      label: "Course Certificates",
      icon: FileCheck,
      count: certifications.filter(
        (credential) =>
          credential.category === "Course Certificates"
      ).length
    },
    {
      label: "Professional Certifications",
      icon: ShieldCheck,
      count: certifications.filter(
        (credential) =>
          credential.category === "Professional Certifications"
      ).length
    },
    {
      label: "Achievements",
      icon: Award,
      count: certifications.filter(
        (credential) =>
          credential.category === "Achievements"
      ).length
    },
    {
      label: "Academic Honors",
      icon: GraduationCap,
      count: certifications.filter(
        (credential) =>
          credential.category === "Academic Honors"
      ).length
    }
  ].filter((statistic) => statistic.count > 0);

  function openCredential(credential) {
    triggerRef.current = document.activeElement;

    setSelectedCredential(credential);
  }

  function closeCredential() {
    setSelectedCredential(null);

    triggerRef.current?.focus();
  }

  return (
    <section
      id="certifications"
      className="certifications-section"
      aria-labelledby="certifications-title"
      tabIndex={-1}
    >

      <header className="certifications-heading">

        <p className="certifications-eyebrow">
          A Commitment to Continuous Learning
        </p>

        <h2 id="certifications-title">
          Certifications & Achievements
        </h2>

        <div
          className="certifications-decoration"
          aria-hidden="true"
        >
          <span />
          <Flower2 />
          <span />
        </div>

        <p className="certifications-introduction">
          A collection of completed training,
          cybersecurity achievements and academic
          recognition reflecting my commitment to
          continuous professional growth.
        </p>

      </header>

      <div className="certifications-summary">

        {statistics.map((statistic) => {
          const Icon = statistic.icon;

          return (
            <div
              className="certification-summary-item"
              key={statistic.label}
            >
              <Icon aria-hidden="true" />

              <strong>{statistic.count}</strong>

              <span>{statistic.label}</span>
            </div>
          );
        })}

      </div>

      <div
        className="certifications-filters"
        role="group"
        aria-label="Filter credentials"
      >

        {availableCategories.map((category) => (
          <button
            type="button"
            className="certifications-filter"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      <p className="sr-only" role="status">
        Showing {filteredCredentials.length} credentials.
      </p>

      <div className="certifications-grid">

        {filteredCredentials.map((credential) => (
          <CredentialCard
            key={credential.id}
            credential={credential}
            onOpen={() => openCredential(credential)}
          />
        ))}

      </div>

      {selectedCredential && (
        <CredentialDetails
          key={selectedCredential.id}
          credential={selectedCredential}
          onClose={closeCredential}
        />
      )}

    </section>
  );
}