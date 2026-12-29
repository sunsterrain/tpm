import { tooltip } from "../../shared/ui/tooltip.ts";
import { useTheme } from "../../application/useTheme.ts";
import { MoonIcon, SunFlatIcon, SystemThemeIcon } from "../../shared/icons/libraryIcons.ts";
import { i18n } from "@lingui/core";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function DarkModeButtonFrame(props: ButtonProps) {
  return (
    <Button
      className="rounded-md flex items-center justify-center transition-all text-xs px-2 py-1 cursor-default text-white bg-white/20 group space-x-2 hover:bg-white/40"
      {...props}
    />
  );
}

function ThemeModeIcon({ themeMode }: { themeMode: string }) {
  if (themeMode === "dark")
    return <MoonIcon {...tooltip(i18n._("Theme: Dark Mode"))} className="h-4 w-4" />;
  if (themeMode === "light")
    return <SunFlatIcon {...tooltip(i18n._("Theme: Light Mode"))} className="w-4 h-4" />;
  if (themeMode === "system")
    return <SystemThemeIcon {...tooltip(i18n._("Theme: System Setting"))} className="w-4 h-4" />;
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
