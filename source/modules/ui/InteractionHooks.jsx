import * as React from "react";
function InteractionHooks_k(e, r) {
  let [n, l] = React.useState(e);
  return React.useEffect(() => {
    let t = setTimeout(() => {
      l(e);
    }, r);
    return () => {
      clearTimeout(t);
    };
  }, [e, r]), n;
}
const InteractionHooks_l = () => {
  let e = React.useRef(true);
  return React.useEffect(() => {
    e.current = false;
  }, []), e.current;
};
function InteractionHooks_m(e, r) {
  React.useEffect(() => {
    let t = t => {
      !e.current || e.current.contains(t.target) || r(t);
    };
    return document.addEventListener("mousedown", t), document.addEventListener("touchstart", t), () => {
      document.removeEventListener("mousedown", t), document.removeEventListener("touchstart", t);
    };
  }, [e, r]);
}
export { InteractionHooks_k, InteractionHooks_m, InteractionHooks_l };
