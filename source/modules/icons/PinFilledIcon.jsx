import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let PinFilledIconApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
PinFilledIconApi = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<path d={"M13 7.709C13.351 8.109 13.663 8.541 13.929 8.997C14.492 9.962 14.85 11.024 14.994 12.155C15.021 12.369 14.955 12.583 14.813 12.745C14.67 12.906 14.465 12.999 14.25 12.999H9.75V16.25C9.75 16.664 9.414 17 9 17C8.586 17 8.25 16.664 8.25 16.25V12.999H3.74999C3.53499 12.999 3.32999 12.907 3.18699 12.745C3.04499 12.584 2.97899 12.369 3.00599 12.155C3.14999 11.024 3.50799 9.962 4.07099 8.997C4.33699 8.541 4.64799 8.109 4.99999 7.709V3.75C4.99999 2.233 6.23299 1 7.74999 1H10.25C11.767 1 13 2.233 13 3.75V7.709Z"} fill={"currentColor"} />}
      </svg>;
  }
};
export { PinFilledIconApi };
export const PinFilledIcon = PinFilledIconApi.f;
