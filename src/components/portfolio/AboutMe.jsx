import {
  Flower2,
  ShieldCheck,
  Monitor,
  CodeXml,
  Users
} from "lucide-react";

import "../../styles/about.css";

const focusAreas = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Security operations, threat analysis, incident response and digital forensics."
  },
  {
    icon: Monitor,
    title: "IT Support",
    description:
      "Technical troubleshooting, audiovisual systems and IT operations."
  },
  {
    icon: CodeXml,
    title: "Development",
    description:
      "Building secure, accessible and user-centered web applications."
  },
  {
    icon: Users,
    title: "Leadership",
    description:
      "Team collaboration, student engagement and STEM education."
  }
];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <header className="about-heading">
        <p className="about-eyebrow">Get to know me</p>

        <h2 id="about-title">Beyond the Code</h2>

        <div className="about-decoration" aria-hidden="true">
          <span />
          <Flower2 />
          <span />
        </div>
      </header>

      <div className="about-grid">
        <div className="about-portrait">
          <img
            src="/images/profile.webp"
            alt="Faozia Coulibaly smiling at a K'nova STEM event"
            width="1024"
            height="683"
            loading="lazy"
          />
        </div>

        <div className="about-biography">
          <h3>Hi, I'm Faozia.</h3>

          <p>
            I'm an Information Technology student at Southern
            Connecticut State University with a strong interest
            in cybersecurity, IT operations and software development.
          </p>

          <p>
            Originally from Burkina Faso, my journey to the United
            States has shaped my adaptability, curiosity and
            commitment to continuous learning. As a first-generation
            college student, I value perseverance, collaboration
            and meaningful opportunities for growth.
          </p>

          <p>
            Through my experience in IT and audiovisual support,
            cybersecurity laboratories and software development
            projects, I enjoy solving real-world problems and
            building technology that is secure, reliable and
            accessible to everyone.
          </p>

          <p>
            My professional interests include security operations,
            incident response, threat intelligence and IT support.
          </p>
        </div>
      </div>

      <ul className="about-focus-grid">
        {focusAreas.map(({ icon: Icon, title, description }) => (
          <li className="about-focus-card" key={title}>
            <Icon aria-hidden="true" />

            <h3>{title}</h3>

            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}