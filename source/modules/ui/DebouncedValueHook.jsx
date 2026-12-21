import * as React from "react";
function DebouncedValueHook_f(e, s, a) {
  let [r, n] = React.useState(a);
  return React.useEffect(() => {
    let t = setTimeout(() => {
      n(e);
    }, s);
    return () => clearTimeout(t);
  }, [e, s]), r;
}
export const DebouncedValueHook = DebouncedValueHook_f;
