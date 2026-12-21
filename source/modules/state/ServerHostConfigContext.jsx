import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let ServerHostConfigContextApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  React = ReactImport;
let n = (0, React.createContext)(),
  i = {
    displayBrand: "TypingMind"
  };
ServerHostConfigContextApi = {
  U: function ({
    children,
    value
  }) {
    return <n.Provider value={value || i}>{children}</n.Provider>;
  },
  H: () => React.useContext(n)
};
export { ServerHostConfigContextApi };
