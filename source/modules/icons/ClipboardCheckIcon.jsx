import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ClipboardCheckIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ClipboardCheckIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...o
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
        {<g fill={"currentColor"}>
            {[<path d={"M6.25,2.75h-1c-1.105,0-2,.895-2,2V14.25c0,1.105,.895,2,2,2h7.5c1.105,0,2-.895,2-2V4.75c0-1.105-.895-2-2-2h-1"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <rect height={"3"} width={"5.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"6.25"} y={"1.25"} />, <polyline fill={"none"} points={"6.25 10.25 8 12.25 11.75 7.25"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
          </g>}
      </svg>;
  }
};
export { ClipboardCheckIconApi };
export const ClipboardCheckIcon = ClipboardCheckIconApi.f;
