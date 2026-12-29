import { tooltip } from "../../shared/ui/tooltip.ts";
import { useTheme } from "../../application/useTheme.ts";
import { MoonIcon, SunFlatIcon, SystemThemeIcon } from "../../shared/icons/libraryIcons.ts";
import { i18n } from "@lingui/core";
import { DarkModeButtonFrame } from "./DarkModeButtonFrame.tsx";

function ThemeModeIcon({ themeMode }: { themeMode: string }) {
  if (themeMode === "dark")
    return (
      <MoonIcon
        {...tooltip(
          i18n._({
            id: "WhnWdJ" /* Theme: Dark Mode */,
          }),
        )}
        className="h-4 w-4"
      />
    );
  if (themeMode === "light")
    return (
      <SunFlatIcon
        {...tooltip(
          i18n._({
            id: "yTmIDf" /* Theme: Light Mode */,
          }),
        )}
        className="w-4 h-4"
      />
    );
  if (themeMode === "system")
    return (
      <SystemThemeIcon
        {...tooltip(
          i18n._({
            id: "ide_cZ" /* Theme: System Setting */,
          }),
        )}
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
        setThemeMode(themeMode === "light" ? "dark" : themeMode === "dark" ? "system" : "light")
      }
      type="button"
      data-element-id="dark-mode-button"
    >
      <ThemeModeIcon themeMode={themeMode} />
    </DarkModeButtonFrame>
  );
}
