import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let PopupStackContextApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  React = ReactImport;
let a = (0, React.createContext)();
PopupStackContextApi = {
  U: function ({
    children
  }) {
    let [s, i] = (0, React.useState)([]),
      n = (0, React.useMemo)(() => ({
        openingPopupIDs: s,
        setOpeningPopupIDs: i
      }), [s, i]);
    return <a.Provider value={n}>{children}</a.Provider>;
  },
  D: () => (0, React.useContext)(a)
};
export { PopupStackContextApi };
