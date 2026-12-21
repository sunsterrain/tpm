import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ChevronRightIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ChevronRightIconApi = {
  f: function ({
    className = "",
    mirrorInRtl = true,
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"currentColor"}>
            {<polyline points={"6.5 2.75 12.75 9 6.5 15.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />}
          </g>}
      </svg>;
  }
};
export { ChevronRightIconApi };
export const ChevronRightIcon = ChevronRightIconApi.f;
