import type { HostConfig } from "../shared/types";
import { DEFAULT_HOST_CONFIG, ServerHostConfigContext } from "../services/api/serverHostConfig.ts";
import type { ReactNode } from "react";

export function ServerHostConfigProvider({
  children,
  serverHostConfig,
}: {
  children: ReactNode;
  serverHostConfig: HostConfig;
}) {
  return (
    <ServerHostConfigContext.Provider value={serverHostConfig || DEFAULT_HOST_CONFIG}>
      {children}
    </ServerHostConfigContext.Provider>
  );
}
