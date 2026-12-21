import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ArrowUpRightIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ArrowUpRightIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<line x1={"14.25"} y1={"3.75"} x2={"3.75"} y2={"14.25"} />, <polyline points={"8.24 3.75 14.25 3.75 14.25 9.76"} />]}
          </g>}
      </svg>;
  }
};
export { ArrowUpRightIconApi };
export const ArrowUpRightIcon = ArrowUpRightIconApi.f;
