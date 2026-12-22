import { createContext, useContext } from "react";
const ServerHostConfigContext = createContext();
const defaultHostConfig = {
  displayBrand: "TypingMind",
};
function ServerHostConfigProvider({ children, serverHostConfig }) {
  return (
    <ServerHostConfigContext.Provider
      value={serverHostConfig || defaultHostConfig}
    >
      {children}
    </ServerHostConfigContext.Provider>
  );
}
const useServerHostConfig = () => useContext(ServerHostConfigContext);
export { ServerHostConfigProvider, useServerHostConfig };
