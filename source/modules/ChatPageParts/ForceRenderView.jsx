import * as React from "react";
import "../ChatPage.jsx";
import { useInView } from "../ui/IntersectionObserverUtilities.jsx";
export function ForceRenderView({
  children,
  className,
  style: style2,
  forceRender,
}) {
  let [n, i] = React.useState(0),
    divRef = React.useRef(null),
    { ref, inView } = useInView({
      threshold: 0,
      rootMargin: "200px 0px 200px 0px",
    });
  React.useLayoutEffect(() => {
    let e,
      t = divRef.current?.children?.[0];
    if (inView && t) {
      (e = new ResizeObserver((e) => {
        e && e.length > 0 && i(Math.round(e[0].contentRect.height));
      })).observe(t);
      let s = Math.round(t.offsetHeight);
      i((e) => {
        if (!e) return s;
      });
    }
    return () => {
      e?.disconnect();
    };
  }, [inView, children]);
  let d = inView || 0 === n || forceRender;
  return (
    <div ref={ref} style={style2} className={className}>
      {d ? (
        <div
          style={
            n
              ? {
                  height: n,
                }
              : {}
          }
          ref={divRef}
        >
          {children}
        </div>
      ) : (
        <div
          style={
            n
              ? {
                  height: n,
                }
              : {}
          }
          aria-hidden="true"
        />
      )}
    </div>
  );
}
