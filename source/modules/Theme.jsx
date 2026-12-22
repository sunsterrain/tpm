import * as React from "react";
import { createPersistedState } from "./LocalState.jsx";
import { captureException } from "@sentry/browser";
let useThemeMode = createPersistedState("useThemeMode");
const useTheme = () => {
  let [themeMode, setThemeMode] = useThemeMode("system"),
    [state, setState] = React.useState(
      typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
  React.useEffect(() => {
    if (themeMode === "system")
      try {
        let handleChange = (value) => {
            setState(value.matches);
          },
          mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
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
  }, [themeMode]);
  return {
    isDarkMode: themeMode === "system" ? state : themeMode === "dark",
    setThemeMode,
    themeMode,
  };
};
export { useTheme };
