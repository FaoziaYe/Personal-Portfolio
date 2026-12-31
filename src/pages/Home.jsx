
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import GardenEnvironment from "../components/garden/GardenEnvironment";
import HeroIntroduction from "../components/portfolio/HeroIntroduction";
import AtAGlance from "../components/portfolio/AtAGlance";
import TechStack from "../components/portfolio/TechStack";

export default function Home() {
  return (
    <section
      id="home"
      className="garden-hero"
      aria-label="Welcome to Faozia's Secret Garden"
    >
      <GardenEnvironment />

      <div className="hero-navigation">
        <Navbar />
      </div>

      <div className="hero-content">
        <div className="hero-grid">
          <HeroIntroduction />
          <AtAGlance />
        </div>

        <TechStack />

        <Link
          to="/about"
          className="scroll-down"
          aria-label="Explore the About Me page"
        >
          <ChevronDown size={24} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
