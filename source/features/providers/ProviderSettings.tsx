import type { PluginSettingDefinition } from "../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { useProviders } from "./useProviders.ts";
import { useMemo } from "react";
import { useGenerator } from "../chat/generation/useGenerator.ts";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  testProviderConnection,
} from "./ProviderCatalog.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { ApiKeyEncryption } from "./ApiKeyEncryption.tsx";
import { ProviderSettingsList } from "./ProviderSettingsList.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { List } from "../../shared/ui/List.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { useProviderSettings } from "./providerPreferences.ts";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.ts";

function ProviderApiKeyNote(props: StackProps) {
  return (
    <Box
      padding="2"
      rounded="md"
      textSize="xs"
      my="4"
      tone="white"
      fill="green"
      className="shadow"
      {...props}
    />
  );
}

function ProviderBillingChecklist(props: StackProps) {
  return <List space="4" textAlign="start" ps="4" marker="disc" {...props} />;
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
        testModel: ({ modelID }) =>
          generator.getFirstResponseMessage({
            model: modelID,
            historyMessages: [
              {
                role: "user",
                content: "Hello",
              },
            ],
          }),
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
      <Stack mb="4">
        {isAPIKeyOptional ? (
          <ProviderApiKeyNote>
            <Trans
              id="Gnota0"
              /* <0>Note:</0> Enter API Key is optional. You have access to some free models by default. On... */ components={{
                0: <b />,
              }}
            />
          </ProviderApiKeyNote>
        ) : null}
        <Stack textSize="sm" my="4">
          <Trans
            id="YjZITy" /* By default, your API Key is stored locally on your browser and never sent anywhere else. */
          />
        </Stack>
      </Stack>
      <ProviderSettingsList
        providers={visibleProviders}
        providerSettings={providerSettings}
        onPatchSettings={handlePatchSettings}
        onTestSettings={handleTestSettings}
        onCompleted={onCompleted}
      />
      <Stack my="4">
        <ApiKeyEncryption />
      </Stack>
      {hasMatchingProvider ? null : (
        <>
          <CenteredActions my="2" spaceX="2" />
          <Stack my="4" textAlign="center" weight="semibold">
            <details>
              <SummaryLine my="4" cursor="pointer" underlineOnHover>
                <Trans id="1xrXA1" /* API Key not working? Click Here. */ />
              </SummaryLine>
              <ProviderBillingChecklist>
                <li>
                  <Trans
                    id="OpIDIK"
                    /* Make sure you have your billing info added in <0>OpenAI Billing</0> page. Without billing... */ components={{
                      0: (
                        <TextLink
                          data-element-id="api-keys-openai-billing-link"
                          variant="link"
                          target="_blank"
                          rel="noopener noreferrer"
                          href="https://platform.openai.com/account/billing/overview"
                        />
                      ),
                    }}
                  />
                </li>
                <li>
                  <Trans id="tOO5PC" /* A ChatGPT Plus Subscription is NOT needed. */ />
                </li>
              </ProviderBillingChecklist>
            </details>
          </Stack>
          <Stack textAlign="center">
            <TextLink
              data-element-id="api-keys-openrouter-guide-link"
              variant="link"
              weight="semibold"
              target="_blank"
              rel="noreferrer"
              href="https://docs.typingmind.com/other-resources/how-tos/how-to-use-open-router-models-on-typing-mind"
            >
              {"→ "}
              <Trans id="OoaSi5" /* Using Open Router? See instructions here */ />
            </TextLink>
          </Stack>
        </>
      )}
    </div>
  );
}
