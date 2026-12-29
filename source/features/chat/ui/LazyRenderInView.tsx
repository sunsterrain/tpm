import { useLayoutEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import type { CSSProperties, ReactNode } from "react";

interface LazyRenderInViewProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  forceRender: boolean;
}

export function LazyRenderInView({
  children,
  className,
  style,
  forceRender,
}: LazyRenderInViewProps) {
  const [height, setHeight] = useState<number | undefined>(0);
  const divRef = useRef<any>(null);
  const { ref: inViewRef, inView } = useInView({
    threshold: 0,
    rootMargin: "200px 0px 200px 0px",
  });
  useLayoutEffect(() => {
    let resizeObserver: any;
    const contentElement = divRef.current?.children?.[0];
    if (inView && contentElement) {
      resizeObserver = new ResizeObserver((list) => {
        if (list && list.length > 0) {
          setHeight(Math.round(list[0].contentRect.height));
        }
      });
      resizeObserver.observe(contentElement);
      const elementHeight = Math.round(contentElement.offsetHeight);
      setHeight((previousCount: number | null | undefined) => {
        if (!previousCount) return elementHeight;
      });
    }
    return () => {
      resizeObserver?.disconnect();
    };
  }, [inView, children]);
  const shouldRender = inView || height === 0 || forceRender;
  return (
    <div ref={inViewRef} style={style} className={className}>
      {shouldRender ? (
        <div
          style={
            height
              ? {
                  height,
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
            height
              ? {
                  height,
                }
              : {}
          }
          aria-hidden="true"
        />
      )}
    </div>
  );
}
