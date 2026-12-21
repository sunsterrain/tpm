import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let DebouncedValueHookApi;
var React = ReactImport;
DebouncedValueHookApi = {
  f: function (e, s, a) {
    let [r, n] = (0, React.useState)(a);
    return (0, React.useEffect)(() => {
      let t = setTimeout(() => {
        n(e);
      }, s);
      return () => clearTimeout(t);
    }, [e, s]), r;
  }
};
export { DebouncedValueHookApi };
export const DebouncedValueHook = DebouncedValueHookApi.f;
