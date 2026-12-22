import "react/jsx-runtime";
import "react";
import { InView } from "react-intersection-observer";
const LazyInViewContainer = ({
  minHeight,
  children,
  disabled,
  className,
  initialInView = false,
}) =>
  disabled ? (
    children
  ) : (
    <InView initialInView={initialInView} rootMargin="200px 0px 0px 0px">
      {({ ref, inView }) => (
        <div
          style={{
            minHeight,
          }}
          ref={ref}
          className={className}
        >
          {inView && children}
        </div>
      )}
    </InView>
  );
export const LazyRenderContainer = LazyInViewContainer;
