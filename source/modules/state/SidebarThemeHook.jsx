import { useServerHostConfig } from "./ServerHostConfigContext.jsx";
import { FOLLOW_APP_THEME } from "./ApplicationConstants.jsx";
import { createPersistedState } from "../LocalState.jsx";
let useSidebarTheme = createPersistedState("useSidebarTheme");
const useResolvedSidebarTheme = (value = FOLLOW_APP_THEME) => {
  let serverHostConfig = useServerHostConfig(),
    [sidebarTheme, setSidebarTheme] = useSidebarTheme(value),
    selected = serverHostConfig?.themeSettings?.selected;
  return selected === "green" || selected === "purple"
    ? ["always-dark", setSidebarTheme]
    : [
        serverHostConfig?.metadata?.sidebarTheme || sidebarTheme,
        setSidebarTheme,
      ];
};
export { useResolvedSidebarTheme };
