
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// Create a global accessibility context
const AccessibilityContext = createContext(null);

const STORAGE_KEY = "faozia-accessibility";

// Default visitor preferences
const defaultPreferences = {
  fontScale: 1,
  theme: "light",
  highContrast: false,
  reducedMotion: false,
  distractionFree: false,
  increasedSpacing: false,
  underlineLinks: true,
  ambientSound: false,
};

// Retrieve previously saved preferences
function loadPreferences() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? { ...defaultPreferences, ...JSON.parse(saved) }
      : { ...defaultPreferences };
  } catch {
    return { ...defaultPreferences };
  }
}

// Accessibility provider
export function AccessibilityProvider({ children }) {
  const [preferences, setPreferences] = useState(
    loadPreferences
  );

  const [systemReducedMotion, setSystemReducedMotion] =
    useState(
      () =>
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
    );

  // Listen for operating system motion preferences
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function handleChange(event) {
      setSystemReducedMotion(event.matches);
    }

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  // Respect system preferences and distraction-free mode
  const effectiveReducedMotion =
    preferences.reducedMotion ||
    systemReducedMotion ||
    preferences.distractionFree;

  // Apply preferences to the entire website
  useEffect(() => {
    const root = document.documentElement;

    root.dataset.theme = preferences.theme;

    root.dataset.contrast = preferences.highContrast
      ? "high"
      : "normal";

    root.dataset.motion = effectiveReducedMotion
      ? "reduced"
      : "normal";

    root.dataset.spacing = preferences.increasedSpacing
      ? "wide"
      : "normal";

    root.dataset.distraction =
      preferences.distractionFree ? "free" : "normal";

    root.dataset.links = preferences.underlineLinks
      ? "underlined"
      : "default";

    root.style.setProperty(
      "--font-scale",
      preferences.fontScale
    );

    // Remember preferences between visits
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(preferences)
      );
    } catch {
      // Preferences still work if storage is unavailable
    }
  }, [preferences, effectiveReducedMotion]);

  // Update an individual preference
  function updatePreference(name, value) {
    setPreferences((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Restore default preferences
  function resetPreferences() {
    setPreferences({ ...defaultPreferences });
  }

  return (
    <AccessibilityContext.Provider
      value={{
        preferences,
        updatePreference,
        resetPreferences,
        effectiveReducedMotion,
        systemReducedMotion,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

// Reusable hook for accessing preferences
export function useAccessibility() {
  const context = useContext(AccessibilityContext);

  if (!context) {
    throw new Error(
      "useAccessibility must be used within AccessibilityProvider"
    );
  }

  return context;
}
