import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let InfoCircleIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
InfoCircleIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<circle cx={9} cy={9} r={"7.25"} />, <line x1={9} y1={"12.819"} x2={9} y2={"8.25"} />, <path d={"M9,6.75c-.552,0-1-.449-1-1s.448-1,1-1,1,.449,1,1-.448,1-1,1Z"} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />]}
          </g>}
      </svg>;
  }
};
export { InfoCircleIconApi };
export const InfoCircleIcon = InfoCircleIconApi.f;
