import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let DownloadIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
DownloadIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...n
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...n}>
        {<g fill={"currentColor"}>
            {[<path d={"M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"5.5 6.75 9 10.25 12.5 6.75"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"10.25"} y2={"2.75"} />]}
          </g>}
      </svg>;
  }
};
export { DownloadIconApi };
export const DownloadIcon = DownloadIconApi.f;
