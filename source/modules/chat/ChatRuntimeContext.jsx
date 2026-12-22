import "react/jsx-runtime";
import * as React from "react";
import { createContext } from "react";
let value2 = createContext();
function ChatRuntimeContextProvider({ value, children }) {
  return <value2.Provider value={value}>{children}</value2.Provider>;
}
const useChatRuntimeContext = () => React.useContext(value2) || {};
export { useChatRuntimeContext, ChatRuntimeContextProvider };
