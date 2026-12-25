import { useEffect, useState } from "react";
import { createPersistedState } from "./LocalState.jsx";
import { captureException } from "@sentry/browser";
const useThemeMode = createPersistedState("useThemeMode");
const useTheme = () => {
  const [themeMode, setThemeMode] = useThemeMode("system");
  const [matches, setMatches] = useState(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  useEffect(() => {
    if (themeMode === "system") {
      try {
        const handleChange = (event) => {
          setMatches(event.matches);
        };
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        if (mediaQuery?.addEventListener) {
          mediaQuery.addEventListener("change", handleChange);
          return () => {
            mediaQuery.removeEventListener("change", handleChange);
          };
        }
        mediaQuery.addListener(handleChange);
        return () => {
          mediaQuery.removeListener(handleChange);
        };
      } catch (error) {
        console.error("Error on listening dark mode change event", error);
        captureException(error);
      }
    }
  }, [themeMode]);
  return {
    isDarkMode: themeMode === "system" ? matches : themeMode === "dark",
    setThemeMode,
    themeMode,
  };
};
export { useTheme };
