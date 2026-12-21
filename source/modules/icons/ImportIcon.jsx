import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ImportIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ImportIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"currentColor"}>
            {[<path d={"M11.75,6.75h1c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H5.25c-1.105,0-2-.895-2-2v-5.5c0-1.105,.895-2,2-2h1"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"12 10.25 9 13.25 6 10.25"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"13.25"} y2={"1.75"} />]}
          </g>}
      </svg>;
  }
};
export { ImportIconApi };
export const ImportIcon = ImportIconApi.f;
