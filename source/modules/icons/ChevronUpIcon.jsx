import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ChevronUpIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ChevronUpIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...i
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {<polyline points={"2.75 11.5 9 5.25 15.25 11.5"} />}
          </g>}
      </svg>;
  }
};
export { ChevronUpIconApi };
export const ChevronUpIcon = ChevronUpIconApi.f;
