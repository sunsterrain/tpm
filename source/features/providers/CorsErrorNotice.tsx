import type { PluginSettingDefinition } from "../../shared/types";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useModelsSettings } from "../models/modelPreferences.ts";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { checkEndpointReachability } from "./checkEndpointReachability.ts";
import { getProviderApiType } from "./ProviderCatalog.ts";
import { useProviders } from "./useProviders.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Model } from "../../shared/types";

function CorsSolvedNote(props: StackProps) {
  return <Stack my="4" weight="semibold" textSize="sm" tone="successLight" {...props} />;
}

function CorsErrorPanel(props: StackProps) {
  return (
    <Stack
      my="4"
      tone="error"
      weight="medium"
      textSize="sm"
      extraClassName="bg-red-50 border-red-200"
      bordered
      padding="4"
      rounded="xl"
      textAlign="start"
      space="2"
      mx="4"
      {...props}
    />
  );
}

function getModelRequestURL(
  modelInfo: any,
  getProviderWithSettingsByID: (providerID: string) => any,
) {
  if (!modelInfo || modelInfo.apiType === "setapp") return null;
  if (modelInfo.endpoint) return modelInfo.endpoint;
  if (modelInfo.providerID) {
    const providerWithSettingsByID = getProviderWithSettingsByID(modelInfo.providerID);
    const providerApiType = getProviderApiType({
      providerInfo: providerWithSettingsByID,
      apiType: modelInfo.apiType,
    });
    if (providerApiType?.endpoint) return providerApiType.endpoint;
  }
  return null;
}

export function CorsErrorNotice({ modelID, modelInfo }: { modelID: string; modelInfo: Model }) {
  const { i18n } = useLingui();
  const [isProxyEnabled, setIsProxyEnabled] = useState(false);
  const [isCorsBlocked, setIsCorsBlocked] = useState(false);
  const [modelsSettings, setModelsSettings] = useModelsSettings({});
  const { getProviderWithSettingsByID, isProviderOverriddenByProfile } = useProviders();
  useMountEffect(() => {
    checkCorsBlocked();
  });
  const checkCorsBlocked = async () => {
    const url = getModelRequestURL(modelInfo, getProviderWithSettingsByID);
    if (url) {
      setIsCorsBlocked((await checkEndpointReachability(url)).isCORSBlocked);
    } else {
      setIsCorsBlocked(false);
    }
  };
  const enableTypingMindProxy = async (event: any) => {
    event.target.setAttribute("disabled", true);
    const expireTypingMindProxyAt = Date.now() + 86_400_000;
    setModelsSettings((previousModelsSettings) => ({
      ...previousModelsSettings,
      [modelID]: {
        ...previousModelsSettings[modelID],
        useTypingMindProxy: true,
        expireTypingMindProxyAt,
      },
    }));
    setIsProxyEnabled(true);
  };
  if (!modelInfo) return null;
  const provider = modelInfo.providerID ? getProviderWithSettingsByID(modelInfo.providerID) : null;
  const matchingSettingDefinition = (provider?.settingDefinitions || []).find(
    (settingDefinition: PluginSettingDefinition) => settingDefinition.name === "useTypingMindProxy",
  );
  const suggestsProxy =
    !!matchingSettingDefinition &&
    !provider.useTypingMindProxy &&
    !isProviderOverriddenByProfile(modelInfo.providerID);
  const title = modelInfo.title || modelID;
  const providerTitle = provider?.title;
  const routingSettingLabel = translateApiSettingText({
    i18n,
    text: matchingSettingDefinition?.label,
  });
  if (!isCorsBlocked) {
    return null;
  }
  if (isProxyEnabled) {
    return (
      <CorsSolvedNote>
        <Trans id="ksODI8" /* TypingMind AI Gateway enabled. Click "Regenerate" to try again. */ />
      </CorsSolvedNote>
    );
  }
  return (
    <CorsErrorPanel>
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
        onClick={enableTypingMindProxy}
        size="size10"
      >
        <Trans id="5EqvKl" /* Enable TypingMind AI Gateway for 24 Hours */ />
      </ThemedButton>
      <Stack weight="normal">
        <Trans
          id="eqr3af" /* You can disable TypingMind AI Gateway anytime from the model settings. */
        />
      </Stack>
      {suggestsProxy ? (
        <Stack weight="normal">
          <Trans
            id="ISZEPH"
            /* To keep it on for all {providerTitle} models, turn on "{routingSettingLabel}" in {provider... */ values={{
              providerTitle,
              routingSettingLabel,
            }}
          />
        </Stack>
      ) : null}
    </CorsErrorPanel>
  );
}
