import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { Translation, useModelsSettings, ProviderSettingsHookApi, MountEffectHookApi, ProviderCatalogApi, EndpointReachabilityCheckApi, ProviderSettingsSection3, ThemedButtonApi } from "../ChatPage.jsx";
import * as React from "react";
export function CorsErrorEnableProxyButtonView({
  modelID,
  modelInfo
}) {
  let {
      i18n
    } = (0, Translation.z)(),
    [a, n] = (0, React.useState)(false),
    [i, r] = (0, React.useState)(false),
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    {
      getProviderWithSettingsByID,
      isProviderOverriddenByProfile
    } = (0, ProviderSettingsHookApi.f)();
  (0, MountEffectHook)(() => {
    u();
  });
  let u = async () => {
      let e = (() => {
        if (!modelInfo || "setapp" === modelInfo.apiType) return null;
        if (modelInfo.endpoint) return modelInfo.endpoint;
        if (modelInfo.providerID) {
          let e = getProviderWithSettingsByID(modelInfo.providerID),
            s = (0, ProviderCatalogApi.D)({
              providerInfo: e,
              apiType: modelInfo.apiType
            });
          if (s?.endpoint) return s.endpoint;
        }
        return null;
      })();
      e ? r((await (0, EndpointReachabilityCheckApi.f)(e)).isCORSBlocked) : r(false);
    },
    m = async t => {
      t.target.setAttribute("disabled", true);
      let s = Date.now() + 864e5;
      setModelsSettings(t => ({
        ...t,
        [modelID]: {
          ...t[modelID],
          useTypingMindProxy: true,
          expireTypingMindProxyAt: s
        }
      })), n(true);
    };
  if (!modelInfo) return null;
  let x = modelInfo.providerID ? getProviderWithSettingsByID(modelInfo.providerID) : null,
    p = (x?.settingDefinitions || []).find(e => "useTypingMindProxy" === e.name),
    f = !!p && !x.useTypingMindProxy && !isProviderOverriddenByProfile(modelInfo.providerID),
    b = modelInfo.title || modelID,
    j = x?.title,
    v = (0, ProviderSettingsSection3.f)({
      i18n,
      text: p?.label
    });
  return i ? a ? <div className={"my-4 font-semibold text-sm text-green-500"}>
        {<Translation.O id={"ksODI8"} />}
      </div> : <div className={"my-4 text-red-500 font-medium text-sm bg-red-50 border-red-200 border p-4 rounded-xl text-start space-y-2 mx-4"}>
        {[<div className={"font-bold"}>
            {<Translation.O id={"Adz6Uy"} values={{
        modelName: b
      }} />}
          </div>, <div className={"font-normal"}>
            {<Translation.O id={"fAzJWm"} />}
          </div>, <ThemedButton data-element-id={"cors-error-enable-proxy-button"} onClick={m} size={"size10"}>
            {<Translation.O id={"5EqvKl"} />}
          </ThemedButton>, <div className={"font-normal"}>
            {<Translation.O id={"eqr3af"} />}
          </div>, f ? <div className={"font-normal"}>
              {<Translation.O id={"ISZEPH"} values={{
        providerTitle: j,
        routingSettingLabel: v
      }} />}
            </div> : null]}
      </div> : null;
}
