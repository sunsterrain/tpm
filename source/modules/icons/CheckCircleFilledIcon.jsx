import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let CheckCircleFilledIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
CheckCircleFilledIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<g fill={"currentColor"}>
            {<path d={"M9,1C4.589,1,1,4.589,1,9s3.589,8,8,8,8-3.589,8-8S13.411,1,9,1Zm3.843,5.708l-4.25,5.5c-.136,.176-.343,.283-.565,.291-.01,0-.019,0-.028,0-.212,0-.415-.09-.558-.248l-2.25-2.5c-.277-.308-.252-.782,.056-1.06,.309-.276,.781-.252,1.06,.056l1.648,1.832,3.701-4.789c.253-.328,.725-.388,1.052-.135,.328,.253,.388,.724,.135,1.052Z"} />}
          </g>}
      </svg>;
  }
};
export { CheckCircleFilledIconApi };
export const CheckCircleFilledIcon = CheckCircleFilledIconApi.f;
