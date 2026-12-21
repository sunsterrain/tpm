import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { IntersectionObserverUtilitiesApi as IntersectionObserverUtilitiesApiImport } from "./IntersectionObserverUtilities.jsx";
let LazyRenderContainerApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport;
var IntersectionObserverUtilitiesApi = IntersectionObserverUtilitiesApiImport;
LazyRenderContainerApi = {
  f: ({
    minHeight,
    children,
    disabled,
    className,
    initialInView = false
  }) => disabled ? children : <IntersectionObserverUtilitiesApi.z initialInView={initialInView} rootMargin={"200px 0px 0px 0px"}>
        {({
      ref,
      inView
    }) => <div style={{
      minHeight
    }} ref={ref} className={className}>
            {inView && children}
          </div>}
      </IntersectionObserverUtilitiesApi.z>
};
export { LazyRenderContainerApi };
export const LazyRenderContainer = LazyRenderContainerApi.f;
