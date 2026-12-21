import "react/jsx-runtime";
import * as React from "react";
let n = (0, React.createContext)(),
  i = {
    displayBrand: "TypingMind",
  };
function ServerHostConfigProvider({ children, value }) {
  return <n.Provider value={value || i}>{children}</n.Provider>;
}
const useServerHostConfig = () => React.useContext(n);
export { ServerHostConfigProvider, useServerHostConfig };
