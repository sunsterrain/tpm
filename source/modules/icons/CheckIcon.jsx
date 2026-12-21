import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let CheckIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
CheckIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    thick,
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"currentColor"}>
            {<path d={"M2.75 9.5L6.5 13.25L15.25 4.5"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={thick ? "3" : "1.5"} />}
          </g>}
      </svg>;
  }
};
export { CheckIconApi };
export const CheckIcon = CheckIconApi.f;
