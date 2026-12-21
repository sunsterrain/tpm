import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let ClockHistoryIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, ClockHistoryIconApi = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...l
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
            {<g fill={fill}>
                {[<path d={"M9 4.75V9L12.25 11.25"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M1.75281 8.79761C1.86001 4.88711 5.0637 1.75 9 1.75C13.004 1.75 16.25 4.996 16.25 9C16.25 13.004 13.004 16.25 9 16.25C5.979 16.25 3.39021 14.4023 2.30081 11.7762"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M1.88 14.695L2.28799 11.75L5.23199 12.157"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
              </g>}
          </svg>;
  }
};
export { ClockHistoryIconApi };
export const ClockHistoryIcon = ClockHistoryIconApi.f;
