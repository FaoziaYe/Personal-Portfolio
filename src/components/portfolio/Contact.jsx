
import {
  Flower2,
  Mail,
  BriefcaseBusiness,
  CodeXml,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import "../../styles/contact.css";

const contactLinks = [
  {
    title: "Email",
    description: "cyaf2004@gmail.com",
    icon: Mail,
    href: "mailto:cyaf2004@gmail.com",
    external: false,
  },
  {
    title: "LinkedIn",
    description: "Let's connect",
    icon: BriefcaseBusiness,
    href: "https://www.linkedin.com/in/faozia-coulibaly-8526b02bb/",
    external: true,
  },
  {
    title: "GitHub",
    description: "FaoziaYe",
    icon: CodeXml,
    href: "https://github.com/FaoziaYe",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <header className="contact-header">
        <p className="contact-eyebrow">Let's Connect</p>

        <h2 id="contact-heading">Get in Touch</h2>

        <div className="contact-divider" aria-hidden="true">
          <span />
          <Flower2 size={24} />
          <span />
        </div>

        <h3>Let's Grow Together</h3>

        <p className="contact-description">
          I'm open to professional opportunities, meaningful
          collaborations, and conversations about technology
          and cybersecurity.
        </p>
      </header>

      <div className="contact-grid">
        {contactLinks.map(
          ({ title, description, icon: Icon, href, external }) => (
            <a
              key={title}
              className="contact-card"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <div className="contact-icon">
                <Icon size={30} aria-hidden="true" />
              </div>

              <h3>{title}</h3>

              <p>{description}</p>

              <ArrowUpRight
                className="contact-arrow"
                size={20}
                aria-hidden="true"
              />

              <span className="sr-only">
                {external
                  ? " (opens in a new tab)"
                  : " (opens your email application)"}
              </span>
            </a>
          )
        )}
      </div>

      <div className="contact-location">
        <MapPin size={20} aria-hidden="true" />

        <span>
          Connecticut · Relocating to Houston, TX
        </span>
      </div>
    </section>
  );
}

