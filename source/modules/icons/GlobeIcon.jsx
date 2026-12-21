import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let GlobeIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, GlobeIconApi = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...i
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
            {<g fill={fill}>
                {[<ellipse cx={"9"} cy={"9"} fill={"none"} rx={"3"} ry={"7.25"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"2.106"} x2={"15.894"} y1={"6.75"} y2={"6.75"} />, <line fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"2.29"} x2={"15.71"} y1={"11.75"} y2={"11.75"} />, <circle cx={"9"} cy={"9"} fill={"none"} r={"7.25"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
              </g>}
          </svg>;
  }
};
export { GlobeIconApi };
export const GlobeIcon = GlobeIconApi.f;
