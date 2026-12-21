import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./PresignedResourceFetch.jsx";
import { SyncBlobPresigningApi as SyncBlobPresigningApiImport } from "./SyncBlobPresigning.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
let AttachmentBlobUrlHookSection1;
let AttachmentBlobUrlHookApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport,
  ApplicationConstantsApi = ApplicationConstantsApiImport,
  PresignedResourceFetchApi = PresignedResourceFetchApiImport,
  SyncBlobPresigningApi = SyncBlobPresigningApiImport,
  ChatStorageSection8 = ChatStorageSection8Import;
function o(e) {
  let [t, r] = (0, React.useState)(null),
    [o, c] = (0, React.useState)(false),
    [d, u] = (0, React.useState)(false);
  (0, React.useEffect)(() => {
    let t,
      a = false;
    return (async () => {
      let n = await (0, PresignedResourceFetchApi.U)(e?.sync?.url);
      if (a) return;
      let s = n || (await h());
      !a && s && (r(t = URL.createObjectURL(s)), u(true));
    })(), () => {
      a = true, t && URL.revokeObjectURL(t);
    };
  }, []);
  let h = async () => {
      if (!e) return void u(true);
      if (ApplicationConstantsApi.p.includes(e.type) || console.warn(`Warning: useBlobURL received attachment with unsupported type "${e.type}". Check and update your code.`), e.sync?.url) try {
        if (e.sync.url.includes("presign_token=") || new URL(e.sync.url).origin === window.location.origin) {
          r(e.sync.url), u(true);
          return;
        }
        let t = await (0, SyncBlobPresigningApi.f)([e.sync]);
        if (t?.[0]?.url) r(t[0].url), u(true);else {
          c("Failed to get access URL for this attachment."), u(true);
          return;
        }
      } catch (error) {
        console.error("Error loading synced blob:", error), c("Failed to load synced attachment."), u(true);
      } else if (e.metadata?.localBlobID) await x(e.metadata.localBlobID);else if (e.metadata?.memoryBlobURL) r(e.metadata.memoryBlobURL), u(true);else {
        if ("tm_text_file" === e.type && "string" == typeof e.text) return new Blob([e.text], {
          type: e.metadata?.type || "text/plain"
        });
        e.metadata?.base64 || "string" == typeof e.text || c("No valid blob source found for this attachment."), u(true);
      }
    },
    x = async e => {
      if (e) try {
        let t = await (0, ChatStorageSection8.E)(e);
        t ? r(t) : c(`Blob with ID ${e} not found.`);
      } catch (error) {
        console.error(`Error loading blob ${e}:`, error), c(`Error loading blob ${e}: ${error?.message}`);
      }
      u(true);
    };
  return {
    blobURL: t,
    error: o,
    loading: !d
  };
}
AttachmentBlobUrlHookSection1 = {
  f: o
};
var WarningTriangleIconApi = WarningTriangleIconApiImport;
AttachmentBlobUrlHookApi = {
  f: function ({
    attachment,
    children,
    passErrorToChildren,
    renderWhileLoading = false
  }) {
    let {
      blobURL,
      error,
      loading
    } = o(attachment);
    return loading ? renderWhileLoading ? children({
      blobURL: null,
      error: false,
      loading: true
    }) : null : error && !passErrorToChildren ? <div>
        {<div className={"w-fit relative group/attachment dark:border-slate-700 dark:bg-slate-950/90 gap-2 h-full p-2 border border-slate-200 border-1 bg-white flex items-center justify-center rounded-[8px]"}>
            {[<div className={"dark:text-slate-400 dark:bg-white/10 text-slate-600 h-[44px] aspect-square bg-slate-100 rounded flex items-center justify-center flex-shrink-0"}>
                {<WarningTriangleIcon className={"w-5 h-5 text-red-500"} />}
              </div>, <div className={"flex flex-col"}>
                {<div className={"flex items-start flex-col max-w-[300px]"}>
                    {[<div className={"dark:text-white text-slate-900 text-sm font-medium leading-5 truncate"}>
                        {attachment.metadata?.name ? <span>{attachment.metadata?.name}</span> : <span>{<LinguiReact.O id={"KtqjcQ"} />}</span>}
                      </div>, <div className={"dark:text-white text-slate-900 text-xs leading-tight"}>
                        {<LinguiReact.O id={"_p3htb"} />}
                      </div>]}
                  </div>}
              </div>]}
          </div>}
      </div> : children({
      blobURL,
      error
    });
  }
};
export { AttachmentBlobUrlHookApi, AttachmentBlobUrlHookSection1 };
