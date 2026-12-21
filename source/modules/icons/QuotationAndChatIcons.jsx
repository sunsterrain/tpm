import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let QuotationAndChatIconsApi;
let QuotationAndChatIconsSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, QuotationAndChatIconsApi = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...i
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
            {<g fill={fill}>
                {[<path d={"M14.25,2.25H3.75c-1.105,0-2,.896-2,2v7c0,1.104,.895,2,2,2h2v3l3.75-3h4.75c1.105,0,2-.896,2-2V4.25c0-1.104-.895-2-2-2Z"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M5.75,8.25h2v1.5h-2v-1.5c0-1.793,.598-2.582,1.674-3"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M10.25,8.25h2v1.5h-2v-1.5c0-1.793,.598-2.582,1.674-3"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
              </g>}
          </svg>;
  }
}, QuotationAndChatIconsSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...l
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
          {<g fill={"currentColor"}>
              {[<path d={"M16.25 8.5928V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.00031 14.4501"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M16.9873 12.5381L15.0928 11.9072L14.4615 10.0127C14.3594 9.707 14.0728 9.5 13.7501 9.5C13.4274 9.5 13.1407 9.707 13.0387 10.0127L12.4074 11.9072L10.5129 12.5381C10.2067 12.6406 10.0002 12.9268 10.0002 13.25C10.0002 13.5732 10.2067 13.8594 10.5129 13.9619L12.4074 14.5928L13.0387 16.4873C13.1408 16.793 13.4274 17 13.7501 17C14.0728 17 14.3595 16.793 14.4615 16.4873L15.0928 14.5928L16.9873 13.9619C17.2935 13.8594 17.5 13.5732 17.5 13.25C17.5 12.9268 17.2935 12.6406 16.9873 12.5381Z"} fill={"currentColor"} stroke={"none"} />]}
            </g>}
        </svg>;
  }
};
export { QuotationAndChatIconsSection1, QuotationAndChatIconsApi };
export const QuotationAndChatIcons = QuotationAndChatIconsApi.f;
