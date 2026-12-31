
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useAccessibility } from "../../context/AccessibilityContext";
import "../../styles/accessibility.css";

export default function AccessibilityPanel() {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const animationRef = useRef(null);
  const isClosingRef = useRef(false);

const {
  preferences,
  updatePreference,
  resetPreferences,
  systemReducedMotion,
  effectiveReducedMotion,
} = useAccessibility();

  function openPanel() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    animationRef.current?.kill();
    isClosingRef.current = false;
    dialog.classList.remove("is-closing");

    dialog.showModal();

    if (effectiveReducedMotion) {
        gsap.set(dialog, {
        clearProps: "opacity,transform",
        });
        return;
    }

    animationRef.current = gsap.fromTo(
        dialog,
        {
        opacity: 0,
        y: 8,
        },
        {
        opacity: 1,
        y: 0,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "opacity,transform",
        }
    );
    }

    function closePanel() {
    const dialog = dialogRef.current;

    if (!dialog?.open || isClosingRef.current) return;

    animationRef.current?.kill();

    if (effectiveReducedMotion) {
        dialog.close();
        gsap.set(dialog, {
        clearProps: "opacity,transform",
        });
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

        gsap.set(dialog, {
            clearProps: "opacity,transform",
        });

        isClosingRef.current = false;
        },
    });
    }

    // Immediately stop animations when reduced motion is enabled
    useEffect(() => {
    if (!effectiveReducedMotion) return;

    const dialog = dialogRef.current;

    animationRef.current?.kill();

    if (!dialog) return;

    if (isClosingRef.current && dialog.open) {
        dialog.close();
    }

    isClosingRef.current = false;

    gsap.set(dialog, {
        clearProps: "opacity,transform",
    });
    }, [effectiveReducedMotion]);

    // Clean up animations when the component unmounts
    useEffect(() => {
    return () => {
        animationRef.current?.kill();
    };
    }, []);

  const settings = [
    {
      name: "highContrast",
      label: "High contrast",
      description: "Increase contrast between text and backgrounds.",
    },
    {
      name: "reducedMotion",
      label: "Reduce motion",
      description: "Pause decorative movement and animations.",
    },
    {
      name: "distractionFree",
      label: "Distraction-free mode",
      description: "Hide the decorative garden environment.",
    },
    {
      name: "increasedSpacing",
      label: "Increase text spacing",
      description: "Add more space between letters, words and lines.",
    },
    {
      name: "underlineLinks",
      label: "Underline links",
      description: "Make clickable text easier to identify.",
    },
    {
      name: "ambientSound",
      label: "Ambient sound",
      description: "Enable optional garden sounds.",
    },
  ];

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="accessibility-trigger"
        onClick={openPanel}
        aria-haspopup="dialog"
        aria-controls="accessibility-dialog"
      >
        Accessibility
      </button>

      <dialog
        ref={dialogRef}
        id="accessibility-dialog"
        className="accessibility-panel"
        aria-labelledby="accessibility-title"
        aria-describedby="accessibility-description"
        onCancel={(event) => {
            event.preventDefault();
            closePanel();
        }}
        onClose={() => triggerRef.current?.focus()}
      >
        <div className="accessibility-header">
          <h2 id="accessibility-title">
            Accessibility
          </h2>

          <button
            type="button"
            className="accessibility-close"
            aria-label="Close accessibility settings"
            onClick={closePanel}
            autoFocus
          >
            ×
          </button>
        </div>

        <p id="accessibility-description">
          Customize your browsing experience.
          Your preferences will be remembered.
        </p>

        <fieldset className="accessibility-group">
          <legend>Text size</legend>

          <div className="font-size-options">
            {[1, 1.25, 1.5, 2].map((scale) => (
              <label key={scale} className="radio-option">
                <input
                  type="radio"
                  name="font-size"
                  value={scale}
                  checked={preferences.fontScale === scale}
                  onChange={() =>
                    updatePreference("fontScale", scale)
                  }
                />

                <span>{scale * 100}%</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="accessibility-group">
          <legend>Appearance</legend>

          <div className="theme-options">
            <label className="radio-option">
              <input
                type="radio"
                name="theme"
                checked={preferences.theme === "light"}
                onChange={() =>
                  updatePreference("theme", "light")
                }
              />
              Day
            </label>

            <label className="radio-option">
              <input
                type="radio"
                name="theme"
                checked={preferences.theme === "dark"}
                onChange={() =>
                  updatePreference("theme", "dark")
                }
              />
              Night
            </label>
          </div>
        </fieldset>

        <fieldset className="accessibility-group">
          <legend>Browsing preferences</legend>

          {settings.map((setting) => (
            <div
              key={setting.name}
              className="accessibility-setting"
            >
              <input
                type="checkbox"
                id={`setting-${setting.name}`}
                checked={preferences[setting.name]}
                aria-describedby={`description-${setting.name}`}
                onChange={(event) =>
                  updatePreference(
                    setting.name,
                    event.target.checked
                  )
                }
              />

              <div>
                <label htmlFor={`setting-${setting.name}`}>
                  {setting.label}
                </label>

                <p id={`description-${setting.name}`}>
                  {setting.description}
                </p>
              </div>
            </div>
          ))}

          {systemReducedMotion && (
            <p className="accessibility-note">
              Your device has reduced motion enabled.
              This website will respect that preference.
            </p>
          )}
        </fieldset>

        <button
          type="button"
          className="accessibility-reset"
          onClick={resetPreferences}
        >
          Reset preferences
        </button>

        <button
          type="button"
          className="accessibility-done"
          onClick={closePanel}
        >
          Done
        </button>
      </dialog>
    </>
  );
}
