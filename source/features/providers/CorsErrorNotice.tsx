import { type ComponentProps, useState } from "react";
import type { PluginSettingDefinition, Model } from "../../shared/types";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useModelsSettings } from "../models/modelPreferences.ts";
import { translateApiSettingText } from "./translateApiSettingText.ts";
import { checkEndpointReachability } from "./checkEndpointReachability.ts";
import { getProviderApiType } from "./ProviderCatalog.ts";
import { useProviders } from "./useProviders.ts";
import { useLingui, Trans } from "@lingui/react";

function CorsErrorPanel(props: ComponentProps<"div">) {
  return (
    <div
      className="my-4 text-red-500 font-medium text-sm bg-red-50 border-red-200 border p-4 rounded-xl text-start space-y-2 mx-4"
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
      <div className="my-4 font-semibold text-sm text-green-500">
        <Trans id={'TypingMind AI Gateway enabled. Click "Regenerate" to try again.'} />
      </div>
    );
  }
  return (
    <CorsErrorPanel>
      <div className="font-bold">
        <Trans
          id="Unable to create a direct connection to {modelName}"
          values={{
            modelName: title,
          }}
        />
      </div>
      <div className="font-normal">
        <Trans id="Connecting via TypingMind AI Gateway may help resolve this issue. TypingMind provides this temporary free service for incidents like this. With the gateway on, your API key and messages, including attachments, go through TypingMind's servers to the provider. Click the button below to enable it." />
      </div>
      <ThemedButton
        data-element-id="cors-error-enable-proxy-button"
        onClick={enableTypingMindProxy}
        size="size10"
      >
        <Trans id="Enable TypingMind AI Gateway for 24 Hours" />
      </ThemedButton>
      <div className="font-normal">
        <Trans id="You can disable TypingMind AI Gateway anytime from the model settings." />
      </div>
      {suggestsProxy ? (
        <div className="font-normal">
          <Trans
            id={
              'To keep it on for all {providerTitle} models, turn on "{routingSettingLabel}" in {providerTitle}\'s settings in Models.'
            }
            values={{
              providerTitle,
              routingSettingLabel,
            }}
          />
        </div>
      ) : null}
    </CorsErrorPanel>
  );
}
