import * as React from "react";
function useDebouncedValue(value, value2) {
  let [state, setState] = React.useState(value);
  React.useEffect(() => {
    let setTimeoutResult = setTimeout(() => {
      setState(value);
    }, value2);
    return () => {
      clearTimeout(setTimeoutResult);
    };
  }, [value, value2]);
  return state;
}
const useIsFirstRender = () => {
  let ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = false;
  }, []);
  return ref.current;
};
function useClickOutside(ref, callback) {
  React.useEffect(() => {
    let helper = (event) => {
      !ref.current || ref.current.contains(event.target) || callback(event);
    };
    document.addEventListener("mousedown", helper);
    document.addEventListener("touchstart", helper);
    return () => {
      document.removeEventListener("mousedown", helper);
      document.removeEventListener("touchstart", helper);
    };
  }, [ref, callback]);
}
export { useDebouncedValue, useClickOutside, useIsFirstRender };
