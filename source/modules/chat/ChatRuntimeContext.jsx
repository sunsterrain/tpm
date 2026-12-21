import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let ChatRuntimeContextApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  React = ReactImport;
let s = (0, React.createContext)();
ChatRuntimeContextApi = {
  U: function ({
    value,
    children
  }) {
    return <s.Provider value={value}>{children}</s.Provider>;
  },
  s: () => (0, React.useContext)(s) || {}
};
export { ChatRuntimeContextApi };
