import { createContext, useContext } from "react";

/** What the server says about the site it is hosting: the brand to show and any limits on it. */
export const ServerHostConfigContext = createContext();

export const DEFAULT_HOST_CONFIG = { displayBrand: "TypingMind" };

export const useServerHostConfig = () => useContext(ServerHostConfigContext);
