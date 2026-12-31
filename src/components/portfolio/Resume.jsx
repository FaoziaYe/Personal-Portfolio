
import {
  Flower2,
  ShieldCheck,
  Monitor,
  CodeXml,
  Users,
  Download,
  ExternalLink,
} from "lucide-react";

import "../../styles/resume.css";

const resumeUrl = "/documents/Faozia-Coulibaly-Resume.pdf";

const resumePages = [
  {
    src: "/images/resume-preview.png",
    alt: "Résumé page 1: professional experience, technical skills, and projects",
    page: 1,
  },
  {
    src: "/images/resume-preview-2.png",
    alt: "Résumé page 2: education, certifications, and leadership experience",
    page: 2,
  },
];

const focusAreas = [
  { icon: ShieldCheck, label: "Cybersecurity" },
  { icon: Monitor, label: "IT Support & Operations" },
  { icon: CodeXml, label: "Software Development" },
  { icon: Users, label: "Leadership & Collaboration" },
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="resume-section"
      aria-labelledby="resume-heading"
    >
      <header className="resume-header">
        <p className="resume-eyebrow">
          My Professional Profile
        </p>

        <h2 id="resume-heading">Résumé</h2>

        <div className="resume-divider" aria-hidden="true">
          <span />
          <Flower2 size={24} />
          <span />
        </div>

        <p>
          A closer look at my experience, technical skills,
          education, and professional journey.
        </p>
      </header>

      <div className="resume-grid">
        <div className="resume-preview">

          <div className="resume-pages">
            {resumePages.map(({ src, alt, page }) => (
              <figure className="resume-page" key={page}>
                <a
                  href={`${resumeUrl}#page=${page}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View résumé page ${page} in a new tab`}
                >
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                  />
                </a>

                <figcaption className="resume-page-number">
                  Page {page} of {resumePages.length}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="resume-preview-caption">
            Professional Résumé · PDF · 2 Pages
          </p>
        </div>

        <div className="resume-content">
          <h3>Let's Build Something Meaningful</h3>

          <p>
            I am passionate about combining technology,
            cybersecurity, and creativity to develop secure,
            reliable, and user-centered solutions.
          </p>

          <p>
            My résumé highlights my technical experience,
            academic background, hands-on projects, and
            commitment to continuous learning.
          </p>

          <ul className="resume-focus-list">
            {focusAreas.map(({ icon: Icon, label }) => (
              <li key={label}>
                <Icon size={23} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="resume-actions">
            <a
              href={resumeUrl}
              download="Faozia-Coulibaly-Resume.pdf"
              className="resume-download-link"
            >
              <Download size={20} aria-hidden="true" />
              Download Résumé
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-view-link"
            >
              <ExternalLink size={20} aria-hidden="true" />
              View Full Résumé
              <span className="sr-only">
                {" "}(opens in a new tab)
              </span>
            </a>
          </div>

          <p className="resume-file-note">
            PDF document · 2 pages · Available to view or download
          </p>
        </div>
      </div>
    </section>
  );
}
