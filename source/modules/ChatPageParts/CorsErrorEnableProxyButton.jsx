import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useModelsSettings } from "../ChatPage.jsx";
import { handleI18nText } from "../ProviderSettings.jsx";
import { checkEndpointReachability } from "../providers/EndpointReachabilityCheck.jsx";
import { getProviderApiType } from "../ProviderCatalog.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function CorsErrorEnableProxyButton({ modelID, modelInfo }) {
  const { i18n } = useLingui();
  const [isProxyEnabled, setIsProxyEnabled] = useState(false);
  const [isCorsBlocked, setIsCorsBlocked] = useState(false);
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const { getProviderWithSettingsByID, isProviderOverriddenByProfile } =
    useProviders();
  useMountEffect(() => {
    checkCorsBlocked();
  });
  const checkCorsBlocked = async () => {
    const url = (() => {
      if (!modelInfo || modelInfo.apiType === "setapp") return null;
      if (modelInfo.endpoint) return modelInfo.endpoint;
      if (modelInfo.providerID) {
        const providerWithSettingsByID = getProviderWithSettingsByID(
          modelInfo.providerID,
        );
        const providerApiType = getProviderApiType({
          providerInfo: providerWithSettingsByID,
          apiType: modelInfo.apiType,
        });
        if (providerApiType?.endpoint) return providerApiType.endpoint;
      }
      return null;
    })();
    if (url) {
      setIsCorsBlocked((await checkEndpointReachability(url)).isCORSBlocked);
    } else {
      setIsCorsBlocked(false);
    }
  };
  const handleClick = async (event) => {
    event.target.setAttribute("disabled", true);
    const amount = Date.now() + 864e5;
    setModelsSettings((previousModelsSettings) => ({
      ...previousModelsSettings,
      [modelID]: {
        ...previousModelsSettings[modelID],
        useTypingMindProxy: true,
        expireTypingMindProxyAt: amount,
      },
    }));
    setIsProxyEnabled(true);
  };
  if (!modelInfo) return null;
  const provider = modelInfo.providerID
    ? getProviderWithSettingsByID(modelInfo.providerID)
    : null;
  const found = (provider?.settingDefinitions || []).find(
    (settingDefinition) => settingDefinition.name === "useTypingMindProxy",
  );
  const isMissing =
    !!found &&
    !provider.useTypingMindProxy &&
    !isProviderOverriddenByProfile(modelInfo.providerID);
  const title = modelInfo.title || modelID;
  const title2 = provider?.title;
  const handleI18nTextResult = handleI18nText({
    i18n,
    text: found?.label,
  });
  if (!isCorsBlocked) {
    return null;
  }
  if (isProxyEnabled) {
    return (
      <Stack my="4" weight="semibold" textSize="sm" className="text-green-500">
        <Trans
          id="ksODI8" /* TypingMind AI Gateway enabled. Click "Regenerate" to try again. */
        />
      </Stack>
    );
  }
  return (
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
          /* Unable to create a direct connection to {modelName} */ values={{
            modelName: title,
          }}
        />
      </Stack>
      <Stack weight="normal">
        <Trans
          id="fAzJWm" /* Connecting via TypingMind AI Gateway may help resolve this issue. TypingMind provides this... */
        />
      </Stack>
      <ThemedButton
        data-element-id="cors-error-enable-proxy-button"
        onClick={handleClick}
        size="size10"
      >
        <Trans id="5EqvKl" /* Enable TypingMind AI Gateway for 24 Hours */ />
      </ThemedButton>
      <Stack weight="normal">
        <Trans
          id="eqr3af" /* You can disable TypingMind AI Gateway anytime from the model settings. */
        />
      </Stack>
      {isMissing ? (
        <Stack weight="normal">
          <Trans
            id="ISZEPH"
            /* To keep it on for all {providerTitle} models, turn on "{routingSettingLabel}" in {provider... */ values={{
              providerTitle: title2,
              routingSettingLabel: handleI18nTextResult,
            }}
          />
        </Stack>
      ) : null}
    </Stack>
  );
}
