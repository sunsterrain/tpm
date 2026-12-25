import { useLingui, Trans } from "@lingui/react";
import { useProviders } from "./useProviders.js";
import { useMemo } from "react";
import { useGenerator } from "../chat/generation/useGenerator.js";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "./ProviderCatalog.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { ApiKeysEncryptCheckbox } from "./ApiKeysEncryptCheckbox.jsx";
import { ProviderSettingsList } from "./ProviderSettingsList.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.jsx";
import {
  ProviderApiKeyNote,
  ProviderBillingChecklist,
} from "./ProviderSettingsElements.jsx";
import { useProviderSettings } from "./providerPreferences.js";
import { couldNotConnectToApiFromMessage } from "../../shared/constants/errorMessages.js";

export function ProviderSettings({ isAPIKeyOptional, onCompleted }) {
  const { i18n } = useLingui();
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const {
    providers,
    getProviderSettingsByID,
    getProviderInfoByID,
    getProviderWithSettingsByID,
  } = useProviders();
  const { createGenerator } = useGenerator();
  const providers2 = useMemo(
    () =>
      providers.filter((provider) =>
        provider.settingDefinitions?.some(
          (settingDefinition) => settingDefinition.required,
        ),
      ),
    [providers],
  );
  const hasMatchingProvider = useMemo(
    () =>
      providers2.some((provider) => {
        const providerSettingsByID = getProviderSettingsByID(provider.id);
        return (
          !!providerSettingsByID &&
          provider.settingDefinitions?.some?.(
            (settingDefinition) =>
              settingDefinition.name === "apiKey" &&
              !!providerSettingsByID?.[settingDefinition.name],
          )
        );
      }),
    [providers2, getProviderSettingsByID],
  );
  const handleTestSettings = async ({ providerID, settings = {} }) => {
    try {
      const providerInfoByID = getProviderInfoByID(providerID);
      const providerEndpoints = resolveProviderEndpoints({
        providerInfo: providerInfoByID,
        settingValues: getDefaultProviderSettings({
          settingDefinitions: providerInfoByID.settingDefinitions,
          settingsValues: {
            ...(getProviderSettingsByID(providerID) || {}),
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
      await handleProviderInfoWithSettingsTestModel({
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
    } catch (error) {
      throw Error(
        handleI18nMessage({
          i18n,
          message: error?.message,
        }) || i18n._(couldNotConnectToApiFromMessage),
      );
    }
  };
  const handlePatchSettings = async ({ providerID, settings, shouldTest }) => {
    if (shouldTest) {
      await handleTestSettings({
        providerID,
        settings,
      });
    }
    setProviderSettings((previousProviderSettings) => ({
      ...previousProviderSettings,
      [providerID]: {
        ...previousProviderSettings[providerID],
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
        providers={providers2}
        providerSettings={providerSettings}
        onPatchSettings={handlePatchSettings}
        onTestSettings={handleTestSettings}
        onCompleted={onCompleted}
      />
      <Stack my="4">
        <ApiKeysEncryptCheckbox />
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
                  <Trans
                    id="tOO5PC" /* A ChatGPT Plus Subscription is NOT needed. */
                  />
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
              <Trans
                id="OoaSi5" /* Using Open Router? See instructions here */
              />
            </TextLink>
          </Stack>
        </>
      )}
    </div>
  );
}
