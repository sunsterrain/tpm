import "react/jsx-runtime";
import * as React from "react";
import { createContext } from "react";
let value2 = createContext(),
  options = {
    displayBrand: "TypingMind",
  };
function ServerHostConfigProvider({ children, value }) {
  return <value2.Provider value={value || options}>{children}</value2.Provider>;
}
const useServerHostConfig = () => React.useContext(value2);
export { ServerHostConfigProvider, useServerHostConfig };
