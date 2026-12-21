import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let PlayIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
PlayIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...a
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {<path d={"M5.245,2.878l9.492,5.256c.685,.379,.685,1.353,0,1.732L5.245,15.122c-.669,.371-1.495-.108-1.495-.866V3.744c0-.758,.825-1.237,1.495-.866Z"} />}
          </g>}
      </svg>;
  }
};
export { PlayIconApi };
export const PlayIcon = PlayIconApi.f;
