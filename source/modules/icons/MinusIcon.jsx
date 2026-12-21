import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let MinusIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
MinusIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...o
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
        {<g fill={"currentColor"}>
            {<path d={"M3.25 9H14.75"} stroke={"currentColor"} strokeWidth={"1.5"} strokeLinecap={"round"} strokeLinejoin={"round"} fill={"none"} />}
          </g>}
      </svg>;
  }
};
export { MinusIconApi };
export const MinusIcon = MinusIconApi.f;
