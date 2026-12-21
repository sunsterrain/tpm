import "react/jsx-runtime";
import * as ReactImport from "react";
import { z as IntersectionObserverUtilities_z } from "./IntersectionObserverUtilities.jsx";
ReactImport;
const LazyRenderContainer_f = ({
  minHeight,
  children,
  disabled,
  className,
  initialInView = false
}) => disabled ? children : <IntersectionObserverUtilities_z initialInView={initialInView} rootMargin={"200px 0px 0px 0px"}>
        {({
    ref,
    inView
  }) => <div style={{
    minHeight
  }} ref={ref} className={className}>
            {inView && children}
          </div>}
      </IntersectionObserverUtilities_z>;
export const LazyRenderContainer = LazyRenderContainer_f;
