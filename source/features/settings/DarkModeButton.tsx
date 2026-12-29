import { tooltip } from "../../shared/ui/tooltip.ts";
import { useTheme } from "../../application/useTheme.ts";
import { MoonIcon, SunFlatIcon, SystemThemeIcon } from "../../shared/icons/libraryIcons.ts";
import { i18n } from "@lingui/core";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function DarkModeButtonFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      transition="all"
      scale="xs"
      padding="mini"
      cursor="default"
      tone="white"
      fill="whiteGlassStrong"
      group
      spaceX="2"
      className="hover:bg-white/40"
      {...props}
    />
  );
}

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
