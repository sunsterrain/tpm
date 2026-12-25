import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.js";
import { useSidebarTheme } from "./appearancePreferences.js";

export const useResolvedSidebarTheme = (defaultTheme = FOLLOW_APP_THEME) => {
  const serverHostConfig = useServerHostConfig();
  const [sidebarTheme, setSidebarTheme] = useSidebarTheme(defaultTheme);
  const selected = serverHostConfig?.themeSettings?.selected;
  return selected === "green" || selected === "purple"
    ? ["always-dark", setSidebarTheme]
    : [
        serverHostConfig?.metadata?.sidebarTheme || sidebarTheme,
        setSidebarTheme,
      ];
};
