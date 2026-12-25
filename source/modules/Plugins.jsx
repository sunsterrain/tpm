import { SearchInput } from "./ui/SearchInput.jsx";
import { joinClassNames } from "./ui/joinClassNames.jsx";
import { ThemedBadge } from "./ui/ThemedBadge.jsx";
import { LabeledCheckbox } from "./ui/LabeledCheckbox.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import "./ui/ConfirmationButton.jsx";
import { useState } from "react";
import "./icons/LoadingSpinner.jsx";
import "./ui/ThemedButton.jsx";
import "./icons/ArrowRightIcon.jsx";
import "./ui/PrefixedSelect.jsx";
import "./ui/StyledTextarea.jsx";
import "./ui/StyledTextInput.jsx";
import "./ui/AccountFormStyles.jsx";
import "./i18n/ApiErrorTranslations.jsx";
import PluginImportAndValidation from "./plugins/PluginImportAndValidation.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import "./ui/DebouncedValueHook.jsx";
import "fast-json-stable-stringify";
import "./icons/CheckIcon.jsx";
import "./icons/CloseIcon.jsx";
import { createNewPlugin, isSkillPlugin } from "./ChatUtilities.jsx";
import "react-hot-toast";
import "./icons/ChevronRightIcon.jsx";
import "./icons/ChevronUpIcon.jsx";
import "./icons/TrashIcon.jsx";
import "./ui/InteractionHooks.jsx";
import { PLUGIN_PERMISSION_OPTIONS } from "./state/ApplicationConstants.jsx";
import "./plugins/McpConnectorSettings.jsx";
import "./plugins/PluginUserSettingsForm.jsx";
import { createPersistedState } from "./LocalState.jsx";
import "./chat/EmbeddedChat.jsx";
import "./Toolbox.jsx";
import "./plugins/PluginSettingTranslations.jsx";
import "./icons/OpenBookIcon.jsx";
import "./icons/OverlappingSquaresIcon.jsx";
import { PlusIcon } from "./ChatStorage.jsx";
import "./ui/TabBar.jsx";
import "./attachments/ImageUploader.jsx";
import "./plugins/PluginIcon.jsx";
import "@headlessui/react";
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
import BuiltInPluginCatalog from "./data/BuiltInPluginCatalog.jsx";
import "./plugins/PluginOAuthCredentialsForm.jsx";
import "./icons/ImportIcon.jsx";
import "./Session.jsx";
import { useInstalledPlugins } from "./plugins/InstalledPluginsHook.jsx";
import "./ui/MountEffectHook.jsx";
import { useAvailablePlugins } from "./agents/SkillArchiveUtilities.jsx";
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
import "lodash";
import "./Highlight.jsx";
import "./chat/PublicShareLinkPanel.jsx";
const httpMethodOptions = ["GET", "POST", "PUT", "DELETE", "PATCH"].map(
  (item) => ({
    value: item,
    label: item,
  }),
);
const requestBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "form-data",
    label: "FormData",
  },
];
const responseTransformOptions = [
  {
    value: "jmes",
    label: {
      id: "V32Sm1" /* JMESPath Transform */,
    },
  },
  {
    value: "handlebars",
    label: {
      id: "uiSVe4" /* Handlebars.js Template */,
    },
  },
];
import "./PluginsParts/PluginsActionVariablesDocsLink.jsx";
import "./PluginsParts/PluginsGithubImportForm.jsx";
import "./PluginsParts/PluginsJsonDocsLink.jsx";
import "./PluginsParts/ParserOverridingErrorMessageView.jsx";
const MCP_CONFIG_EXAMPLE = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server"]
    }
  }
}`;
import "./PluginsParts/PluginsMcpConfigExampleButton.jsx";
const pluginFunctionTypeOptions = [
  {
    value: "javascript",
    label: "JavaScript Code",
    labelMsg: {
      id: "4Esz3l" /* JavaScript Code */,
    },
  },
  {
    value: "http",
    label: "HTTP Action",
    labelMsg: {
      id: "qvRppp" /* HTTP Action */,
    },
  },
  {
    value: "mcp",
    label: "Model Context Protocol",
  },
];
import "./PluginsParts/PluginFunctions.jsx";
const oauthBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "urlencoded",
    labelMsg: {
      id: "laM5OG" /* URL encoded */,
    },
  },
];
import "./PluginsParts/PluginsOauthDocsLink.jsx";
function PluginsPermissionCheckboxView({
  permissions,
  setPermissions,
  disabled,
}) {
  if (PLUGIN_PERMISSION_OPTIONS.length === 0) return null;
  return (
    <Stack space="4">
      {PLUGIN_PERMISSION_OPTIONS.map((item) => (
        <LabeledCheckbox
          data-element-id="plugins-permission-checkbox"
          data-element-key={item.id}
          checked={(permissions || []).includes(item.id)}
          onChange={() => {
            let id;
            id = item.id;
            if ((permissions || []).includes(id)) {
              setPermissions(
                (permissions || []).filter((permission) => permission !== id),
              );
            } else {
              setPermissions([...(permissions || []), id]);
            }
          }}
          disabled={disabled}
          containerClassName="items-start"
          labelClassName="text-sm"
          label={
            <InlineRow gap="2" className="flex-wrap">
              <span>{item.label}</span>
              <ThemedBadge
                theme="default-light"
                className="font-mono dark:bg-white/10 dark:text-white"
              >
                {item.id}
              </ThemedBadge>
            </InlineRow>
          }
          description={item.description}
          key={item.id}
        />
      ))}
    </Stack>
  );
}
const useCachedPluginPreviewSettings = createPersistedState(
  "useCachedPluginPreviewSettings",
);
import "./PluginsParts/PluginsPreviewSettingsButton.jsx";
const authTypeOptions = [
  {
    value: "AUTH_TYPE_NONE",
    label: "None",
    labelMsg: {
      id: "EdQY6l" /* None */,
    },
  },
  {
    value: "AUTH_TYPE_API_KEY",
    label: "API Key",
    labelMsg: {
      id: "yRnk5W" /* API Key */,
    },
  },
  {
    value: "AUTH_TYPE_OAUTH",
    label: "OAuth 2.0",
  },
];
class PluginValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "PluginValidationError";
  }
}
import { PluginEditor } from "./PluginsParts/PluginEditor.jsx";
import "./PluginsParts/McpConnectionForm.jsx";
function PluginsView({
  children,
  onClick,
  disabled = false,
  "data-element-id": elementID = "store-add-card-button",
}) {
  return (
    <Button
      data-element-id={elementID}
      type="button"
      onClick={onClick}
      disabled={disabled}
      layout="rowCenter"
      tone="bodyLight"
      rounded="xl"
      weight="semibold"
      gap="3"
      fullWidth
      transition="colors"
      scale="sm"
      padding="card"
      align="start"
      border
      fadedWhenDisabled
      blockedWhenDisabled
      outlineColor="blue"
      className="min-h-24 border-dashed border-slate-300 enabled:hover:bg-slate-900/10 dark:border-slate-600 dark:enabled:hover:bg-white/20"
    >
      <PlusIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </Button>
  );
}
function LeadingHiddenView({ title, leading, children, hidden = false }) {
  if (!hidden && (title || leading || children)) {
    return (
      <Column
        justify="between"
        gap="4"
        noShrink
        className={joinClassNames(
          "lg:flex-row lg:items-center",
          leading
            ? "lg:border-b lg:border-slate-200 lg:dark:border-white/20 mb-6"
            : "pb-6",
        )}
      >
        {title ? (
          <Heading nowrap scale="xl2" weight="semibold">
            {title}
          </Heading>
        ) : null}
        {leading}
        {children ? (
          <WrappingRow
            align="center"
            gap="2"
            fullWidth
            className={joinClassNames(
              "md:flex-nowrap",
              leading ? "md:justify-end" : "justify-between",
              title ? "md:w-fit" : "",
            )}
          >
            {children}
          </WrappingRow>
        ) : null}
      </Column>
    );
  }
  return null;
}
function SearchExpandButtonView({
  value: searchText,
  placeholder,
  onBlur,
  ...rest
}) {
  const { _ } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const restEntry =
    rest["aria-label"] ||
    placeholder ||
    _({
      id: "A1taO8" /* Search */,
    });
  return isExpanded || searchText ? (
    <SearchInput
      {...rest}
      value={searchText}
      placeholder={placeholder}
      autoFocus={true}
      onBlur={(event) => {
        onBlur?.(event);
        if (!event.currentTarget.value) {
          setIsExpanded(false);
        }
      }}
    />
  ) : (
    <Button
      type="button"
      data-element-id="search-expand-button"
      onClick={() => setIsExpanded(true)}
      aria-label={restEntry}
      aria-expanded={false}
      data-tooltip-id="global"
      data-tooltip-content={restEntry}
      layout="rowCenter"
      tone="body"
      hoverFill="glassSoft"
      rounded="xl"
      transition="colors"
      noShrink
      h="11"
      w="11"
      outlineColor="blue"
    >
      <SearchIcon className="h-5 w-5" aria-hidden="true" />
    </Button>
  );
}
const getPluginIconUrl = (plugin) => {
  if (plugin.iconUrl) return plugin.iconUrl;
  if (plugin.author?.url) {
    try {
      const uRL = new URL(plugin.author.url);
      return `https://www.google.com/s2/favicons?domain=${uRL.hostname}&sz=64`;
    } catch (error) {}
  }
  return null;
};
import "./PluginsParts/McpStore.jsx";
import "./PluginsParts/SkillsStoreItem.jsx";
const skillCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && isSkillPlugin(item),
);
import "./PluginsParts/SkillsStoreSelectMultipleButton.jsx";
import "./PluginsParts/PluginsListItem.jsx";
import "./PluginsParts/SplitButtonMenuButton.jsx";
const pluginCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && !isSkillPlugin(item),
);
import "./PluginsParts/PluginsStoreSelectMultipleButton.jsx";
const useEnabledPluginsMap = createPersistedState("useEnabledPluginsMap");
const useDeletedPluginIDs = createPersistedState("useDeletedPluginIDs");
const useUserPluginSettings = createPersistedState("useUserPluginSettings");
import { PluginManager } from "./PluginsParts/PluginManager.jsx";
import "./PluginsParts/PluginsShareJsonCopyButton.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
import { PluginsShareLinkButton } from "./PluginsParts/PluginsShareLinkButton.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Column } from "./components/ui/Column.jsx";
import { WrappingRow } from "./components/ui/WrappingRow.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { InlineRow } from "./components/ui/InlineRow.jsx";
import { ActionButton } from "./components/ui/ActionButton.jsx";
import { Box } from "./components/ui/Box.jsx";
import { Button } from "./components/ui/Button.jsx";
import { Field } from "./components/ui/Field.jsx";
function Plugins({ onOpenManageSharedLinks, onLoginCloudSync }) {
  const [id, setId] = useState("");
  const [plugin, setPlugin] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [plugin2, setPlugin2] = useState(null);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { allPlugins, chatPlugins } = useAvailablePlugins();
  const [isOpen2, setIsOpen2] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const showPluginsStore =
    !chatRuntimeContext?.serverHostConfig.managed ||
    chatRuntimeContext?.serverHostConfig.allowUserAPIKey;
  return (
    <Box
      px="6"
      py="6"
      overflow="yAuto"
      className="h-screen sm:overflow-hidden sm:flex sm:flex-col"
    >
      <PluginImportDialog
        open={!!id}
        setOpen={() => {
          setId("");
        }}
        id={id}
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
        <PluginsShareLinkButton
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
              setInstalledPlugins((previousInstalledPlugins) =>
                [...previousInstalledPlugins, event].filter(
                  (item, index, list) =>
                    index ===
                    list.findIndex(
                      (otherPlugin) => otherPlugin.uuid === item.uuid,
                    ),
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
            tone="captionGray"
            hidden
            extraClassName="sm:block"
          >
            <Trans id="m5Z2VD" /* Import a plugin via URL: */ />
          </Stack>
          <Column
            as="form"
            data-element-id="plugins-import-url-form"
            onSubmit={(event) => {
              event.preventDefault();
              const targetUrlValue = event.target.url.value;
              const [match, sharedID, legacyID] =
                PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.exec(
                  targetUrlValue,
                );
              setId(sharedID || legacyID);
              setIsOpen2(false);
            }}
            my="4"
            align="center"
            justify="center"
            gap="2"
          >
            <Field
              data-element-id="plugin-url-input"
              type="text"
              name="url"
              required={true}
              pattern={
                PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.source
              }
              placeholder={i18n._({
                id: "16o4lC" /* Enter the plugin URL */,
              })}
              line="gray"
              rounded="lg"
              layout="none"
              padding="x4"
              fullWidth
              text="sm"
              fill="zincDeepDark"
              py="2"
              focusLineDark="blue"
              className="focus:border-blue-500"
            />
            <Stack textAlign="center">
              <ActionButton
                data-element-id="continue-import-plugin-button"
                gap="2"
                padding="cozy"
                wrap="nowrap"
              >
                <Trans id="xGVfLh" /* Continue */ />
              </ActionButton>
            </Stack>
          </Column>
        </div>
      </AppDialog>
    </Box>
  );
}
const PluginsApi = {
  default: Plugins,
};
export { PluginsApi };
export {
  httpMethodOptions,
  requestBodyFormatOptions,
  responseTransformOptions,
  MCP_CONFIG_EXAMPLE,
  pluginFunctionTypeOptions,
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
  pluginCatalog,
  useEnabledPluginsMap,
  useDeletedPluginIDs,
  useUserPluginSettings,
  messageFWsBTs,
};
