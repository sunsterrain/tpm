import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { FOLLOW_APP_THEME } from "./ApplicationConstants.jsx";
import { createPersistedState } from "../LocalState.jsx";
const useSidebarTheme = createPersistedState("useSidebarTheme");
const useResolvedSidebarTheme = (defaultTheme = FOLLOW_APP_THEME) => {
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
export { useResolvedSidebarTheme };
