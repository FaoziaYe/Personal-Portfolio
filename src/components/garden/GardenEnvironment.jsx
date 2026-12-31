
import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

import FloatingPetals from "./FloatingPetals";
import CherryBlossoms from "./CherryBlossoms";
import KoiFish from "./KoiFish";
import WaterRipples from "./WaterRipples";

import { useAccessibility } from "../../context/AccessibilityContext";

import "../../styles/garden.css";

export default function GardenEnvironment() {
  const {
    preferences,
    effectiveReducedMotion,
  } = useAccessibility();

  const environmentRef = useRef(null);

  const transition = useRef({
    value: preferences.theme === "dark" ? 1 : 0,
  });

  useLayoutEffect(() => {
    const environment = environmentRef.current;

    if (!environment) return;

    const target =
      preferences.theme === "dark" ? 1 : 0;

    function updateEnvironment() {
      environment.style.setProperty(
        "--night-progress",
        transition.current.value
      );
    }

    updateEnvironment();

    const animation = gsap.to(
      transition.current,
      {
        value: target,
        duration: effectiveReducedMotion ? 0 : 0.65,
        ease: "power2.inOut",
        overwrite: true,
        onUpdate: updateEnvironment,
      }
    );

    return () => animation.kill();
  }, [
    preferences.theme,
    preferences.distractionFree,
    effectiveReducedMotion,
  ]);

  if (preferences.distractionFree) {
    return null;
  }

  return (
    <div
      ref={environmentRef}
      className={`garden-environment decorative-environment ${
        preferences.theme === "dark"
          ? "garden-night"
          : "garden-day"
      }`}
      aria-hidden="true"
    >
      <div className="garden-background garden-background-day" />

      <div className="garden-background garden-background-night" />

      <div className="garden-overlay garden-overlay-day" />

      <div className="garden-overlay garden-overlay-night" />

      <div className="water-layer">
        <WaterRipples transition={transition} />
      </div>

      <div className="koi-layer">
        <KoiFish />
      </div>

      <div className="petal-layer">
        <CherryBlossoms />
        <FloatingPetals />
      </div>
    </div>
  );
}
