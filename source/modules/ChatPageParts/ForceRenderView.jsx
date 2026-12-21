import * as React from "react";
import "../ChatPage.jsx";
import { useInView } from "../ui/IntersectionObserverUtilities.jsx";
export function ForceRenderView({
  children,
  className,
  style: style2,
  forceRender,
}) {
  let [count, setCount] = React.useState(0),
    divRef = React.useRef(null),
    { ref, inView } = useInView({
      threshold: 0,
      rootMargin: "200px 0px 200px 0px",
    });
  React.useLayoutEffect(() => {
    let value,
      element = divRef.current?.children?.[0];
    if (inView && element) {
      (value = new ResizeObserver((list) => {
        list &&
          list.length > 0 &&
          setCount(Math.round(list[0].contentRect.height));
      })).observe(element);
      let value2 = Math.round(element.offsetHeight);
      setCount((previousCount) => {
        if (!previousCount) return value2;
      });
    }
    return () => {
      value?.disconnect();
    };
  }, [inView, children]);
  let value3 = inView || 0 === count || forceRender;
  return (
    <div ref={ref} style={style2} className={className}>
      {value3 ? (
        <div
          style={
            count
              ? {
                  height: count,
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
            count
              ? {
                  height: count,
                }
              : {}
          }
          aria-hidden="true"
        />
      )}
    </div>
  );
}
