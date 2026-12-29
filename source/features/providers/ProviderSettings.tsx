import { type ComponentProps, useMemo } from "react";
import type { PluginSettingDefinition } from "../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { useProviders } from "./useProviders.ts";
import { useGenerator } from "../chat/generation/useGenerator.ts";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  testProviderConnection,
} from "./ProviderCatalog.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { ApiKeyEncryption } from "./ApiKeyEncryption.tsx";
import { ProviderSettingsList } from "./ProviderSettingsList.tsx";

import { useProviderSettings } from "./providerPreferences.ts";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.ts";

function ProviderApiKeyNote(props: ComponentProps<"div">) {
  return <div className="p-2 rounded-md text-xs my-4 text-white bg-green-500 shadow" {...props} />;
}

interface HandlePatchSettingsInput {
  providerID?: string;
  settings?: PluginSettingDefinition[];
  shouldTest?: boolean;
}

export function ProviderSettings({
  isAPIKeyOptional,
  onCompleted,
}: {
  isAPIKeyOptional: boolean;
  onCompleted?: () => void;
}) {
  const { i18n } = useLingui();
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const { providers, getProviderSettingsByID, getProviderInfoByID, getProviderWithSettingsByID } =
    useProviders();
  const { createGenerator } = useGenerator();
  const visibleProviders = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some(
          (settingDefinition: PluginSettingDefinition) => settingDefinition.required,
        ),
      ),
    [providers],
  );
  const hasMatchingProvider = useMemo(
    () =>
      visibleProviders.some((provider) => {
        const providerSettingsByID = getProviderSettingsByID(provider.id);
        return (
          !!providerSettingsByID &&
          provider.settingDefinitions?.some?.(
            (settingDefinition: PluginSettingDefinition) =>
              settingDefinition.name === "apiKey" &&
              !!providerSettingsByID?.[settingDefinition.name],
          )
        );
      }),
    [visibleProviders, getProviderSettingsByID],
  );
  const handleTestSettings = async ({
    providerID,
    settings = {},
  }: {
    providerID: string | undefined;
    settings?: Record<string, any>;
  }) => {
    try {
      const providerInfoByID = getProviderInfoByID(providerID!);
      const providerEndpoints = resolveProviderEndpoints({
        providerInfo: providerInfoByID,
        settingValues: getDefaultProviderSettings({
          settingDefinitions: providerInfoByID.settingDefinitions,
          settingsValues: {
            ...(getProviderSettingsByID(providerID!) || {}),
            ...settings,
          },
        }),
      });
      const generator = createGenerator({
        getProviderWithSettingsByID: (settingsProviderID) =>
          settingsProviderID === providerID
            ? providerEndpoints
            : getProviderWithSettingsByID(settingsProviderID),
      });
      await testProviderConnection({
        providerInfoWithSettings: providerEndpoints,
        generator,
      });
    } catch (error: any) {
      throw Error(
        handleI18nMessage({
          i18n,
          message: error?.message,
        }) || i18n._(couldNotConnectToApiFromMessage),
      );
    }
  };
  const handlePatchSettings = async ({
    providerID,
    settings,
    shouldTest,
  }: HandlePatchSettingsInput) => {
    if (shouldTest) {
      await handleTestSettings({
        providerID,
        settings,
      });
    }
    setProviderSettings((previousProviderSettings) => ({
      ...previousProviderSettings,
      [providerID as string]: {
        ...previousProviderSettings[providerID!],
        ...settings,
      },
    }));
  };
  return (
    <div>
      <div className="mb-4">
        {isAPIKeyOptional ? (
          <ProviderApiKeyNote>
            <Trans
              id="<0>Note:</0> Enter API Key is optional. You have access to some free models by default. Only enter your API Key if you wish to use your own API Key and pay the cost by yourself."
              components={{
                0: <b />,
              }}
            />
          </ProviderApiKeyNote>
        ) : null}
        <div className="text-sm my-4">
          <Trans id="By default, your API Key is stored locally on your browser and never sent anywhere else." />
        </div>
      </div>
      <ProviderSettingsList
        providers={visibleProviders}
        providerSettings={providerSettings}
        onPatchSettings={handlePatchSettings}
        onTestSettings={handleTestSettings}
        onCompleted={onCompleted}
      />
      <div className="my-4">
        <ApiKeyEncryption />
      </div>
      {hasMatchingProvider ? null : (
        <>
          <div className="text-center flex items-center justify-center my-2 space-x-2" />
          <div className="my-4 text-center font-semibold">
            <details>
              <summary className="my-4 cursor-pointer hover:underline">
                <Trans id="API Key not working? Click Here." />
              </summary>
              <ul className="space-y-4 text-start ps-4 list-disc">
                <li>
                  <Trans
                    id="Make sure you have your billing info added in <0>OpenAI Billing</0> page. Without billing info, your API key will not work."
                    components={{
                      0: (
                        <a
                          data-element-id="api-keys-openai-billing-link"
                          className="hover:underline text-blue-500"
                          target="_blank"
                          rel="noopener noreferrer"
                          href="https://platform.openai.com/account/billing/overview"
                        />
                      ),
                    }}
                  />
                </li>
                <li>
                  <Trans id="A ChatGPT Plus Subscription is NOT needed." />
                </li>
              </ul>
            </details>
          </div>
          <div className="text-center">
            <a
              data-element-id="api-keys-openrouter-guide-link"
              className="hover:underline text-blue-500 font-semibold"
              target="_blank"
              rel="noreferrer"
              href="https://docs.typingmind.com/other-resources/how-tos/how-to-use-open-router-models-on-typing-mind"
            >
              {"→ "}
              <Trans id="Using Open Router? See instructions here" />
            </a>
          </div>
        </>
      )}
    </div>
  );
}
