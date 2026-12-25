import { createContext, useContext } from "react";

const ServerHostConfigContext = createContext();
const defaultHostConfig = {
  displayBrand: "TypingMind",
};

export function ServerHostConfigProvider({ children, serverHostConfig }) {
  return (
    <ServerHostConfigContext.Provider
      value={serverHostConfig || defaultHostConfig}
    >
      {children}
    </ServerHostConfigContext.Provider>
  );
}

export const useServerHostConfig = () => useContext(ServerHostConfigContext);
