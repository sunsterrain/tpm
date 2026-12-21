import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let FolderIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
FolderIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...r
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
        {<g fill={"currentColor"}>
            {[<path d={"M1.75,7.75V3.75c0-.552,.448-1,1-1h3.797c.288,0,.563,.125,.753,.342l2.325,2.658"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <rect height={"9.5"} width={"14.5"} fill={"none"} rx={"2"} ry={"2"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"1.75"} y={"5.75"} />]}
          </g>}
      </svg>;
  }
};
export { FolderIconApi };
export const FolderIcon = FolderIconApi.f;
