import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { OpenBookIcon } from "./icons/OpenBookIcon.jsx";
import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { DialogApi as DialogApiImport } from "./Dialog.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./account/HostedUserProvider.jsx";
import { SkillArchiveUtilitiesApi as SkillArchiveUtilitiesApiImport } from "./agents/SkillArchiveUtilities.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { OpenBookIconApi as OpenBookIconApiImport } from "./icons/OpenBookIcon.jsx";
import { ChatbotIconApi as ChatbotIconApiImport } from "./icons/ChatbotIcon.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./state/ApplicationConstants.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
let FilesApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiCore = LinguiCoreImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var DialogApi = DialogApiImport;
var HostedUserProviderApi = HostedUserProviderApiImport;
var SkillArchiveUtilitiesApi = SkillArchiveUtilitiesApiImport;
var JsCookie = JsCookieImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var OpenBookIconApi = OpenBookIconApiImport;
var ChatbotIconApi = ChatbotIconApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let j = {
  id: "fWsBTs"
};
FilesApi = {
  default: function ({
    goToAgentPage,
    onLoginCloudSync
  }) {
    let [p, b] = (0, React.useState)(true),
      [g, N] = (0, React.useState)(null),
      [v, w] = (0, React.useState)(null),
      {
        cloudTokenPayload
      } = (0, HostedUserProviderApi.y)(),
      [k, O] = (0, React.useState)(false),
      {
        allPlugins,
        installBuiltInPlugins
      } = (0, SkillArchiveUtilitiesApi.f)();
    allPlugins.find(e => e.id === ApplicationConstantsApi.U), (0, React.useEffect)(() => {
      cloudTokenPayload && C();
    }, [cloudTokenPayload]);
    let C = async () => {
      try {
        b(true), N("");
        let e = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/knowledge/portal", {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          }
        });
        if (e.status >= 400) {
          let s = await e.json();
          N(s.userMessage || LinguiCore.f._(j));
          return;
        }
        if (!e.ok) return void N(LinguiCore.f._(j));
        let s = await e.json();
        w(s.url);
      } catch (error) {
        N(LinguiCore.f._(j)), console.error(error);
      } finally {
        b(false);
      }
    };
    return <div className={"h-screen overflow-y-auto"}>
        {[<div className={"w-full h-full flex flex-col"}>
            {[<div className={"p-6 flex sm:flex-row flex-col items-start justify-between gap-2 w-full"}>
                {[<div>
                    {[<h2 className={"text-3xl font-bold flex items-center justify-start gap-2"}>
                        {<span>{[<LinguiReact.O id={"yWH3P0"} />, " "]}</span>}
                      </h2>, <div className={"text-gray-500 text-sm mt-2"}>
                        {<LinguiReact.O id={"qgyLhK"} />}
                      </div>]}
                  </div>, <ThemedButton data-element-id={"kb-files-guide-button"} onClick={() => O(true)} theme={"blue"} className={"whitespace-nowrap"}>
                    {<span>{<LinguiReact.O id={"8AULTO"} />}</span>}
                  </ThemedButton>]}
              </div>, cloudTokenPayload ? <ReactJsxRuntime.Fragment>
                  {v ? <iframe className={"flex-grow border-t border-gray-200"} src={v} /> : <div className={"w-full h-full flex items-center justify-center"}>
                      {[p ? <LoadingSpinner /> : null, g ? <div className={"text-red-500"}>{g}</div> : null]}
                    </div>}
                </ReactJsxRuntime.Fragment> : <div className={"flex items-center justify-center flex-grow flex-col"}>
                  {[<img src={"/assets/kb-connections-small.png"} className={"w-full max-w-[467px] aspect-[895/467]"} />, <div className={"max-w-xl mx-auto text-center text-sm"}>
                      {[<div className={"my-4 text-gray-500 space-y-2"}>
                          {<div>{<LinguiReact.O id={"XviHNU"} />}</div>}
                        </div>, <div className={"my-4 mb-2 text-sm font-medium"}>
                          {<LinguiReact.O id={"Oal4RA"} />}
                        </div>, <ThemedButton data-element-id={"kb-files-enable-cloud-button"} onClick={onLoginCloudSync}>
                          {["→", <span>{<LinguiReact.O id={"CYhTmg"} />}</span>]}
                        </ThemedButton>, <div className={"text-sm text-gray-500 my-4"}>
                          {<a data-element-id={"kb-files-docs-link"} href={"https://docs.typingmind.com/knowledge-base-(rag)"} className={"text-blue-500 hover:underline font-semibold"} target={"_blank"}>
                              {[" ", "→ ", <LinguiReact.O id={"BpKSYw"} />]}
                            </a>}
                        </div>]}
                    </div>]}
                </div>]}
          </div>, <DialogApi.f data-element-id={"kb-files-guide-dialog"} open={k} setOpen={O} showCloseButton={false} wide={true}>
            {<div className={"@container antialiased space-y-5 sm:space-y-7"}>
                {[<div className={"text-center font-semibold text-2xl"}>
                    {<LinguiReact.O id={"8AULTO"} />}
                  </div>, <div className={"text-base space-y-2"}>
                    {[<div className={"flex items-center gap-2"}>
                        {[<div className={"h-fit bg-blue-600 text-white p-1.5 rounded-full"}>
                            {<OpenBookIcon className={"w-4 h-4"} />}
                          </div>, <p className={"text-lg font-semibold"}>
                            {<LinguiReact.O id={"QTYFtz"} />}
                          </p>]}
                      </div>, <div className={"ms-9 space-y-2"}>
                        {[<p>{<LinguiReact.O id={"FPqUH0"} />}</p>, <div className={"border overflow-hidden border-slate-200 dark:border-slate-700 w-[250px] @[400px]:w-[320px] aspect-[756/226] mx-auto rounded-2xl"}>
                            {<img src={"/assets/enable-search-knowledge-base-guide.png"} className={"w-full"} alt={LinguiCore.f._({
                  id: "m3Q4rl"
                })} />}
                          </div>]}
                      </div>]}
                  </div>, <div className={"text-base space-y-2"}>
                    {[<div className={"flex items-center gap-2"}>
                        {[<div className={"h-fit bg-blue-600 text-white p-1.5 rounded-full"}>
                            {<ChatbotIcon className={"w-4 h-4"} />}
                          </div>, <p className={"text-lg font-semibold"}>
                            {<LinguiReact.O id={"QP1jA8"} />}
                          </p>]}
                      </div>, <div className={"ms-9 space-y-2"}>
                        {<ul className={"list-disc space-y-2 ms-4"}>
                            {[LinguiCore.f._({
                  id: "ThcfT_"
                }), LinguiCore.f._({
                  id: "cJCrbM"
                }), LinguiCore.f._({
                  id: "S3fff1"
                })].map(e => <li key={e}>{e}</li>)}
                          </ul>}
                      </div>]}
                  </div>, <div className={"border-t border-slate-200 dark:border-slate-700 pt-5 sm:pt-7 text-center flex flex-col items-center justify-center gap-2 sm:gap-4"}>
                    {[<ThemedButton data-element-id={"kb-files-guide-agents-button"} onClick={goToAgentPage}>
                        {<span>{<LinguiReact.O id={"ItbKtc"} />}</span>}
                      </ThemedButton>, <a data-element-id={"kb-files-guide-docs-link"} href={"https://docs.typingmind.com/knowledge-base-(rag)"} className={"text-blue-600 hover:underline dark:text-blue-500"} target={"_blank"}>
                        {[<LinguiReact.O id={"BpKSYw"} />, " →"]}
                      </a>]}
                  </div>]}
              </div>}
          </DialogApi.f>]}
      </div>;
  }
};
export { FilesApi };
