import { useLayoutEffect, useRef, useState } from "react";
import "../ChatPage.jsx";
import { useInView } from "react-intersection-observer";
export function LazyRenderInView({ children, className, style, forceRender }) {
  const [count, setCount] = useState(0);
  const divRef = useRef(null);
  const { ref: inViewRef, inView } = useInView({
    threshold: 0,
    rootMargin: "200px 0px 200px 0px",
  });
  useLayoutEffect(() => {
    let resizeObserver;
    const element = divRef.current?.children?.[0];
    if (inView && element) {
      resizeObserver = new ResizeObserver((list) => {
        if (list && list.length > 0) {
          setCount(Math.round(list[0].contentRect.height));
        }
      });
      resizeObserver.observe(element);
      const elementHeight = Math.round(element.offsetHeight);
      setCount((previousCount) => {
        if (!previousCount) return elementHeight;
      });
    }
    return () => {
      resizeObserver?.disconnect();
    };
  }, [inView, children]);
  const inView2 = inView || count === 0 || forceRender;
  return (
    <div ref={inViewRef} style={style} className={className}>
      {inView2 ? (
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
