import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let AlertCircleIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
AlertCircleIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<circle cx={9} cy={9} r={"7.25"} />, <line x1={9} y1={"5.431"} x2={9} y2={"9.569"} />, <path d={"M9,13.417c-.552,0-1-.449-1-1s.448-1,1-1,1,.449,1,1-.448,1-1,1Z"} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />]}
          </g>}
      </svg>;
  }
};
export { AlertCircleIconApi };
export const AlertCircleIcon = AlertCircleIconApi.f;
