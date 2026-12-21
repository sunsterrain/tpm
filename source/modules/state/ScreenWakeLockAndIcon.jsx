import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let ScreenWakeLockAndIconApi;
let ScreenWakeLockAndIconSection1;
var React = ReactImport;
ScreenWakeLockAndIconApi = {
  f: function (e) {
    (0, React.useEffect)(() => {
      if (!e || !navigator.wakeLock) return;
      let t = true,
        n = false,
        s = null,
        a = async () => {
          if (t && !n && !s && "visible" === document.visibilityState) {
            n = true;
            try {
              let e = await navigator.wakeLock.request("screen");
              if (!t) return void (await e.release());
              s = e, e.addEventListener("release", () => {
                s === e && (s = null);
              });
            } catch {} finally {
              n = false;
            }
          }
        },
        i = () => {
          "visible" === document.visibilityState && a();
        };
      return a(), document.addEventListener("visibilitychange", i), () => {
        t = false, document.removeEventListener("visibilitychange", i), s?.release().catch(() => {}), s = null;
      };
    }, [e]);
  }
};
var ReactJsxRuntime = ReactJsxRuntimeImport;
ScreenWakeLockAndIconSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...a
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...a}>
        {<g fill={"currentColor"}>
            {[<path d={"M6.096,7.032c.488,.791,1.111,1.636,1.904,2.468,1.074,1.125,2.194,1.948,3.204,2.546"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M10.376,7.374c3.158,2.77-.077,6.653-2.123,8.288-.51,.408-1.186,.554-1.814,.375-2.745-.781-4.391-3.076-4.689-6.037,1.375-.188,2.192-.997,3.447-2.268,1.56-1.581,3.803-1.566,5.179-.358Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"16.25"} x2={"10.376"} y1={"1.5"} y2={"7.374"} />]}
          </g>}
      </svg>;
  }
};
export { ScreenWakeLockAndIconSection1, ScreenWakeLockAndIconApi };
