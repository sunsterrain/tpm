import * as React from "react";
import { LocalState } from "./LocalState.jsx";
import { captureException } from "@sentry/browser";
let useThemeMode = LocalState("useThemeMode");
const Theme = () => {
  let [themeMode, setThemeMode] = useThemeMode("system"),
    [o, i] = React.useState(
      typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
  React.useEffect(() => {
    if ("system" === themeMode)
      try {
        let e = (e) => {
            i(e.matches);
          },
          t = window.matchMedia("(prefers-color-scheme: dark)");
        if (t?.addEventListener) {
          t.addEventListener("change", e);
          return () => {
            t.removeEventListener("change", e);
          };
        }
        t.addListener(e);
        return () => {
          t.removeListener(e);
        };
      } catch (error) {
        console.error("Error on listening dark mode change event", error);
        captureException(error);
      }
  }, [themeMode]);
  return {
    isDarkMode: "system" === themeMode ? o : "dark" === themeMode,
    setThemeMode,
    themeMode,
  };
};
export { Theme };
