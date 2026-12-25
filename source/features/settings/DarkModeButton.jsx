import { useTheme } from "../../application/useTheme.js";
import { MoonIcon } from "../../shared/icons/MoonIcon.jsx";
import { SunFlatIcon } from "../../shared/icons/SunFlatIcon.jsx";
import { i18n } from "@lingui/core";
import { SystemThemeIcon } from "./SystemThemeIcon.js";
import { DarkModeButtonFrame } from "./DarkModeButtonFrame.jsx";

function ThemeModeIcon({ themeMode }) {
  if (themeMode === "dark")
    return (
      <MoonIcon
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "WhnWdJ" /* Theme: Dark Mode */,
        })}
        className="h-4 w-4"
      />
    );
  if (themeMode === "light")
    return (
      <SunFlatIcon
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "yTmIDf" /* Theme: Light Mode */,
        })}
        className="w-4 h-4"
      />
    );
  if (themeMode === "system")
    return (
      <SystemThemeIcon
        data-tooltip-id="global"
        data-tooltip-content={i18n._({
          id: "ide_cZ" /* Theme: System Setting */,
        })}
        className="w-4 h-4"
      />
    );
  return null;
}

export function DarkModeButton() {
  const { themeMode, setThemeMode } = useTheme();
  return (
    <DarkModeButtonFrame
      onClick={() =>
        setThemeMode(
          themeMode === "light"
            ? "dark"
            : themeMode === "dark"
              ? "system"
              : "light",
        )
      }
      type="button"
      data-element-id="dark-mode-button"
    >
      <ThemeModeIcon themeMode={themeMode} />
    </DarkModeButtonFrame>
  );
}
