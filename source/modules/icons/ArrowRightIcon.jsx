import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ArrowRightIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ArrowRightIconApi = {
  f: function ({
    className = "",
    mirrorInRtl = true,
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<line x1={"15.25"} y1={9} x2={"2.75"} y2={9} />, <path d={"M11,13.25c1.292-3.5,4.25-4.25,4.25-4.25,0,0-2.958-.75-4.25-4.25"} />]}
          </g>}
      </svg>;
  }
};
export { ArrowRightIconApi };
export const ArrowRightIcon = ArrowRightIconApi.f;
