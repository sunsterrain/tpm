import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import "@lingui/core";
import { ProviderSettingsHook } from "./providers/ProviderSettingsHook.jsx";
import * as React from "react";
import "./ui/ThemedButton.jsx";
import "./ui/LabeledCheckbox.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import { LocalState } from "./LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { useGenerator } from "./ModelResponse.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "./ProviderCatalog.jsx";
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
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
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
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M5.75,8.25v-3.25c0-1.795,1.455-3.25,3.25-3.25h0c1.795,0,3.25,1.455,3.25,3.25v3.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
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
    </svg>
  );
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useProviderSettings = LocalState("useProviderSettings");
let useUserProfiles = LocalState("useUserProfiles");
import { ApiKeysEncryptCheckboxView } from "./ProviderSettingsParts/ApiKeysEncryptCheckboxView.jsx";
var ProviderCatalogApi = ProviderCatalogApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
let FillSecondaryfillView = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill={fill}>
        <path
          d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197,.26-.328,.469-.328h4.17c.352,0,.593,.353,.466,.681l-1.485,3.819h3.75c.412,0,.647,.47,.4,.8l-6.9,9.2Z"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
let secretEditButtonClasses =
  "flex h-9 w-9 items-center justify-center rounded-lg text-slate-900 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 dark:text-white dark:hover:bg-white/10 dark:active:bg-white/15";
import "./ProviderSettingsParts/ProviderSettingsActionsMenuView.jsx";
let API_KEY_USED_FOR_PATTERN = /^API key used for (.+) requests\.$/;
let API_ENDPOINT_USED_FOR_PATTERN = /^API endpoint used for (.+) requests\.$/;
let ROUTE_THROUGH_TYPINGMIND_PATTERN =
  /^Route (.+) requests through TypingMind\. Turn this off if your custom endpoint already handles requests\.$/;
let apiSettingTextMessages = new Map([
  [
    "API Key",
    {
      id: "yRnk5W",
    },
  ],
  [
    "Org ID",
    {
      id: "-WAhpv",
    },
  ],
  [
    "Optional OpenAI organization ID used to scope requests to your org.",
    {
      id: "xlrGHY",
    },
  ],
  [
    "Chat Completions Endpoint",
    {
      id: "6ooUjO",
    },
  ],
  [
    "API endpoint used for OpenAI Chat Completion requests. If you use a customized endpoint, the endpoint must be 100% compatible with OpenAI's Chat Completion endpoint; otherwise, the app functionalities may not work properly.",
    {
      id: "nquHd3",
    },
  ],
  [
    "Responses API Endpoint",
    {
      id: "3_2Ug_",
    },
  ],
  [
    "Whisper Endpoint",
    {
      id: "8uuCpi",
    },
  ],
  [
    "Endpoint",
    {
      id: "FCKppt",
    },
  ],
  [
    "OpenAI Chat Completions Endpoint",
    {
      id: "RazEn3",
    },
  ],
  [
    "Route requests via TypingMind Cloud",
    {
      id: "7aE5UL",
    },
  ],
  [
    "Anthropic Messages API Endpoint",
    {
      id: "CbuJhI",
    },
  ],
  [
    "API endpoint used for Alibaba Cloud OpenAI-compatible Responses API requests. If using a custom endpoint, make sure it is a proxy server that already handles CORS requests.",
    {
      id: "Lei8TB",
    },
  ],
]);
import { handleI18nText } from "./ProviderSettingsParts/handleI18nText.jsx";
import "./ProviderSettingsParts/ProviderSettingsSecretEditButtonView.jsx";
import "./ProviderSettingsParts/ProviderSettingsFieldToggleView.jsx";
import { ProviderSettingsCardEditButtonView } from "./ProviderSettingsParts/ProviderSettingsCardEditButtonView.jsx";
let messageM_zVUp = {
  id: "m-zVUp",
};
import { ProvidersProviderSettingsView } from "./ProviderSettingsParts/ProvidersProviderSettingsView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
let useProviderSettings2 = LocalState("useProviderSettings");
let messageMLMCnb = {
  id: "MLMCnb",
};
function ProviderSettings({ isAPIKeyOptional, onCompleted }) {
  let { i18n } = useLingui(),
    [providerSettings2, setProviderSettings2] = useProviderSettings2({}),
    {
      providers,
      getProviderSettingsByID,
      getProviderInfoByID,
      getProviderWithSettingsByID,
    } = ProviderSettingsHook(),
    { createGenerator } = useGenerator(),
    providers2 = React.useMemo(
      () =>
        providers.filter((provider) =>
          provider.settingDefinitions?.some(
            (settingDefinition) => settingDefinition.required,
          ),
        ),
      [providers],
    ),
    value = React.useMemo(
      () =>
        providers2.some((item) => {
          let providerSettingsByID = getProviderSettingsByID(item.id);
          return (
            !!providerSettingsByID &&
            item.settingDefinitions?.some?.(
              (settingDefinition) =>
                "apiKey" === settingDefinition.name &&
                !!providerSettingsByID?.[settingDefinition.name],
            )
          );
        }),
      [providers2, getProviderSettingsByID],
    ),
    handleTestSettings = async ({ providerID, settings = {} }) => {
      try {
        let providerInfoByID = getProviderInfoByID(providerID),
          providerEndpoints = resolveProviderEndpoints({
            providerInfo: providerInfoByID,
            settingValues: getDefaultProviderSettings({
              settingDefinitions: providerInfoByID.settingDefinitions,
              settingsValues: {
                ...(getProviderSettingsByID(providerID) || {}),
                ...settings,
              },
            }),
          }),
          generator = createGenerator({
            getProviderWithSettingsByID: (value2) =>
              value2 === providerID
                ? providerEndpoints
                : getProviderWithSettingsByID(value2),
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
    },
    handlePatchSettings = async ({ providerID, settings, shouldTest }) => {
      shouldTest &&
        (await handleTestSettings({
          providerID,
          settings,
        }));
      setProviderSettings2((previousProviderSettings2) => ({
        ...previousProviderSettings2,
        [providerID]: {
          ...previousProviderSettings2[providerID],
          ...settings,
        },
      }));
    };
  return (
    <div>
      <div className="mb-4">
        {isAPIKeyOptional ? (
          <div className="text-xs my-4 bg-green-500 text-white p-2 rounded-md shadow">
            <Trans
              id="Gnota0"
              components={{
                0: <b />,
              }}
            />
          </div>
        ) : null}
        <div className="text-sm my-4">
          <Trans id="YjZITy" />
        </div>
      </div>
      <ProvidersProviderSettingsView
        providers={providers2}
        providerSettings={providerSettings2}
        onPatchSettings={handlePatchSettings}
        onTestSettings={handleTestSettings}
        onCompleted={onCompleted}
      />
      <div className="my-4">
        <ApiKeysEncryptCheckboxView />
      </div>
      {value ? null : (
        <ReactJsxRuntime.Fragment>
          <Stack
            layout="row"
            align="center"
            justify="center"
            textAlign="center"
            className="my-2 space-x-2"
          />
          <Stack textAlign="center" weight="semibold" className="my-4">
            <details>
              <summary className="my-4 cursor-pointer hover:underline">
                <Trans id="1xrXA1" />
              </summary>
              <ul className="list-disc ps-4 text-start space-y-4">
                <li>
                  <Trans
                    id="OpIDIK"
                    components={{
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
                  <Trans id="tOO5PC" />
                </li>
              </ul>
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
              <Trans id="OoaSi5" />
            </TextLink>
          </Stack>
        </ReactJsxRuntime.Fragment>
      )}
    </div>
  );
}
export {
  useProviderSettings,
  useUserProfiles,
  ChatUtilitiesApi,
  LockIcon,
  secretEditButtonClasses,
  FillSecondaryfillView,
  apiSettingTextMessages,
  API_KEY_USED_FOR_PATTERN,
  API_ENDPOINT_USED_FOR_PATTERN,
  ROUTE_THROUGH_TYPINGMIND_PATTERN,
  ProviderCatalogApi,
  LoadingSpinnerApi,
  messageM_zVUp,
};
export { ApiKeysEncryptCheckboxView };
export { handleI18nText };
export { ProviderSettingsCardEditButtonView };
export { ProvidersProviderSettingsView };
export { ProviderSettings };
