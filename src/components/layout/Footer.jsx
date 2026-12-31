import { useRef } from "react";
import {
  Flower2,
  Mail,
  BriefcaseBusiness,
  CodeXml,
  ArrowUp,
  X,
} from "lucide-react";

import "../../styles/footer.css";

export default function Footer() {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  function openAccessibility() {
    dialogRef.current?.showModal();
  }

  function closeAccessibility() {
    dialogRef.current?.close();
  }

function handleBackToTop() {
  const reducedMotion =
    document.documentElement.dataset.motion === "reduced" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: reducedMotion ? "instant" : "smooth",
  });
}

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <Flower2
          className="footer-flower"
          size={38}
          aria-hidden="true"
        />

        <h2>Faozia's Secret Garden</h2>

        <p className="footer-tagline">
          Designed with purpose. Built with passion.
        </p>

        <nav
          className="footer-socials"
          aria-label="Social media and contact"
        >
          <a
            href="mailto:cyaf2004@gmail.com"
            aria-label="Send me an email"
          >
            <Mail size={23} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/faozia-coulibaly-8526b02bb/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <BriefcaseBusiness size={23} aria-hidden="true" />
          </a>

          <a
            href="https://github.com/FaoziaYe"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <CodeXml size={23} aria-hidden="true" />
          </a>
        </nav>

        <div className="footer-links">
          <button
            ref={triggerRef}
            type="button"
            onClick={openAccessibility}
            aria-haspopup="dialog"
          >
            Accessibility Statement
          </button>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top of current page">
            Back to Top
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Ye Avounabo Faozia
          Coulibaly. All rights reserved.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="accessibility-statement"
        aria-labelledby="statement-heading"
        onClose={() => triggerRef.current?.focus()}
      >
        <div className="statement-header">
          <h2 id="statement-heading">
            Accessibility Statement
          </h2>

          <button
            type="button"
            onClick={closeAccessibility}
            aria-label="Close accessibility statement"
            autoFocus
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <p>
          Faozia's Secret Garden is designed to provide an
          inclusive and welcoming experience for visitors
          with diverse abilities and accessibility needs.
        </p>

        <h3>Accessibility features</h3>

        <ul>
          <li>Keyboard navigation and visible focus indicators.</li>
          <li>Adjustable text sizes.</li>
          <li>Light, dark, and high contrast modes.</li>
          <li>Reduced motion preferences.</li>
          <li>Distraction-free viewing.</li>
          <li>Adjustable text spacing.</li>
          <li>Underlined link options.</li>
          <li>Semantic headings and accessible labels.</li>
          <li>Responsive layouts for different screen sizes.</li>
        </ul>

        <h3>Our commitment</h3>

        <p>
          This website aims to follow the Web Content
          Accessibility Guidelines (WCAG) 2.2 Level AA.
          Accessibility testing and improvements are ongoing.
          Full conformance has not yet been verified.
        </p>

        <h3>Known limitations</h3>

        <p>
          Some downloadable documents and project screenshots
          may not be fully accessible. Alternative formats
          can be requested by email.
        </p>

        <h3>Feedback</h3>

        <p>
          If you experience an accessibility barrier or have
          suggestions for improvement, please contact me at{" "}
          <a href="mailto:cyaf2004@gmail.com">
            cyaf2004@gmail.com
          </a>.
        </p>

        <button
          className="statement-close-button"
          type="button"
          onClick={closeAccessibility}
        >
          Close Statement
        </button>
      </dialog>
    </footer>
  );
}
