import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ChevronLeftIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ChevronLeftIconApi = {
  f: function ({
    className = "",
    mirrorInRtl = true,
    width = "18px",
    height = "18px",
    ...o
  }) {
    return <svg className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
        {<g fill={"currentColor"}>
            {<polyline points={"11.5 2.75 5.25 9 11.5 15.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />}
          </g>}
      </svg>;
  }
};
export { ChevronLeftIconApi };
export const ChevronLeftIcon = ChevronLeftIconApi.f;
