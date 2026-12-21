import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { ProviderSettingsHookApi as ProviderSettingsHookApiImport } from "./providers/ProviderSettingsHook.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "./ui/LabeledCheckbox.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "./ui/StyledTextInput.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "./ui/AccountFormStyles.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { ModelResponseApi as ModelResponseApiImport } from "./ModelResponse.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ModelAndProviderIconsApi as ModelAndProviderIconsApiImport } from "./providers/ModelAndProviderIcons.jsx";
import { CheckIconApi as CheckIconApiImport } from "./icons/CheckIcon.jsx";
import { ChevronDownIconApi as ChevronDownIconApiImport } from "./icons/ChevronDownIcon.jsx";
import { ChevronRightIconApi as ChevronRightIconApiImport } from "./icons/ChevronRightIcon.jsx";
import { EditPencilIconApi as EditPencilIconApiImport } from "./icons/EditPencilIcon.jsx";
import { ExternalLinkIconApi as ExternalLinkIconApiImport } from "./icons/ExternalLinkIcon.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"]
};
import { MoreVerticalIconApi as MoreVerticalIconApiImport } from "./icons/MoreVerticalIcon.jsx";
import { TrashIconApi as TrashIconApiImport } from "./icons/TrashIcon.jsx";
import { ConfigurableToggleSwitchApi as ConfigurableToggleSwitchApiImport } from "./ui/ConfigurableToggleSwitch.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "./i18n/ApiErrorTranslations.jsx";
let ProviderSettingsSection6;
let ProviderSettingsSection5;
let ProviderSettingsSection4;
let ProviderSettingsSection3;
let ProviderSettingsSection2;
let ProviderSettingsSection1;
let ProviderSettingsApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var ProviderSettingsHookApi = ProviderSettingsHookApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var LabeledCheckboxApi = LabeledCheckboxApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...i
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...i}>
      {<g fill={"currentColor"}>
          {[<path d={"M5.75,8.25v-3.25c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v3.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"9"} x2={"9"} y1={"11.75"} y2={"12.75"} />, <rect height={"8"} width={"11.5"} fill={"none"} rx={"2"} ry={"2"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"3.25"} y={"8.25"} />]}
        </g>}
    </svg>;
}
ProviderSettingsSection6 = {
  f: WidthHeightView
};
var StyledTextInputApi = StyledTextInputApiImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
var LocalStateApi = LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useProviderSettings = (0, LocalStateApi.f)("useProviderSettings");
let useUserProfiles = (0, LocalStateApi.f)("useUserProfiles");
import { ApiKeysEncryptCheckboxView } from "./ProviderSettingsParts/ApiKeysEncryptCheckboxView.jsx";
ProviderSettingsSection5 = {
  f: ApiKeysEncryptCheckboxView
};
var ModelResponseApi = ModelResponseApiImport;
var ProviderCatalogApi = ProviderCatalogApiImport;
var ReactHotToast = ReactHotToastImport;
var ModelAndProviderIconsApi = ModelAndProviderIconsApiImport;
var CheckIconApi = CheckIconApiImport;
var ChevronDownIconApi = ChevronDownIconApiImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var EditPencilIconApi = EditPencilIconApiImport;
var ExternalLinkIconApi = ExternalLinkIconApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var HeadlessuiReact = HeadlessuiReactImport;
let FillSecondaryfillView = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...l
}) {
  return secondaryfill = secondaryfill || fill, <svg height={height} width={width} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
        {<g fill={fill}>
            {<path d={"M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197,.26-.328,.469-.328h4.17c.352,0,.593,.353,.466,.681l-1.485,3.819h3.75c.412,0,.647,.47,.4,.8l-6.9,9.2Z"} fill={"none"} stroke={fill} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />}
          </g>}
      </svg>;
};
ProviderSettingsSection4 = {
  f: FillSecondaryfillView
};
var MoreVerticalIconApi = MoreVerticalIconApiImport;
var TrashIconApi = TrashIconApiImport;
let M = "flex h-9 w-9 items-center justify-center rounded-lg text-slate-900 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 dark:text-white dark:hover:bg-white/10 dark:active:bg-white/15";
import { ProviderSettingsActionsMenuView } from "./ProviderSettingsParts/ProviderSettingsActionsMenuView.jsx";
let R = /^API key used for (.+) requests\.$/;
let T = /^API endpoint used for (.+) requests\.$/;
let I = /^Route (.+) requests through TypingMind\. Turn this off if your custom endpoint already handles requests\.$/;
let P = new Map([["API Key", {
  id: "yRnk5W"
}], ["Org ID", {
  id: "-WAhpv"
}], ["Optional OpenAI organization ID used to scope requests to your org.", {
  id: "xlrGHY"
}], ["Chat Completions Endpoint", {
  id: "6ooUjO"
}], ["API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, the endpoint must be 100% compatible with OpenAI's Chat Completion endpoint; otherwise, the app functionalities may not work properly.", {
  id: "nquHd3"
}], ["Responses API Endpoint", {
  id: "3_2Ug_"
}], ["Whisper Endpoint", {
  id: "8uuCpi"
}], ["Endpoint", {
  id: "FCKppt"
}], ["OpenAI Chat Completions Endpoint", {
  id: "RazEn3"
}], ["Route requests via TypingMind Cloud", {
  id: "7aE5UL"
}], ["Anthropic Messages API Endpoint", {
  id: "CbuJhI"
}], ["API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a custom endpoint, make sure it is a proxy server that already handles CORS requests.", {
  id: "Lei8TB"
}]]);
import { handleI18nText } from "./ProviderSettingsParts/handleI18nText.jsx";
import { ProviderSettingsSecretEditButtonView } from "./ProviderSettingsParts/ProviderSettingsSecretEditButtonView.jsx";
ProviderSettingsSection3 = {
  f: handleI18nText
};
var ConfigurableToggleSwitchApi = ConfigurableToggleSwitchApiImport;
import { ProviderSettingsFieldToggleView } from "./ProviderSettingsParts/ProviderSettingsFieldToggleView.jsx";
import { ProviderSettingsCardEditButtonView } from "./ProviderSettingsParts/ProviderSettingsCardEditButtonView.jsx";
ProviderSettingsSection2 = {
  f: ProviderSettingsCardEditButtonView
};
var ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
let U = {
  id: "m-zVUp"
};
import { ProvidersProviderSettingsView } from "./ProviderSettingsParts/ProvidersProviderSettingsView.jsx";
ProviderSettingsSection1 = {
  f: ProvidersProviderSettingsView
};
let useProviderSettings2 = (0, LocalStateApi.f)("useProviderSettings");
let Y = {
  id: "MLMCnb"
};
ProviderSettingsApi = {
  f: function ({
    isAPIKeyOptional,
    onCompleted
  }) {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      [providerSettings2, setProviderSettings2] = useProviderSettings2({}),
      {
        providers,
        getProviderSettingsByID,
        getProviderInfoByID,
        getProviderWithSettingsByID
      } = (0, ProviderSettingsHookApi.f)(),
      {
        createGenerator
      } = (0, ModelResponseApi.f)(),
      p = (0, React.useMemo)(() => providers.filter(e => e.settingDefinitions?.some(e => e.required)), [providers]),
      v = (0, React.useMemo)(() => p.some(e => {
        let t = getProviderSettingsByID(e.id);
        return !!t && e.settingDefinitions?.some?.(e => "apiKey" === e.name && !!t?.[e.name]);
      }), [p, getProviderSettingsByID]),
      y = async ({
        providerID,
        settings = {}
      }) => {
        try {
          let n = getProviderInfoByID(providerID),
            r = (0, ProviderCatalogApi.e)({
              providerInfo: n,
              settingValues: (0, ProviderCatalogApi.N)({
                settingDefinitions: n.settingDefinitions,
                settingsValues: {
                  ...(getProviderSettingsByID(providerID) || {}),
                  ...settings
                }
              })
            }),
            i = createGenerator({
              getProviderWithSettingsByID: t => t === providerID ? r : getProviderWithSettingsByID(t)
            });
          await (0, ProviderCatalogApi.h)({
            providerInfoWithSettings: r,
            testModel: ({
              modelID
            }) => i.getFirstResponseMessage({
              model: modelID,
              historyMessages: [{
                role: "user",
                content: "Hello"
              }]
            })
          });
        } catch (error) {
          throw Error((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error?.message
          }) || i18n._(Y));
        }
      },
      b = async ({
        providerID,
        settings,
        shouldTest
      }) => {
        shouldTest && (await y({
          providerID,
          settings
        })), setProviderSettings2(n => ({
          ...n,
          [providerID]: {
            ...n[providerID],
            ...settings
          }
        }));
      };
    return <div>
        {[<div className={"mb-4"}>
            {[isAPIKeyOptional ? <div className={"text-xs my-4 bg-green-500 text-white p-2 rounded-md shadow"}>
                  {<LinguiReact.O id={"Gnota0"} components={{
            0: <b />
          }} />}
                </div> : null, <div className={"text-sm my-4"}>{<LinguiReact.O id={"YjZITy"} />}</div>]}
          </div>, <ProvidersProviderSettingsView providers={p} providerSettings={providerSettings2} onPatchSettings={b} onTestSettings={y} onCompleted={onCompleted} />, <div className={"my-4"}>{<ApiKeysEncryptCheckboxView />}</div>, v ? null : <ReactJsxRuntime.Fragment>
              {[<div className={"my-2 text-center space-x-2 flex items-center justify-center"} />, <div className={"my-4 text-center font-semibold"}>
                  {<details>
                      {[<summary className={"my-4 cursor-pointer hover:underline"}>
                          {<LinguiReact.O id={"1xrXA1"} />}
                        </summary>, <ul className={"list-disc ps-4 text-start space-y-4"}>
                          {[<li>
                              {<LinguiReact.O id={"OpIDIK"} components={{
                  0: <a data-element-id={"api-keys-openai-billing-link"} className={"text-blue-500 hover:underline"} target={"_blank"} rel={"noopener noreferrer"} href={"https://platform.openai.com/account/billing/overview"} />
                }} />}
                            </li>, <li>{<LinguiReact.O id={"tOO5PC"} />}</li>]}
                        </ul>]}
                    </details>}
                </div>, <div className={" text-center"}>
                  {<a data-element-id={"api-keys-openrouter-guide-link"} className={"text-blue-500 hover:underline font-semibold"} target={"_blank"} rel={"noreferrer"} href={"https://docs.typingmind.com/other-resources/how-tos/how-to-use-open-router-models-on-typing-mind"}>
                      {["→ ", <LinguiReact.O id={"OoaSi5"} />]}
                    </a>}
                </div>]}
            </ReactJsxRuntime.Fragment>]}
      </div>;
  }
};
export { ProviderSettingsApi, ProviderSettingsSection1, ProviderSettingsSection2, ProviderSettingsSection3, ProviderSettingsSection4, ProviderSettingsSection5, ProviderSettingsSection6 };
export { useProviderSettings, useUserProfiles, ProviderSettingsHookApi, ChatUtilitiesApi, LinguiCore, WidthHeightView, LinguiReact, AccountFormStylesApi, LabeledCheckboxApi, StyledTextInputApi, ThemedButtonApi, HeadlessuiReact, M, MoreVerticalIconApi, FillSecondaryfillView, TrashIconApi, P, R, T, I, ProviderCatalogApi, EditPencilIconApi, ConfigurableToggleSwitchApi, LoadingSpinnerApi, ModelAndProviderIconsApi, ExternalLinkIconApi, ChevronDownIconApi, ChevronRightIconApi, CheckIconApi, ReactHotToast, ApiErrorTranslationsApi, U };
