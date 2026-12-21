import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { SupportedLocaleCatalogApi as SupportedLocaleCatalogApiImport } from "../data/SupportedLocaleCatalog.jsx";
import { LocaleCookieApi as LocaleCookieApiImport } from "../LocaleCookie.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { LocalizationApi as LocalizationApiImport } from "../Localization.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
let AccountLocaleAndAuthIconsApi;
let AccountLocaleAndAuthIconsSection2;
let AccountLocaleAndAuthIconsSection1;
var JsCookie = JsCookieImport,
  SupportedLocaleCatalogApi = SupportedLocaleCatalogApiImport,
  LocaleCookieApi = LocaleCookieApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  LocalizationApi = LocalizationApiImport;
let a = new Set(SupportedLocaleCatalogApi.default.map(({
  locale
}) => locale));
function l(e) {
  JsCookie.f.set("locale", e, {
    expires: 365
  }), (0, LocaleCookieApi.t)(e);
}
async function d(e) {
  let s = JsCookie.f.get("org_token"),
    n = JsCookie.f.get("typingmindcloud_token");
  if (!s && !n) return;
  let i = {
    "Content-Type": "application/json"
  };
  s || (i.Authorization = "Bearer " + n);
  let a = s ? "" : (0, ChatUtilitiesApi.resolveApiOrigin)();
  try {
    await fetch(a + "/api/account/locale", {
      method: "POST",
      headers: i,
      body: JSON.stringify({
        locale: e
      }),
      keepalive: true
    });
  } catch (error) {
    console.error("Failed to save the account language", error);
  }
}
async function o(e) {
  "string" == typeof e && a.has(e) && (l(e), await (0, LocalizationApi.f)(e));
}
AccountLocaleAndAuthIconsApi = {
  n: o,
  _: d,
  e: l
};
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, AccountLocaleAndAuthIconsSection2 = {
  f: function ({
    fill = "currentColor",
    secondaryfill,
    width = "1em",
    height = "1em",
    ...r
  }) {
    return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
            {<g fill={fill}>
                {[<path d={"M1.75 5.75L8.517 9.483C8.818 9.649 9.182 9.649 9.483 9.483L16.25 5.75"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M14.75 11.25L17.25 13.75L14.75 16.25"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M16.25 8.665V5.25C16.25 4.146 15.355 3.25 14.25 3.25H3.75C2.645 3.25 1.75 4.146 1.75 5.25V12.75C1.75 13.854 2.645 14.75 3.75 14.75H9.42719"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M17.25 13.75H12.25"} fill={"none"} stroke={secondaryfill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
              </g>}
          </svg>;
  }
}, AccountLocaleAndAuthIconsSection1 = {
  f: function ({
    className = "",
    width = "18px",
    height = "18px",
    ...n
  }) {
    return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...n}>
          {<g fill={"none"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} stroke={"currentColor"}>
              {[<circle cx={9} cy={"4.5"} r={1} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />, <path d={"M12.75,5c0-2.071-1.679-3.75-3.75-3.75s-3.75,1.679-3.75,3.75c0,1.435,.816,2.667,2,3.298v6.202l1.75,2.25,1.75-2.25v-1.75l-1.25-1.25,1.25-1.25v-1.952c1.184-.63,2-1.863,2-3.298Z"} />]}
            </g>}
        </svg>;
  }
};
export { AccountLocaleAndAuthIconsSection1, AccountLocaleAndAuthIconsSection2, AccountLocaleAndAuthIconsApi };
