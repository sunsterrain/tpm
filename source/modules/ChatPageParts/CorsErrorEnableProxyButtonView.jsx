import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useModelsSettings } from "../ChatPage.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import { checkEndpointReachability } from "../providers/EndpointReachabilityCheck.jsx";
import { getProviderApiType } from "../ProviderCatalog.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function CorsErrorEnableProxyButtonView({ modelID, modelInfo }) {
  let { i18n } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [modelsSettings, setModelsSettings] = useModelsSettings({}),
    { getProviderWithSettingsByID, isProviderOverriddenByProfile } =
      ProviderSettingsHook();
  MountEffectHook(() => {
    callback();
  });
  let callback = async () => {
      let value = (() => {
        if (!modelInfo || modelInfo.apiType === "setapp") return null;
        if (modelInfo.endpoint) return modelInfo.endpoint;
        if (modelInfo.providerID) {
          let providerWithSettingsByID = getProviderWithSettingsByID(
              modelInfo.providerID,
            ),
            providerApiType = getProviderApiType({
              providerInfo: providerWithSettingsByID,
              apiType: modelInfo.apiType,
            });
          if (providerApiType?.endpoint) return providerApiType.endpoint;
        }
        return null;
      })();
      value
        ? setFlag2((await checkEndpointReachability(value)).isCORSBlocked)
        : setFlag2(false);
    },
    handleClick = async (event) => {
      event.target.setAttribute("disabled", true);
      let amount = Date.now() + 864e5;
      setModelsSettings((previousModelsSettings) => ({
        ...previousModelsSettings,
        [modelID]: {
          ...previousModelsSettings[modelID],
          useTypingMindProxy: true,
          expireTypingMindProxyAt: amount,
        },
      }));
      setFlag(true);
    };
  if (!modelInfo) return null;
  let value2 = modelInfo.providerID
      ? getProviderWithSettingsByID(modelInfo.providerID)
      : null,
    found = (value2?.settingDefinitions || []).find(
      (item) => item.name === "useTypingMindProxy",
    ),
    isMissing =
      !!found &&
      !value2.useTypingMindProxy &&
      !isProviderOverriddenByProfile(modelInfo.providerID),
    title = modelInfo.title || modelID,
    title2 = value2?.title,
    handleI18nTextResult = handleI18nText({
      i18n,
      text: found?.label,
    });
  return flag2 ? (
    flag ? (
      <Stack my="4" weight="semibold" textSize="sm" className="text-green-500">
        <Trans id="ksODI8" />
      </Stack>
    ) : (
      <Stack
        my="4"
        className="text-red-500"
        weight="medium"
        textSize="sm"
        extraClassName="bg-red-50 border-red-200"
        bordered
        padding="4"
        rounded="xl"
        textAlign="start"
        space="2"
        mx="4"
      >
        <Stack weight="bold">
          <Trans
            id="Adz6Uy"
            values={{
              modelName: title,
            }}
          />
        </Stack>
        <Stack weight="normal">
          <Trans id="fAzJWm" />
        </Stack>
        <ThemedButton
          data-element-id="cors-error-enable-proxy-button"
          onClick={handleClick}
          size="size10"
        >
          <Trans id="5EqvKl" />
        </ThemedButton>
        <Stack weight="normal">
          <Trans id="eqr3af" />
        </Stack>
        {isMissing ? (
          <Stack weight="normal">
            <Trans
              id="ISZEPH"
              values={{
                providerTitle: title2,
                routingSettingLabel: handleI18nTextResult,
              }}
            />
          </Stack>
        ) : null}
      </Stack>
    )
  ) : null;
}
