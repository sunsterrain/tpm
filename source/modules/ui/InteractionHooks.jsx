import * as React from "react";
function useDebouncedValue(e, r) {
  let [n, l] = React.useState(e);
  React.useEffect(() => {
    let t = setTimeout(() => {
      l(e);
    }, r);
    return () => {
      clearTimeout(t);
    };
  }, [e, r]);
  return n;
}
const useIsFirstRender = () => {
  let e = React.useRef(true);
  React.useEffect(() => {
    e.current = false;
  }, []);
  return e.current;
};
function useClickOutside(e, r) {
  React.useEffect(() => {
    let t = (t) => {
      !e.current || e.current.contains(t.target) || r(t);
    };
    document.addEventListener("mousedown", t);
    document.addEventListener("touchstart", t);
    return () => {
      document.removeEventListener("mousedown", t);
      document.removeEventListener("touchstart", t);
    };
  }, [e, r]);
}
export { useDebouncedValue, useClickOutside, useIsFirstRender };
