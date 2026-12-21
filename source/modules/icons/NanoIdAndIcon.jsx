import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let NanoIdAndIconApi;
let NanoIdAndIconSection1;
NanoIdAndIconApi = {
  f: (e = 21) => {
    let t = "",
      r = crypto.getRandomValues(new Uint8Array(e |= 0));
    for (; e--;) t += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[63 & r[e]];
    return t;
  }
};
var ReactJsxRuntime = ReactJsxRuntimeImport;
NanoIdAndIconSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...a
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
        {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
            {[<path d={"M2.25,8.75v-3c0-1.105,.895-2,2-2H13.75c1.105,0,2,.895,2,2v5.5c0,1.105-.895,2-2,2H3.758"} />, <polyline points={"6.75 10.25 3.758 13.242 6.75 16.235"} />]}
          </g>}
      </svg>;
  }
};
export { NanoIdAndIconSection1, NanoIdAndIconApi };
export const NanoIdAndIcon = NanoIdAndIconApi.f;
