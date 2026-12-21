import * as React from "react";
export function DebouncedValueHook(e, s, a) {
  let [r, n] = React.useState(a);
  React.useEffect(() => {
    let t = setTimeout(() => {
      n(e);
    }, s);
    return () => clearTimeout(t);
  }, [e, s]);
  return r;
}
