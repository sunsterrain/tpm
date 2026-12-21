import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let MicrophoneIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
MicrophoneIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...a
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<rect x={"5.75"} y={"1.75"} width={"6.5"} height={"9.5"} rx={"3.25"} ry={"3.25"} />, <path d={"M15.25,8c0,3.452-2.798,6.25-6.25,6.25h0c-3.452,0-6.25-2.798-6.25-6.25"} />, <line x1={9} y1={"14.25"} x2={9} y2={"16.25"} />]}
          </g>}
      </svg>;
  }
};
export { MicrophoneIconApi };
export const MicrophoneIcon = MicrophoneIconApi.f;
