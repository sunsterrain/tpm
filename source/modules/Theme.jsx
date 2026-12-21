import * as React from "react";
import { LocalState_f } from "./LocalState.jsx";
import { captureException } from "@sentry/browser";
let useThemeMode = LocalState_f("useThemeMode");
const Theme_f = () => {
  let [themeMode, setThemeMode] = useThemeMode("system"),
    [o, i] = React.useState(typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  return React.useEffect(() => {
    if ("system" === themeMode) try {
      let e = e => {
          i(e.matches);
        },
        t = window.matchMedia("(prefers-color-scheme: dark)");
      if (t?.addEventListener) return t.addEventListener("change", e), () => {
        t.removeEventListener("change", e);
      };
      return t.addListener(e), () => {
        t.removeListener(e);
      };
    } catch (error) {
      console.error("Error on listening dark mode change event", error), captureException(error);
    }
  }, [themeMode]), {
    isDarkMode: "system" === themeMode ? o : "dark" === themeMode,
    setThemeMode,
    themeMode
  };
};
export { Theme_f };
