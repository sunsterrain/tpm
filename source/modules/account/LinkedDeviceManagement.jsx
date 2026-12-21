import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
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
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
import { RuntimeEnvironmentApi as RuntimeEnvironmentApiImport } from "../state/RuntimeEnvironment.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
import { CheckIconApi as CheckIconApiImport } from "../icons/CheckIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
let LinkedDeviceManagementApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var React = ReactImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
var LocalStateApi = LocalStateApiImport;
var StorageApi = StorageApiImport;
var RuntimeEnvironmentApi = RuntimeEnvironmentApiImport;
let useLicenseKey = (0, LocalStateApi.f)("useLicenseKey");
let u = {
  id: "fWsBTs"
};
import { UnlinkDeviceButtonView } from "./LinkedDeviceManagementParts/UnlinkDeviceButtonView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var MountEffectHookApi = MountEffectHookApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var StyledTextInputApi = StyledTextInputApiImport;
var CheckIconApi = CheckIconApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
let useLicenseKey2 = (0, LocalStateApi.f)("useLicenseKey");
let y = {
  id: "fWsBTs"
};
let w = ["standard", "extended"];
LinkedDeviceManagementApi = {
  f: function ({
    licenseError,
    verifyLicenseKey,
    licensePayload,
    onLicenseKeyActivated,
    onActivated,
    onBuyOrUpgrade
  }) {
    let [licenseKey2, setLicenseKey2] = useLicenseKey2(""),
      [S, _] = (0, React.useState)(""),
      [L, A] = (0, React.useState)(false),
      [E, R] = (0, React.useState)(""),
      [T, I] = (0, React.useState)(true),
      {
        i18n
      } = (0, LinguiReact.z)(),
      B = (0, ChatRuntimeContextApi.s)(),
      H = !B.serverHostConfig?.requireLicenseKey && w.includes(licensePayload?.payload?.plan),
      M = B.serverHostConfig?.licenseServerConfig?.manageLink,
      D = M || `${(0, RuntimeEnvironmentApi.T)()}/license-manager`,
      U = B.serverHostConfig?.licenseServerConfig?.recoverLink || `${(0, RuntimeEnvironmentApi.T)()}/license-manager`,
      z = !!B.serverHostConfig?.licenseServerConfig,
      W = !!M && D !== U,
      G = (0, React.useRef)();
    (0, MountEffectHook)(() => {
      licenseKey2 || (0, StorageApi.T)().del("INSTANCE_ID");
    }), (0, MountEffectHook)(() => {
      licenseKey2 ? I(true) : I(false);
    }), (0, MountEffectHook)(() => {
      R(""), licenseKey2 ? I(true) : I(false), _(""), setTimeout(() => {
        G.current?.focus();
      }, 700);
    }), (0, React.useEffect)(() => {
      _(licenseKey2);
    }, [licenseKey2]);
    let q = async () => {
      if ("" === S) {
        setLicenseKey2(""), onActivated?.();
        return;
      }
      try {
        A(true), R("");
        let e = e => (e || "").trim().toUpperCase(),
          l = e(S) !== e(licenseKey2),
          i = await (0, ChatUtilitiesApi.ZY)({
            key: S,
            asNewDevice: l
          });
        if (i.status >= 500) {
          await i.text(), R(LinguiCore.f._({
            id: "0O2epA"
          })), A(false);
          return;
        }
        if (i.status >= 400) {
          let e = await i.json();
          if (e.deviceUnlinked) {
            e.userMessage ? R((0, ApiErrorTranslationsApi.f)({
              i18n,
              message: e.userMessage
            })) : R(LinguiCore.f._({
              id: "XvQUAU"
            })), l || (await verifyLicenseKey(licenseKey2)), A(false);
            return;
          }
          if (e.limitReached) {
            R(<div className={"text-start flex flex-col gap-2"}>
                {[<div>{<LinguiReact.O id={"cTdBYz"} />}</div>, <div>
                    {[<div>
                        {<LinguiReact.O id={"XNLbke"} values={{
                    0: e.activationLimit
                  }} />}
                      </div>, <div>
                        {<LinguiReact.O id={"gj6qzs"} values={{
                    0: e.activationUsage
                  }} />}
                      </div>]}
                  </div>, <div>
                    {<a data-element-id={"settings-license-unlink-devices-link"} href={`${(0, RuntimeEnvironmentApi.T)()}/license-manager`} target={"_blank"} className={"font-semibold underline"}>
                        {<LinguiReact.O id={"r0TY50"} />}
                      </a>}
                  </div>, <div>{[<LinguiReact.O id={"yrJwaG"} />, " "]}</div>, <div>
                    {<a data-element-id={"settings-license-faq-link"} className={"underline"} href={"https://www.typingmind.com/faqs"}>
                        {<LinguiReact.O id={"vXqHoZ"} />}
                      </a>}
                  </div>]}
              </div>), A(false);
            return;
          }
          R((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: e.userMessage
          }) || i18n._(y)), A(false);
          return;
        }
        if (!i.ok) {
          R(i18n._(y)), A(false);
          return;
        }
        let r = await i.json();
        r.instanceID && (await (0, StorageApi.T)().set("INSTANCE_ID", r.instanceID)), await verifyLicenseKey(S), setLicenseKey2(S), I(true), onActivated?.(), onLicenseKeyActivated?.();
      } catch (error) {
        console.error(error), R(i18n._(y));
      }
      A(false);
    };
    return <div className={"max-w-lg"}>
        {[T ? null : <p className={`mt-0.5 ${AccountFormStylesApi.k}`}>{<LinguiReact.O id={"sevoZH"} />}</p>, licenseError ? <div className={"mt-4 text-sm text-red-600 dark:text-red-400"} role={"alert"}>
              {licenseError.limitReached ? <div>
                  {<LinguiReact.O id={"oMJetb"} components={{
            0: <br />,
            1: <a data-element-id={"settings-license-limit-manager-link"} href={D} target={"_blank"} rel={"noopener noreferrer"} className={"font-semibold underline"} />
          }} />}
                </div> : licenseError.deviceUnlinked && licenseError.userMessage ? <div>
                  {(0, ApiErrorTranslationsApi.f)({
            i18n,
            message: licenseError.userMessage
          })}
                </div> : licenseError.deviceUnlinked ? <div>{<LinguiReact.O id={"6QICdW"} />}</div> : licenseError.userMessage ? <div>
                  {(0, ApiErrorTranslationsApi.f)({
            i18n,
            message: licenseError.userMessage
          })}
                </div> : null}
            </div> : null, <div className={`mt-4 ${AccountFormStylesApi.x}`}>
            {T ? <div className={"flex items-center gap-3 h-11 px-4 rounded-xl bg-slate-100 dark:bg-white/10 text-base text-slate-900 dark:text-white"}>
                {[<span className={"grow truncate"}>
                    {["••••••••••••", licenseKey2.slice(-4)]}
                  </span>, <button data-element-id={"settings-license-change-key-button"} onClick={() => {
            I(false), _(""), setTimeout(() => {
              G.current?.focus();
            }, 100);
          }} className={AccountFormStylesApi.r}>
                    {<LinguiReact.O id={"D0qSd_"} />}
                  </button>]}
              </div> : <StyledTextInput data-element-id={"settings-license-key-input"} ref={G} disabled={L} aria-label={LinguiCore.f._({
          id: "x2eJEV"
        })} placeholder={LinguiCore.f._({
          id: "j_jUA8"
        })} value={S} onChange={e => _(e.target.value)} onKeyDown={e => {
          "Enter" === e.key && (S && S.startsWith("sk-") || (e.preventDefault(), q()));
        }} />}
          </div>, T && licenseKey2 && !z ? <p className={"mt-1.5 text-sm text-slate-600 dark:text-slate-400"}>
              {<a data-element-id={"settings-license-replace-key-link"} className={AccountFormStylesApi.r} href={`${(0, RuntimeEnvironmentApi.T)()}/license-manager`} target={"_blank"} rel={"noopener noreferrer"}>
                  {<LinguiReact.O id={"RoIeT5"} />}
                </a>}
            </p> : null, E ? <div className={"mt-1.5 text-sm text-red-600 dark:text-red-400"} role={"alert"}>
              {E}
            </div> : null, S && S.startsWith("sk-") ? <p className={"mt-1.5 text-sm text-red-600 dark:text-red-400"} role={"alert"}>
              {<LinguiReact.O id={"vVD6Dy"} />}
            </p> : null, T ? null : <ReactJsxRuntime.Fragment>
              {[<p className={"mt-4 text-sm text-slate-600 dark:text-slate-400"}>
                  {<LinguiReact.O id={"OQp4Du"} components={{
            0: <button data-element-id={"settings-license-buy-inline-button"} onClick={() => {
              onBuyOrUpgrade?.();
            }} className={AccountFormStylesApi.r} />
          }} />}
                </p>, <p className={"mt-1 text-sm text-slate-600 dark:text-slate-400"}>
                  {[<LinguiReact.O id={"4TQrIR"} />, " ", <a data-element-id={"settings-license-recover-link"} className={AccountFormStylesApi.r} href={U} target={"_blank"} rel={"noopener noreferrer"}>
                      {<LinguiReact.O id={"XiyT-i"} />}
                    </a>]}
                </p>, <div className={"mt-6 flex justify-center"}>
                  {<ThemedButton data-element-id={"settings-license-activate-button"} size={"compact"} disabled={L || !S || S && S.startsWith("sk-")} onClick={q}>
                      {[L ? <LoadingSpinner className={"w-4 h-4"} /> : <CheckIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"FeBqGm"} />}</span>]}
                    </ThemedButton>}
                </div>]}
            </ReactJsxRuntime.Fragment>, licensePayload ? <div className={"mt-4 text-sm text-slate-600 dark:text-slate-400"}>
              {<LinguiReact.O id={"2LLYJB"} values={{
          0: (0, ChatUtilitiesApi.O7)(licensePayload?.payload?.plan || "?")
        }} components={{
          0: <b className={"font-semibold text-slate-900 dark:text-white"} />
        }} />}
            </div> : null, <div>
            {[T || W ? <div className={"mt-4 flex flex-wrap gap-2"}>
                  {[T ? <ThemedButton data-element-id={"settings-license-buy-button"} theme={"slate"} size={"compact"} className={"flex-1 whitespace-nowrap"} onClick={() => {
            onBuyOrUpgrade?.();
          }}>
                        {<span>
                            {H ? <LinguiReact.O id={"BPeRNf"} /> : <LinguiReact.O id={"FfwaxB"} />}
                          </span>}
                      </ThemedButton> : null, <ThemedButton as={"a"} data-element-id={"settings-license-manage-link"} theme={"light-slate"} size={"compact"} className={"flex-1 whitespace-nowrap"} target={"_blank"} rel={"noopener noreferrer"} href={D}>
                      {<span>{<LinguiReact.O id={"Lmb4Pc"} />}</span>}
                    </ThemedButton>]}
                </div> : null, <div>{<UnlinkDeviceButtonView />}</div>]}
          </div>]}
      </div>;
  }
};
export { LinkedDeviceManagementApi };
export { useLicenseKey, LinguiReact, RuntimeEnvironmentApi, StorageApi, u, AccountFormStylesApi, LoadingSpinnerApi };
