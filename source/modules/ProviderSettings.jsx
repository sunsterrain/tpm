import { useLingui, Trans } from "@lingui/react";
import "@lingui/core";
import { useProviders } from "./providers/ProviderSettingsHook.jsx";
import { useMemo } from "react";
import "./ui/ThemedButton.jsx";
import "./ui/LabeledCheckbox.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./ChatUtilities.jsx";
import { useGenerator } from "./ModelResponse.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "./ProviderCatalog.jsx";
import "react-hot-toast";
import "./providers/ModelAndProviderIcons.jsx";
import "./icons/CheckIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./icons/EditPencilIcon.jsx";
import "./icons/ExternalLinkIcon.jsx";
import "./icons/LoadingSpinner.jsx";
import "@headlessui/react";
import "./icons/MoreVerticalIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import { handleI18nMessage } from "./i18n/ApiErrorTranslations.jsx";
function LockIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M5.75,8.25v-3.25c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v3.25" />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="11.75"
          y2="12.75"
        />
        <rect
          height="8"
          width="11.5"
          fill="none"
          rx="2"
          ry="2"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="3.25"
          y="8.25"
        />
      </g>
    </SvgIcon>
  );
}
const useProviderSettings = createPersistedState("useProviderSettings");
const useUserProfiles = createPersistedState("useUserProfiles");
import { ApiKeysEncryptCheckbox as ApiKeysEncryptCheckboxView } from "./ProviderSettingsParts/ApiKeysEncryptCheckbox.jsx";
const FillSecondaryfillView = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath
          d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197,.26-.328,.469-.328h4.17c.352,0,.593,.353,.466,.681l-1.485,3.819h3.75c.412,0,.647,.47,.4,.8l-6.9,9.2Z"
          stroke={fill}
        />
      </g>
    </SvgIcon>
  );
};
const secretEditButtonClasses =
  "flex h-9 w-9 items-center justify-center rounded-lg text-slate-900 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 dark:text-white dark:hover:bg-white/10 dark:active:bg-white/15";
import "./ProviderSettingsParts/ProviderSettingsActionsMenu.jsx";
const API_KEY_USED_FOR_PATTERN = /^API key used for (.+) requests\.$/;
const API_ENDPOINT_USED_FOR_PATTERN = /^API endpoint used for (.+) requests\.$/;
const ROUTE_THROUGH_TYPINGMIND_PATTERN =
  /^Route (.+) requests through TypingMind\. Turn this off if your custom endpoint already handles requests\.$/;
const apiSettingTextMessages = new Map([
  [
    "API Key",
    {
      id: "yRnk5W" /* API Key */,
    },
  ],
  [
    "Org ID",
    {
      id: "-WAhpv" /* Org ID */,
    },
  ],
  [
    "Optional OpenAI organization ID used to scope requests to your org.",
    {
      id: "xlrGHY" /* Optional OpenAI organization ID used to scope requests to your org. */,
    },
  ],
  [
    "Chat Completions Endpoint",
    {
      id: "6ooUjO" /* Chat Completions Endpoint */,
    },
  ],
  [
    "API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, the endpoint must be 100% compatible with OpenAI's Chat Completion endpoint; otherwise, the app functionalities may not work properly.",
    {
      id: "nquHd3" /* API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, t... */,
    },
  ],
  [
    "Responses API Endpoint",
    {
      id: "3_2Ug_" /* Responses API Endpoint */,
    },
  ],
  [
    "Whisper Endpoint",
    {
      id: "8uuCpi" /* Whisper Endpoint */,
    },
  ],
  [
    "Endpoint",
    {
      id: "FCKppt" /* Endpoint */,
    },
  ],
  [
    "OpenAI Chat Completions Endpoint",
    {
      id: "RazEn3" /* OpenAI Chat Completions Endpoint */,
    },
  ],
  [
    "Route requests via TypingMind Cloud",
    {
      id: "7aE5UL" /* Route requests via TypingMind Cloud */,
    },
  ],
  [
    "Anthropic Messages API Endpoint",
    {
      id: "CbuJhI" /* Anthropic Messages API Endpoint */,
    },
  ],
  [
    "API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a custom endpoint, make sure it is a proxy server that already handles CORS requests.",
    {
      id: "Lei8TB" /* API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a c... */,
    },
  ],
]);
import { translateApiSettingText } from "./ProviderSettingsParts/handleI18nText.jsx";
import "./ProviderSettingsParts/ProviderSettingsSecretEditButton.jsx";
import "./ProviderSettingsParts/ProviderSettingsFieldToggle.jsx";
import { ProviderSettingsCardEditButton as ProviderSettingsCardEditButtonView } from "./ProviderSettingsParts/ProviderSettingsCardEditButton.jsx";
const messageM_zVUp = {
  id: "m-zVUp" /* Unable to save provider settings. Please try again. */,
};
import { ProviderSettingsList as ProvidersProviderSettingsView } from "./ProviderSettingsParts/ProviderSettingsList.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { CenteredActions } from "./components/ui/CenteredActions.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
import { StrokePath } from "./components/ui/StrokePath.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
import { Box } from "./components/ui/Box.jsx";
import { List } from "./components/ui/List.jsx";
import { SummaryLine } from "./components/ui/SummaryLine.jsx";
const useProviderSettings2 = createPersistedState("useProviderSettings");
const messageMLMCnb = {
  id: "MLMCnb" /* Could not connect to the API from your browser. This could be a network issue or adblock.... */,
};
function ProviderSettings({ isAPIKeyOptional, onCompleted }) {
  const { i18n } = useLingui();
  const [providerSettings, setProviderSettings] = useProviderSettings2({});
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
        }) || i18n._(messageMLMCnb),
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
          <Box
            padding="2"
            rounded="md"
            textSize="xs"
            my="4"
            tone="white"
            fill="green"
            className="shadow"
          >
            <Trans
              id="Gnota0"
              /* <0>Note:</0> Enter API Key is optional. You have access to some free models by default. On... */ components={{
                0: <b />,
              }}
            />
          </Box>
        ) : null}
        <Stack textSize="sm" my="4">
          <Trans
            id="YjZITy" /* By default, your API Key is stored locally on your browser and never sent anywhere else. */
          />
        </Stack>
      </Stack>
      <ProvidersProviderSettingsView
        providers={providers2}
        providerSettings={providerSettings}
        onPatchSettings={handlePatchSettings}
        onTestSettings={handleTestSettings}
        onCompleted={onCompleted}
      />
      <Stack my="4">
        <ApiKeysEncryptCheckboxView />
      </Stack>
      {hasMatchingProvider ? null : (
        <>
          <CenteredActions my="2" spaceX="2" />
          <Stack my="4" textAlign="center" weight="semibold">
            <details>
              <SummaryLine my="4" cursor="pointer" underlineOnHover>
                <Trans id="1xrXA1" /* API Key not working? Click Here. */ />
              </SummaryLine>
              <List space="4" textAlign="start" ps="4" marker="disc">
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
              </List>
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
export {
  useProviderSettings,
  useUserProfiles,
  LockIcon,
  secretEditButtonClasses,
  FillSecondaryfillView,
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
  messageM_zVUp,
};
export { ApiKeysEncryptCheckboxView };
export { translateApiSettingText as handleI18nText };
export { ProviderSettingsCardEditButtonView };
export { ProvidersProviderSettingsView };
export { ProviderSettings };
