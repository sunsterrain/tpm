import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let CloseIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
CloseIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...s
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...s}>
        {<g fill={"currentColor"}>
            {[<path d={"M14 4L4 14"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M4 4L14 14"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
          </g>}
      </svg>;
  }
};
export { CloseIconApi };
export const CloseIcon = CloseIconApi.f;
