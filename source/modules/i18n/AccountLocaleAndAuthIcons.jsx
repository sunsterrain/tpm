import Cookies from "js-cookie";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
import { setSharedLocaleCookie } from "../LocaleCookie.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { loadLocale } from "../Localization.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
const set = new Set(SupportedLocaleCatalog.map(({ locale }) => locale));
function setLocaleCookie(sharedLocaleCookie) {
  Cookies.set("locale", sharedLocaleCookie, {
    expires: 365,
  });
  setSharedLocaleCookie(sharedLocaleCookie);
}
async function saveAccountLocale(localeCookie) {
  const orgToken = Cookies.get("org_token");
  const cloudToken = Cookies.get("typingmindcloud_token");
  if (!orgToken && !cloudToken) return;
  const headers = {
    "Content-Type": "application/json",
  };
  if (!orgToken) {
    headers.Authorization = "Bearer " + cloudToken;
  }
  const text = orgToken ? "" : resolveApiOrigin();
  try {
    await fetch(text + "/api/account/locale", {
      method: "POST",
      headers,
      body: JSON.stringify({
        locale: localeCookie,
      }),
      keepalive: true,
    });
  } catch (error) {
    console.error("Failed to save the account language", error);
  }
}
async function changeLocale(locale) {
  if (typeof locale == "string" && set.has(locale)) {
    setLocaleCookie(locale);
    await loadLocale(locale);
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
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath
          d="M1.75 5.75L8.517 9.483C8.818 9.649 9.182 9.649 9.483 9.483L16.25 5.75"
          stroke={fill}
        />
        <StrokePath
          d="M14.75 11.25L17.25 13.75L14.75 16.25"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M16.25 8.665V5.25C16.25 4.146 15.355 3.25 14.25 3.25H3.75C2.645 3.25 1.75 4.146 1.75 5.25V12.75C1.75 13.854 2.645 14.75 3.75 14.75H9.42719"
          stroke={fill}
        />
        <StrokePath d="M17.25 13.75H12.25" stroke={secondaryfill} />
      </g>
    </SvgIcon>
  );
}
function KeyVerticalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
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
    </SvgIcon>
  );
}
export { setLocaleCookie, saveAccountLocale as _, changeLocale };
export { AccountLocaleAndAuthIcons };
export { KeyVerticalIcon };
