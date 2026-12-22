import { Theme } from "../../Theme.jsx";
import { MoonIcon, SunIcon } from "../../icons/ReactIconsSevenGlyphPack.jsx";
import { i18n } from "@lingui/core";
import { SystemThemeIcon } from "../SystemThemeIcon.jsx";
export function DarkModeButtonView() {
  let { themeMode, setThemeMode } = Theme();
  return (
    <button
      onClick={() =>
        setThemeMode(
          "light" === themeMode
            ? "dark"
            : "dark" === themeMode
              ? "system"
              : "light",
        )
      }
      type="button"
      data-element-id="dark-mode-button"
      className="cursor-default bg-white/20 text-white group flex items-center justify-center rounded-md px-2 py-1 text-xs hover:bg-white/40 transition-all space-x-2"
    >
      {"dark" === themeMode ? (
        <MoonIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "WhnWdJ",
          })}
          className="h-4 w-4"
        />
      ) : "light" === themeMode ? (
        <SunIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "yTmIDf",
          })}
          className="w-4 h-4"
        />
      ) : "system" === themeMode ? (
        <SystemThemeIcon
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "ide_cZ",
          })}
          className="w-4 h-4"
        />
      ) : null}
    </button>
  );
}
