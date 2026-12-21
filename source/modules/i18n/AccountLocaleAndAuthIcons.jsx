import JsCookieJsCookie from "js-cookie";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
import { setSharedLocaleCookie } from "../LocaleCookie.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { LocalizationApi as LocalizationApiImport } from "../Localization.jsx";
import "react/jsx-runtime";
import "react";
var LocalizationApi = LocalizationApiImport;
let set = new Set(SupportedLocaleCatalog.map(({ locale }) => locale));
function setLocaleCookie(sharedLocaleCookie) {
  JsCookieJsCookie.set("locale", sharedLocaleCookie, {
    expires: 365,
  });
  setSharedLocaleCookie(sharedLocaleCookie);
}
async function saveAccountLocale(value) {
  let value2 = JsCookieJsCookie.get("org_token"),
    value3 = JsCookieJsCookie.get("typingmindcloud_token");
  if (!value2 && !value3) return;
  let options = {
    "Content-Type": "application/json",
  };
  value2 || (options.Authorization = "Bearer " + value3);
  let text = value2 ? "" : resolveApiOrigin();
  try {
    await fetch(text + "/api/account/locale", {
      method: "POST",
      headers: options,
      body: JSON.stringify({
        locale: value,
      }),
      keepalive: true,
    });
  } catch (error) {
    console.error("Failed to save the account language", error);
  }
}
async function changeLocale(text) {
  if ("string" == typeof text && set.has(text)) {
    setLocaleCookie(text);
    await (0, LocalizationApi.f)(text);
  }
}
function AccountLocaleAndAuthIcons({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill={fill}>
        <path
          d="M1.75 5.75L8.517 9.483C8.818 9.649 9.182 9.649 9.483 9.483L16.25 5.75"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M14.75 11.25L17.25 13.75L14.75 16.25"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M16.25 8.665V5.25C16.25 4.146 15.355 3.25 14.25 3.25H3.75C2.645 3.25 1.75 4.146 1.75 5.25V12.75C1.75 13.854 2.645 14.75 3.75 14.75H9.42719"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M17.25 13.75H12.25"
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function KeyVerticalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle
          cx={9}
          cy="4.5"
          r={1}
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path d="M12.75,5c0-2.071-1.679-3.75-3.75-3.75s-3.75,1.679-3.75,3.75c0,1.435,.816,2.667,2,3.298v6.202l1.75,2.25,1.75-2.25v-1.75l-1.25-1.25,1.25-1.25v-1.952c1.184-.63,2-1.863,2-3.298Z" />
      </g>
    </svg>
  );
}
export { setLocaleCookie, saveAccountLocale as _, changeLocale };
export { AccountLocaleAndAuthIcons };
export { KeyVerticalIcon };
