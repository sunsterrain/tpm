import "react/jsx-runtime";
import * as React from "react";
let n = (0, React.createContext)(),
  i = {
    displayBrand: "TypingMind"
  };
function ServerHostConfigContext_U({
  children,
  value
}) {
  return <n.Provider value={value || i}>{children}</n.Provider>;
}
const ServerHostConfigContext_H = () => React.useContext(n);
export { ServerHostConfigContext_U, ServerHostConfigContext_H };
