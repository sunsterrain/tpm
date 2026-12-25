import { useTheme } from "../../Theme.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { MoonIcon, SunIcon } from "../../icons/ReactIconsSevenGlyphPack.jsx";
import { i18n } from "@lingui/core";
import { SystemThemeIcon } from "../SystemThemeIcon.jsx";
export function DarkModeButton() {
  const { themeMode, setThemeMode } = useTheme();
  return (
    <Button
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
    </Button>
  );
}
