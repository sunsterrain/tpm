import { DEFAULT_HOST_CONFIG, ServerHostConfigContext } from "../services/api/serverHostConfig.js";

export function ServerHostConfigProvider({ children, serverHostConfig }) {
  return (
    <ServerHostConfigContext.Provider value={serverHostConfig || DEFAULT_HOST_CONFIG}>
      {children}
    </ServerHostConfigContext.Provider>
  );
}
