import { createContext, useContext } from "react";

export interface ServerHostConfig {
  displayBrand?: string;
  [name: string]: any;
}

/** What the server says about the site it is hosting: the brand to show and any limits on it. */
export const ServerHostConfigContext = createContext<ServerHostConfig | undefined>(undefined);

export const DEFAULT_HOST_CONFIG = { displayBrand: "TypingMind" };

export const useServerHostConfig: any = () => useContext(ServerHostConfigContext);
