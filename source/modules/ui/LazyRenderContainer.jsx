import "react/jsx-runtime";
import * as ReactImport from "react";
import { InView } from "./IntersectionObserverUtilities.jsx";
ReactImport;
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
