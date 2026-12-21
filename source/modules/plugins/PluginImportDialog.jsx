import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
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
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as NextRouterPackage from "next/router";
const NextRouterImport = NextRouterPackage;
import { DialogApi as DialogApiImport } from "../Dialog.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { InstalledPluginsHookApi as InstalledPluginsHookApiImport } from "./InstalledPluginsHook.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { PluginImportAndValidationApi as PluginImportAndValidationApiImport } from "./PluginImportAndValidation.jsx";
let PluginImportDialogApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport;
ReactHotToastImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport,
  LoadingSpinnerApi = LoadingSpinnerApiImport,
  NextRouter = NextRouterImport,
  DialogApi = DialogApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  JsCookie = JsCookieImport;
LocalStateApiImport;
var InstalledPluginsHookApi = InstalledPluginsHookApiImport,
  ChatRuntimeContextApi = ChatRuntimeContextApiImport,
  PluginImportAndValidationApi = PluginImportAndValidationApiImport;
let p = {
  id: "2sahWU"
};
PluginImportDialogApi = {
  f: function ({
    open,
    setOpen,
    id: f,
    chatPlugins = [],
    onImport
  }) {
    let [b, j] = (0, React.useState)(false),
      [v, y] = (0, React.useState)(null),
      [w, k] = (0, React.useState)(null),
      _ = (0, NextRouter.useRouter)(),
      [N, S] = (0, InstalledPluginsHookApi.f)(null),
      {
        i18n
      } = (0, LinguiReact.z)(),
      O = (0, ChatRuntimeContextApi.s)(),
      I = (0, React.useMemo)(() => [...chatPlugins, ...(N || [])], [chatPlugins, N]);
    (0, React.useEffect)(() => {
      open ? f ? T(f) : (T(_?.query?.import_plugin), _.replace({
        pathname: "/"
      }, void 0, {
        shallow: true
      })) : y(null);
    }, [open, f]);
    let P = (0, React.useMemo)(() => !!v && !!I.find(e => e.id === v.data.id), [v, I]),
      T = async e => {
        if (e) {
          if (j(true), k(""), PluginImportAndValidationApi.GITHUB_PLUGIN_REGEX.test(e)) try {
            let t = await (0, PluginImportAndValidationApi.fetchPluginFromGithub)(e, {
              uuid: (0, UuidUtilitiesApi.f)()
            });
            y({
              data: t
            });
          } catch (error) {
            console.error(error), k(i18n._(p));
          } else {
            await new Promise(e => setTimeout(e, 2e3));
            try {
              let t = await fetch((0, ChatUtilitiesApi.getApiOrigin)(O.serverHostConfig?.orgURL) + "/api/shared_plugins/" + e, {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + JsCookie.f.get("org_token")
                }
              });
              if (t.status >= 400) {
                let e = await t.json();
                k(e.userMessage || i18n._(p)), j(false);
                return;
              }
              if (!t.ok) {
                k(i18n._(p)), j(false);
                return;
              }
              let s = await t.json();
              y(s);
            } catch (error) {
              k(i18n._(p)), console.error(error);
            }
          }
          j(false);
        }
      };
    return <DialogApi.f data-element-id={"plugins-import-dialog"} wide={true} showCloseButton={false} open={open} setOpen={setOpen}>
        {<div className={"p-4"}>
            {[b ? <h2 className={"text-lg text-center my-10 flex items-center justify-center gap-2"}>
                  {[<LoadingSpinner />, <span>{<LinguiReact.O id={"r53GSi"} />}</span>]}
                </h2> : null, w ? <h2 className={"text-lg text-red-500 text-center my-10"}>
                  {w}
                </h2> : null, v ? <div className={"text-lg text-center"}>
                  {[<div className={"my-4 text-lg text-center"}>
                      {<LinguiReact.O id={"zjeHGx"} values={{
              0: v?.data?.title
            }} components={{
              0: <b />
            }} />}
                    </div>, <div className={"mt-4 text-lg text-center"}>
                      {<a data-element-id={"plugins-import-source-link"} className={"text-blue-500 hover:underline"} href={PluginImportAndValidationApi.GITHUB_PLUGIN_REGEX.test(f) ? v.data?.githubURL : (0, ChatUtilitiesApi.getApiOrigin)(O.serverHostConfig?.orgURL) + `/plugins/${v?.id}`} target={"_blank"}>
                          {<LinguiReact.O id={"SZw9tS"} />}
                        </a>}
                    </div>, P && <span className={"block mt-2 text-orange-500 text-sm"}>
                        {<LinguiReact.O id={"q1Iujb"} values={{
              0: v.data.id
            }} components={{
              0: <b />,
              1: <br />,
              2: <br />,
              3: <br />
            }} />}
                      </span>, <div className={"mt-6 text-center flex items-center justify-center flex-wrap gap-2"}>
                      {[<button data-element-id={"plugins-import-confirm-button"} onClick={() => void (onImport ? onImport({
              ...v.data,
              internalPlugin: void 0
            }) : S((e = []) => [...e.filter(e => e.id !== v.data.id), {
              ...v.data,
              uuid: (0, UuidUtilitiesApi.f)(),
              syncedAt: null,
              createdAt: new Date(),
              internalPlugin: void 0
            }]), setOpen(false))} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} disabled={b}>
                          {P ? <LinguiReact.O id={"2iY5s_"} /> : <LinguiReact.O id={"T_YuOx"} />}
                        </button>, <button data-element-id={"plugins-import-cancel-button"} onClick={() => setOpen(false)} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"} disabled={b}>
                          {<LinguiReact.O id={"dEgA5A"} />}
                        </button>]}
                    </div>]}
                </div> : null]}
          </div>}
      </DialogApi.f>;
  }
};
export { PluginImportDialogApi };
