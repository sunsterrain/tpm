import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let DebouncedValueHookApi;
var React = ReactImport;
DebouncedValueHookApi = {
  f: function (e, s, a) {
    let [r, n] = React.useState(a);
    return React.useEffect(() => {
      let t = setTimeout(() => {
        n(e);
      }, s);
      return () => clearTimeout(t);
    }, [e, s]), r;
  }
};
export { DebouncedValueHookApi };
export const DebouncedValueHook = DebouncedValueHookApi.f;
