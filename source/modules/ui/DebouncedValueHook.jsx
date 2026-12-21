import * as React from "react";
export function DebouncedValueHook(props, value, value2) {
  let [state, setState] = React.useState(value2);
  React.useEffect(() => {
    let setTimeoutResult = setTimeout(() => {
      setState(props);
    }, value);
    return () => clearTimeout(setTimeoutResult);
  }, [props, value]);
  return state;
}
