import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
let ThemeApi;
var React = ReactImport,
  LocalStateApi = LocalStateApiImport,
  SentryBrowser = SentryBrowserImport;
let useThemeMode = (0, LocalStateApi.f)("useThemeMode");
ThemeApi = {
  f: () => {
    let [themeMode, setThemeMode] = useThemeMode("system"),
      [o, i] = (0, React.useState)(typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    return (0, React.useEffect)(() => {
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
        console.error("Error on listening dark mode change event", error), SentryBrowser.y(error);
      }
    }, [themeMode]), {
      isDarkMode: "system" === themeMode ? o : "dark" === themeMode,
      setThemeMode,
      themeMode
    };
  }
};
export { ThemeApi };
