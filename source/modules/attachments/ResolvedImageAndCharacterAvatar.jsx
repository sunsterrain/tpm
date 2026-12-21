import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { UserFilledIconApi as UserFilledIconApiImport } from "../icons/UserFilledIcon.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { SyncBlobPresigningApi as SyncBlobPresigningApiImport } from "./SyncBlobPresigning.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHookApi as SidebarThemeHookApiImport } from "../state/SidebarThemeHook.jsx";
let ResolvedImageAndCharacterAvatarSection1;
let ResolvedImageAndCharacterAvatarApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  UserFilledIconApi = UserFilledIconApiImport,
  React = ReactImport,
  SyncBlobPresigningApi = SyncBlobPresigningApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
function SrcView({
  src,
  className,
  ...a
}) {
  let [s, c] = (0, React.useState)(src);
  return (0, React.useEffect)(() => {
    let t = false;
    return (e => {
      if (!e) return false;
      try {
        let uRL = new URL(e);
        if (uRL.origin === window.location.origin) return false;
        return uRL.pathname.startsWith("/api/sync-v2/blobs/");
      } catch (error) {
        return false;
      }
    })(src) ? ((async () => {
      try {
        let r = await (0, SyncBlobPresigningApi.f)([{
          url: src
        }]);
        if (t) return;
        c(r?.[0]?.url || src);
      } catch (error) {
        console.error("Failed to resolve image URL", error), t || c(src);
      }
    })(), () => {
      t = true;
    }) : void c((e => {
      if (!e) return e;
      try {
        let uRL = new URL(e);
        if (uRL.origin === window.location.origin) return e;
        if (uRL.pathname.startsWith("/api/hosted/blobs/") || uRL.pathname.startsWith("/api/hosted-users/blobs/")) return uRL.protocol = window.location.protocol, uRL.host = window.location.host, uRL.href;
        return e;
      } catch (error) {
        return e;
      }
    })(src));
  }, [src]), <img {...a} src={s} className={(0, ChatUtilitiesApi.joinClassNames)("error-fallback-gray", className)} />;
}
ResolvedImageAndCharacterAvatarSection1 = {
  f: SrcView
};
var ApplicationConstantsApi = ApplicationConstantsApiImport,
  SidebarThemeHookApi = SidebarThemeHookApiImport;
ResolvedImageAndCharacterAvatarApi = {
  f: function ({
    character,
    size
  }) {
    let o = character?.avatarURL,
      [c] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
      d = {
        small: "w-5 h-5 rounded-sm",
        "rounded-small": "w-5 h-5 rounded-full",
        "rounded-medium": "w-8 h-8 rounded-full",
        medium: "w-9 h-9 rounded-md ",
        default: "w-20 h-20 rounded-lg ",
        semibig: " w-28 h-28 rounded-lg ",
        big: "w-32 h-32 rounded-lg ",
        size10: "w-10 h-10 rounded-full",
        size16: "w-16 h-16 rounded-full",
        size3: "w-3 h-3 rounded-full",
        size7: "w-7 h-7 rounded-full",
        size4: "w-4 h-4 rounded-full"
      }[size || "default"];
    return o ? <SrcView data-element-id={"current-character-avatar"} src={o} className={(0, ChatUtilitiesApi.joinClassNames)("error-fallback-gray flex-shrink-0 object-cover", d)} /> : <div data-element-id={"current-character-avatar"} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === c ? "text-slate-500 bg-slate-200" : "text-slate-700 bg-slate-300 dark:text-slate-500 dark:bg-slate-200", "flex-shrink-0 flex items-center justify-center", d)}>
        {<UserFilledIcon className={(0, ChatUtilitiesApi.joinClassNames)({
        small: "w-3 h-3",
        "rounded-small": "w-3 h-3",
        "rounded-medium": "w-4 h-4",
        medium: "w-5 h-5",
        default: "w-8 h-8",
        big: "w-8 h-8",
        size10: "w-5 h-5",
        size16: "w-8 h-8",
        size7: "w-4 h-4",
        size4: "w-2 h-2"
      }[size || "default"])} />}
      </div>;
  }
};
export { ResolvedImageAndCharacterAvatarApi, ResolvedImageAndCharacterAvatarSection1 };
