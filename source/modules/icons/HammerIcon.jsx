import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let HammerIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, HammerIconApi = {
  f: function (e) {
    let r = e.fill || "currentColor",
      n = e.secondaryfill || r,
      l = e.width || "1em",
      o = e.height || "1em";
    return <svg height={o} width={l} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...e}>
          {<g fill={r}>
              {[<path d={"M11.529,8.721l-6.563,6.563c-.621,.621-1.629,.621-2.25,0h0c-.621-.621-.621-1.629,0-2.25l6.563-6.563"} fill={"none"} stroke={r} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M16.207,8.944l-1.521,1.521c-.391,.391-1.024,.391-1.414,0L5.742,2.934l.934-.934,4.191,.493c.223,.026,.431,.127,.59,.286l4.75,4.75c.391,.391,.391,1.024,0,1.414Z"} fill={"none"} stroke={n} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
            </g>}
        </svg>;
  }
};
export { HammerIconApi };
export const HammerIcon = HammerIconApi.f;
