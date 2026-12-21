import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ReplyIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReplyIconApi = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...i
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
          {<g fill={fill}>
              {[<path d={"M2.75,8.25H13.25c1.105,0,2,.895,2,2v4"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"7 12.5 2.75 8.25 7 4"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
            </g>}
        </svg>;
  }
};
export { ReplyIconApi };
export const ReplyIcon = ReplyIconApi.f;
