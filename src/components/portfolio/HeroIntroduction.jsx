import { Link } from "react-router-dom";
import {
  MapPin,
  GraduationCap,
  Target,
  Rocket,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function HeroIntroduction() {
  return (
    <div className="hero-introduction">

      <div className="hero-greeting">
        <span>HI, I'M</span>
      </div>

      <h1>Faozia Coulibaly</h1>

      <h2>IT & Cybersecurity Student</h2>

      <p className="hero-description">
        Building secure, impactful, and user-centered
        solutions at the intersection of technology,
        security, and creativity.
      </p>

      <ul className="hero-information">
        <li>
          <MapPin aria-hidden="true" />
          <span>Connecticut, US</span>
        </li>

        <li>
          <GraduationCap aria-hidden="true" />
          <span>IT & Cybersecurity</span>
        </li>

        <li>
          <Target aria-hidden="true" />
          <span>SOC · IR · IT Support</span>
        </li>
      </ul>

      <div className="hero-buttons">

        <Link to="/projects" className="hero-button primary-button">
          <Rocket aria-hidden="true" />
          Explore My Work
          <ArrowRight aria-hidden="true" />
        </Link>

        <Link to="/resume" className="hero-button secondary-button">
          <BookOpen aria-hidden="true" />
          View Résumé
        </Link>

      </div>
    </div>
  );
}
