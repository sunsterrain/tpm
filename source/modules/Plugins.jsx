import { SearchInput } from "./ui/SearchInput.jsx";
import { JoinClassNames } from "./ui/JoinClassNames.jsx";
import { ThemedBadge } from "./ui/ThemedBadge.jsx";
import { LabeledCheckbox } from "./ui/LabeledCheckbox.jsx";
import "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import "./ui/ConfirmationButton.jsx";
import * as React from "react";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/ArrowRightIcon.jsx";
import { PrefixedSelectApi as PrefixedSelectApiImport } from "./ui/PrefixedSelect.jsx";
import "./ui/StyledTextarea.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import "./i18n/ApiErrorTranslations.jsx";
import PluginImportAndValidation from "./plugins/PluginImportAndValidation.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import "./ui/DebouncedValueHook.jsx";
import "fast-json-stable-stringify";
import "./icons/CheckIcon.jsx";
import "./icons/CloseIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { createNewPlugin } from "./ChatUtilities.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"],
};
import "./icons/ChevronRightIcon.jsx";
import "./icons/ChevronUpIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./ui/InteractionHooks.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { PLUGIN_PERMISSION_OPTIONS } from "./state/ApplicationConstants.jsx";
import "./plugins/McpConnectorSettings.jsx";
import "./plugins/PluginUserSettingsForm.jsx";
import { LocalState } from "./LocalState.jsx";
import "./chat/EmbeddedChat.jsx";
import "./Toolbox.jsx";
import "./plugins/PluginSettingTranslations.jsx";
import "./icons/OpenBookIcon.jsx";
import "./icons/OverlappingSquaresIcon.jsx";
import { PlusIcon } from "./ChatStorage.jsx";
import "./ui/TabBar.jsx";
import "./attachments/ImageUploader.jsx";
import "./plugins/PluginIcon.jsx";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  l: HeadlessuiReactPackage["Disclosure"],
  b: HeadlessuiReactPackage["DisclosureButton"],
  B: HeadlessuiReactPackage["DisclosurePanel"],
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  k: HeadlessuiReactPackage2["Menu"],
  b: HeadlessuiReactPackage2["MenuButton"],
  d: HeadlessuiReactPackage2["MenuItem"],
  e: HeadlessuiReactPackage2["MenuItems"],
};
import "./agents/SkillArchiveUploader.jsx";
import "./account/FeatureUpgradeNotice.jsx";
import "./ui/CopyContentButton.jsx";
import "./ui/SecretInput.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./ui/ConfigurableToggleSwitch.jsx";
import "./icons/ChecklistIcon.jsx";
import { SearchIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import "./data/McpIntegrationCatalog.jsx";
import "./plugins/PluginDetailsAndSettings.jsx";
import "./agents/SkillResourcesTree.jsx";
import { BuiltInPluginCatalogApi as BuiltInPluginCatalogApiImport } from "./data/BuiltInPluginCatalog.jsx";
import BuiltInPluginCatalog from "./data/BuiltInPluginCatalog.jsx";
import { ChatUtilitiesSection1 as ChatUtilitiesSection1Import } from "./ChatUtilities.jsx";
import { isSkillPlugin } from "./ChatUtilities.jsx";
import "./plugins/PluginOAuthCredentialsForm.jsx";
import "./icons/ImportIcon.jsx";
import "./Session.jsx";
import { InstalledPluginsHook } from "./plugins/InstalledPluginsHook.jsx";
import "./ui/MountEffectHook.jsx";
import { SkillArchiveUtilities } from "./agents/SkillArchiveUtilities.jsx";
import "./plugins/UserMcpConnectionsHook.jsx";
import "./ui/SidebarIconButton.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./icons/ProhibitedAndGridIcons.jsx";
import "./icons/MoreVerticalIcon.jsx";
import "./icons/SparkleHexagonIcon.jsx";
import "./icons/ModelContextProtocolIcon.jsx";
import "./icons/EditPencilIcon.jsx";
import "./ModelResponse.jsx";
import { AppDialog } from "./Dialog.jsx";
import { PluginImportDialog } from "./plugins/PluginImportDialog.jsx";
import "./agents/DynamicContextEndpointEditor.jsx";
import "./icons/ReactIconsLargeSolidPack.jsx";
import * as LodashImport from "lodash";
import * as HighlightPackage from "./Highlight.jsx";
const HighlightImport = {
  U: HighlightPackage["Highlight"],
  g: HighlightPackage["languages"],
};
import "./chat/PublicShareLinkPanel.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"],
};
let PluginsApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var PrefixedSelectApi = PrefixedSelectApiImport;
let httpMethodOptions = ["GET", "POST", "PUT", "DELETE", "PATCH"].map(
  (item) => ({
    value: item,
    label: item,
  }),
);
let requestBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "form-data",
    label: "FormData",
  },
];
let responseTransformOptions = [
  {
    value: "jmes",
    label: {
      id: "V32Sm1",
    },
  },
  {
    value: "handlebars",
    label: {
      id: "uiSVe4",
    },
  },
];
import "./PluginsParts/PluginsActionVariablesDocsLinkView.jsx";
import "./PluginsParts/PluginsGithubImportFormView.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
import "./PluginsParts/PluginsJsonDocsLinkView.jsx";
import "./PluginsParts/ParserOverridingErrorMessageView.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let MCP_CONFIG_EXAMPLE = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server"]
    }
  }
}`;
import "./PluginsParts/PluginsMcpConfigExampleButtonView.jsx";
var ReactHotToast = ReactHotToastImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let pluginFunctionTypeOptions = [
  {
    value: "javascript",
    label: "JavaScript Code",
    labelMsg: {
      id: "4Esz3l",
    },
  },
  {
    value: "http",
    label: "HTTP Action",
    labelMsg: {
      id: "qvRppp",
    },
  },
  {
    value: "mcp",
    label: "Model Context Protocol",
  },
];
import "./PluginsParts/PluginFunctions.jsx";
let oauthBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "urlencoded",
    labelMsg: {
      id: "laM5OG",
    },
  },
];
import "./PluginsParts/PluginsOauthDocsLinkView.jsx";
function PluginsPermissionCheckboxView({
  permissions,
  setPermissions,
  disabled,
}) {
  return PLUGIN_PERMISSION_OPTIONS.length === 0 ? null : (
    <Stack space="4">
      {PLUGIN_PERMISSION_OPTIONS.map((item) => (
        <LabeledCheckbox
          data-element-id="plugins-permission-checkbox"
          data-element-key={item.id}
          checked={(permissions || []).includes(item.id)}
          onChange={() => {
            var id;
            id = item.id;
            return void ((permissions || []).includes(id)
              ? setPermissions(
                  (permissions || []).filter((item2) => item2 !== id),
                )
              : setPermissions([...(permissions || []), id]));
          }}
          disabled={disabled}
          containerClassName="items-start"
          labelClassName="text-sm"
          label={
            <Text layout="row" gap="2" className="flex-wrap">
              <span>{item.label}</span>
              <ThemedBadge
                theme="default-light"
                className="font-mono dark:bg-white/10 dark:text-white"
              >
                {item.id}
              </ThemedBadge>
            </Text>
          }
          description={item.description}
          key={item.id}
        />
      ))}
    </Stack>
  );
}
let useCachedPluginPreviewSettings = LocalState(
  "useCachedPluginPreviewSettings",
);
import "./PluginsParts/PluginsPreviewSettingsButtonView.jsx";
let authTypeOptions = [
  {
    value: "AUTH_TYPE_NONE",
    label: "None",
    labelMsg: {
      id: "EdQY6l",
    },
  },
  {
    value: "AUTH_TYPE_API_KEY",
    label: "API Key",
    labelMsg: {
      id: "yRnk5W",
    },
  },
  {
    value: "AUTH_TYPE_OAUTH",
    label: "OAuth 2.0",
  },
];
class PluginValidationError extends Error {
  constructor(value) {
    super(value);
    this.name = "PluginValidationError";
  }
}
import { PluginEditor } from "./PluginsParts/PluginEditor.jsx";
var HeadlessuiReact = HeadlessuiReactImport;
var HeadlessuiReact2 = HeadlessuiReactImport2;
import "./PluginsParts/McpConnectionForm.jsx";
function PluginsView({
  children,
  onClick,
  disabled = false,
  "data-element-id": value = "store-add-card-button",
}) {
  return (
    <button
      data-element-id={value}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex min-h-24 w-full items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 p-4 text-start text-sm font-semibold text-slate-600 transition-colors enabled:hover:bg-slate-900/10 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-blue-600 dark:border-slate-600 dark:text-slate-300 dark:enabled:hover:bg-white/20"
    >
      <PlusIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}
function LeadingHiddenView({ title, leading, children, hidden = false }) {
  return !hidden && (title || leading || children) ? (
    <Stack
      layout="column"
      justify="between"
      gap="4"
      noShrink
      className={JoinClassNames(
        "lg:flex-row lg:items-center",
        leading
          ? "lg:border-b lg:border-slate-200 lg:dark:border-white/20 mb-6"
          : "pb-6",
      )}
    >
      {title ? (
        <Text as="h2" nowrap scale="xl2" weight="semibold">
          {title}
        </Text>
      ) : null}
      {leading}
      {children ? (
        <Stack
          layout="wrap"
          align="center"
          gap="2"
          fullWidth
          className={JoinClassNames(
            "md:flex-nowrap",
            leading ? "md:justify-end" : "justify-between",
            title ? "md:w-fit" : "",
          )}
        >
          {children}
        </Stack>
      ) : null}
    </Stack>
  ) : null;
}
function SearchExpandButtonView({ value, placeholder, onBlur, ...rest }) {
  let { _: _ } = (0, LinguiReact.z)(),
    [flag, setFlag] = React.useState(false),
    restEntry =
      rest["aria-label"] ||
      placeholder ||
      _({
        id: "A1taO8",
      });
  return flag || value ? (
    <SearchInput
      {...rest}
      value={value}
      placeholder={placeholder}
      autoFocus={true}
      onBlur={(event) => {
        onBlur?.(event);
        event.currentTarget.value || setFlag(false);
      }}
    />
  ) : (
    <button
      type="button"
      data-element-id="search-expand-button"
      onClick={() => setFlag(true)}
      aria-label={restEntry}
      aria-expanded={false}
      data-tooltip-id="global"
      data-tooltip-content={restEntry}
      className="h-11 w-11 shrink-0 flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-900/10 dark:hover:bg-white/10 focus-visible:outline-blue-600 transition-colors"
    >
      <SearchIcon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
let getPluginIconUrl = (value) => {
  if (value.iconUrl) return value.iconUrl;
  if (value.author?.url)
    try {
      let uRL = new URL(value.author.url);
      return `https://www.google.com/s2/favicons?domain=${uRL.hostname}&sz=64`;
    } catch (error) {}
  return null;
};
import "./PluginsParts/McpStore.jsx";
import "./PluginsParts/SkillsStoreItemView.jsx";
var BuiltInPluginCatalogApi = BuiltInPluginCatalogApiImport;
var ChatUtilitiesSection1 = ChatUtilitiesSection1Import;
let skillCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && isSkillPlugin(item),
);
import "./PluginsParts/SkillsStoreSelectMultipleButtonView.jsx";
import "./PluginsParts/PluginsListItemView.jsx";
import "./PluginsParts/SplitButtonMenuButtonView.jsx";
let pluginCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && !isSkillPlugin(item),
);
import "./PluginsParts/PluginsStoreSelectMultipleButtonView.jsx";
let useEnabledPluginsMap = LocalState("useEnabledPluginsMap");
let useDeletedPluginIDs = LocalState("useDeletedPluginIDs");
let useUserPluginSettings = LocalState("useUserPluginSettings");
import { PluginManager } from "./PluginsParts/PluginManager.jsx";
LodashImport;
var Highlight = HighlightImport;
import "./PluginsParts/PluginsShareJsonCopyButtonView.jsx";
var JsCookie = JsCookieImport;
let messageFWsBTs = {
  id: "fWsBTs",
};
import { PluginsShareLinkButtonView } from "./PluginsParts/PluginsShareLinkButtonView.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Button } from "./components/ui/Button.jsx";
function Plugins({ onOpenManageSharedLinks, onLoginCloudSync }) {
  let [text, setText] = React.useState(""),
    [plugin, setPlugin] = React.useState(null),
    [isOpen, setIsOpen] = React.useState(false),
    [plugin2, setPlugin2] = React.useState(null),
    [value2, callback] = InstalledPluginsHook(null),
    { allPlugins, chatPlugins } = SkillArchiveUtilities(),
    [isOpen2, setIsOpen2] = React.useState(false),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig || {},
    showPluginsStore =
      !chatRuntimeContext?.serverHostConfig.managed ||
      chatRuntimeContext?.serverHostConfig.allowUserAPIKey;
  return (
    <div className="px-6 py-6 h-screen overflow-y-auto sm:overflow-hidden sm:flex sm:flex-col">
      <PluginImportDialog
        open={!!text}
        setOpen={() => {
          setText("");
        }}
        id={text}
        chatPlugins={chatPlugins}
      />
      <PluginManager
        showPluginsStore={showPluginsStore}
        onShare={(event) => {
          setPlugin(event);
        }}
        chatPlugins={chatPlugins}
        onCreatePlugin={() => {
          setIsOpen(true);
          setPlugin2(createNewPlugin());
        }}
        onImportPlugin={() => {
          setIsOpen2(true);
        }}
        onLoginCloudSync={onLoginCloudSync}
      />
      <AppDialog
        data-element-id="plugins-share-dialog"
        wide={true}
        open={!!plugin}
        setOpen={() => setPlugin(null)}
      >
        <PluginsShareLinkButtonView
          plugin={plugin}
          onOpenManageSharedLinks={() => {
            onOpenManageSharedLinks();
            setPlugin(null);
          }}
          showManageSharedLinks={!!onOpenManageSharedLinks}
        />
      </AppDialog>
      <AppDialog
        data-element-id="plugins-create-dialog"
        max3={true}
        open={isOpen}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {plugin2 ? (
          <PluginEditor
            plugin={plugin2}
            onCanceled={() => {
              setIsOpen(false);
              setPlugin2(null);
            }}
            onSaved={(event) => {
              callback((items) =>
                [...items, event].filter(
                  (item, index, list) =>
                    index ===
                    list.findIndex((item2) => item2.uuid === item.uuid),
                ),
              );
              setIsOpen(false);
              setPlugin2(null);
            }}
            showTypingMindCustomAds={true}
            key={plugin2.uuid}
          />
        ) : null}
      </AppDialog>
      <AppDialog
        data-element-id="plugins-import-url-dialog"
        open={isOpen2}
        setOpen={() => setIsOpen2(false)}
        showCloseButton={false}
      >
        <div>
          <Stack
            my="4"
            textAlign="center"
            className="text-gray-500"
            hidden
            extraClassName="sm:block"
          >
            <LinguiReact.O id="m5Z2VD" />
          </Stack>
          <Stack
            as="form"
            data-element-id="plugins-import-url-form"
            onSubmit={(event) => {
              event.preventDefault();
              let value = event.target.url.value,
                [value3, value4, value5] =
                  PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.exec(
                    value,
                  );
              setText(value4 || value5);
              setIsOpen2(false);
            }}
            my="4"
            layout="column"
            align="center"
            justify="center"
            gap="2"
          >
            <input
              data-element-id="plugin-url-input"
              type="text"
              name="url"
              required={true}
              pattern={
                PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.source
              }
              placeholder={LinguiCore.f._({
                id: "16o4lC",
              })}
              className="w-full text-sm border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 dark:bg-zinc-800"
            />
            <Stack textAlign="center">
              <Button
                data-element-id="continue-import-plugin-button"
                variant="primary"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="cozy"
                wrap="nowrap"
              >
                <LinguiReact.O id="xGVfLh" />
              </Button>
            </Stack>
          </Stack>
        </div>
      </AppDialog>
    </div>
  );
}
PluginsApi = {
  default: Plugins,
};
export { PluginsApi };
export {
  LinguiReact,
  PrefixedSelectApi,
  httpMethodOptions,
  requestBodyFormatOptions,
  responseTransformOptions,
  LoadingSpinnerApi,
  ChatRuntimeContextApi,
  ChatUtilitiesApi,
  MCP_CONFIG_EXAMPLE,
  pluginFunctionTypeOptions,
  ReactHotToast,
  UuidUtilitiesApi,
  oauthBodyFormatOptions,
  useCachedPluginPreviewSettings,
  authTypeOptions,
  PluginValidationError,
  PluginsPermissionCheckboxView,
  getPluginIconUrl,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
  skillCatalog,
  HeadlessuiReact2,
  pluginCatalog,
  useEnabledPluginsMap,
  useDeletedPluginIDs,
  useUserPluginSettings,
  ChatUtilitiesSection1,
  BuiltInPluginCatalogApi,
  LinguiCore,
  HeadlessuiReact,
  Highlight,
  JsCookie,
  messageFWsBTs,
};
