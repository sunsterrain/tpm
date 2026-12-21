import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let WifiIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
WifiIconApi = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...i
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
          {<g fill={fill}>
              {[<circle cx={"9"} cy={"13.25"} fill={"none"} r={"1.5"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M5.111,9.361c2.148-2.148,5.63-2.148,7.778,0"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M2.282,6.532c3.71-3.71,9.725-3.71,13.435,0"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
            </g>}
        </svg>;
  }
};
export { WifiIconApi };
export const WifiIcon = WifiIconApi.f;
