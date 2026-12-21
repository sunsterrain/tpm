import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ChecklistIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ChecklistIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<polyline points={"2.25 13.391 3.609 14.75 7.006 10.333"} />, <polyline points={"2.25 5.891 3.609 7.25 7.006 2.833"} />, <line x1={"9.75"} y1={"5.25"} x2={"16.25"} y2={"5.25"} />, <line x1={"9.75"} y1={"12.75"} x2={"16.25"} y2={"12.75"} />]}
          </g>}
      </svg>;
  }
};
export { ChecklistIconApi };
export const ChecklistIcon = ChecklistIconApi.f;
