import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let EditPencilIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
EditPencilIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...o
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
        {<g fill={"currentColor"}>
            {<path d={"M2.75,15.25s3.599-.568,4.546-1.515c.947-.947,7.327-7.327,7.327-7.327,.837-.837,.837-2.194,0-3.03-.837-.837-2.194-.837-3.03,0,0,0-6.38,6.38-7.327,7.327s-1.515,4.546-1.515,4.546h0Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />}
          </g>}
      </svg>;
  }
};
export { EditPencilIconApi };
export const EditPencilIcon = EditPencilIconApi.f;
