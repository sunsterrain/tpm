import { useTheme } from "../../application/useTheme.js";
import {
  MoonIcon,
  SunIcon,
} from "../../shared/icons/ReactIconsSevenGlyphPack.js";
import { i18n } from "@lingui/core";
import { SystemThemeIcon } from "./SystemThemeIcon.js";
import { DarkModeButtonFrame } from "./DarkModeButtonFrame.jsx";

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
      {themeMode === "dark" ? (
        <MoonIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "WhnWdJ" /* Theme: Dark Mode */,
          })}
          className="h-4 w-4"
        />
      ) : themeMode === "light" ? (
        <SunIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "yTmIDf" /* Theme: Light Mode */,
          })}
          className="w-4 h-4"
        />
      ) : themeMode === "system" ? (
        <SystemThemeIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "ide_cZ" /* Theme: System Setting */,
          })}
          className="w-4 h-4"
        />
      ) : null}
    </DarkModeButtonFrame>
  );
}
