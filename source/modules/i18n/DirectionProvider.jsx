import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let DirectionProviderApi;
var React = ReactImport,
  ReactJsxRuntime = ReactJsxRuntimeImport,
  i = React.createContext(void 0);
DirectionProviderApi = {
  Provider: e => {
    let {
      dir,
      children
    } = e;
    return <i.Provider value={dir}>{children}</i.Provider>;
  },
  useDirection: function (e) {
    let r = React.useContext(i);
    return e || r || "ltr";
  }
};
export { DirectionProviderApi };
