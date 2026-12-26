import { accentThemeColors } from "./accentThemeColors.ts";
import { accentThemeRules } from "./accentThemeRules.ts";
import { citrusSunsetTheme } from "./citrusSunsetTheme.ts";

type AccentThemeName = keyof typeof accentThemeColors;

const accentThemeVariables = (colors: (typeof accentThemeColors)[AccentThemeName]) => `:root {
    --dark-bg-workspace: ${colors.darkWorkspaceColor};
    --dark-bg: ${colors.darkColor};
    --dark-hover: ${colors.darkHoverColor};
    --hover-overlay: ${colors.hoverOverlayColor};
    --border-outline: ${colors.outlineColor};
    --text-dark: ${colors.darkTextColor};
    --text-light: ${colors.lightTextColor};
    --side-bar-bg: ${colors.sideBarColor};
    --side-bar-btn: ${colors.sideBarButtonColor};
    --side-bar-hover: ${colors.sideBarHoverColor};
    --placeholder-text: ${colors.placeholderColor};
    --gradient-stop-1: ${colors.gradientStartColor};
    --gradient-stop-2: ${colors.gradientEndColor};
    --chat-item-bg: ${colors.chatItemColor};
    --dark-btn-bg: rgb(24 24 27);
    --light-bg: ${colors.lightColor}40
  }
`;

/** The style sheet of a built-in theme. Custom themes bring their own CSS. */
export function getThemeStyles(themeName: string) {
  if (!themeName || themeName === "default") return "";
  if (Object.hasOwn(accentThemeColors, themeName))
    return accentThemeVariables(accentThemeColors[themeName as AccentThemeName]) + accentThemeRules;
  if (themeName === "citrus-sunset") return citrusSunsetTheme;
}
