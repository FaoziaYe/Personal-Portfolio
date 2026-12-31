
import { useMemo } from "react";
import { useAccessibility } from "../../context/AccessibilityContext";

export default function CherryBlossoms() {
  const {
    preferences,
    effectiveReducedMotion,
  } = useAccessibility();

  const petals = useMemo(() => {
    return Array.from({ length: 55 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      size: 9 + Math.random() * 15,
      duration: 12 + Math.random() * 18,
      delay: -(Math.random() * 30),
      drift: -80 + Math.random() * 160,
      rotation: 180 + Math.random() * 540,
      opacity: 0.5 + Math.random() * 0.5,
      flower: Math.random() < 0.15,
    }));
  }, []);

  if (
    effectiveReducedMotion ||
    preferences.distractionFree ||
    preferences.highContrast
  ) {
    return null;
  }

  return (
    <div
      className="cherry-blossoms"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="falling-blossom"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            "--fall-duration": `${petal.duration}s`,
            "--fall-delay": `${petal.delay}s`,
            "--wind-drift": `${petal.drift}px`,
            "--petal-rotation": `${petal.rotation}deg`,
          }}
        >
          <div className="blossom-sway">
            <svg
              viewBox="0 0 40 40"
              focusable="false"
              aria-hidden="true"
            >
              {petal.flower ? (
                <g>
                  {[0, 72, 144, 216, 288].map(
                    (angle) => (
                      <path
                        key={angle}
                        transform={`rotate(${angle} 20 20)`}
                        d="M20 21
                           C7 16 9 3 16 3
                           L20 7
                           L24 3
                           C31 3 33 16 20 21Z"
                        fill="#F2C5D5"
                        stroke="#DCA3B8"
                        strokeWidth="0.5"
                      />
                    )
                  )}

                  <circle
                    cx="20"
                    cy="20"
                    r="3"
                    fill="#C7839C"
                  />

                  <circle
                    cx="20"
                    cy="20"
                    r="1.3"
                    fill="#E9C58E"
                  />
                </g>
              ) : (
                <g>
                  <path
                    d="M20 37
                       C5 27 3 12 12 5
                       Q16 2 20 8
                       Q25 2 29 5
                       C38 14 33 29 20 37Z"
                    fill="#F3C9D9"
                    stroke="#D99AB1"
                    strokeWidth="0.6"
                  />

                  <path
                    d="M20 34 Q17 20 20 10"
                    fill="none"
                    stroke="#D99AB1"
                    strokeWidth="0.7"
                    opacity="0.6"
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
