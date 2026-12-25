import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { createNewPlugin } from "./pluginDefinitions.js";
import { useInstalledPlugins } from "./useInstalledPlugins.js";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { PluginImportDialog } from "./PluginImportDialog.jsx";
import { PluginEditor } from "./PluginEditor.jsx";
import { PluginManager } from "./PluginManager.jsx";
import { PluginsShareLinkButton } from "./PluginsShareLinkButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import {
  ImportAPluginViaUrlCard,
  ImportAPluginViaUrlSection,
  PluginUrlInput,
  PluginsImportUrlFormColumn,
} from "./PluginsElements.jsx";

function Plugins({ onOpenManageSharedLinks, onLoginCloudSync }) {
  const [id, setId] = useState("");
  const [plugin, setPlugin] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [plugin2, setPlugin2] = useState(null);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { allPlugins, chatPlugins } = useAvailablePlugins();
  const [isImportUrlOpen, setIsImportUrlOpen] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const showPluginsStore =
    !chatRuntimeContext?.serverHostConfig.managed ||
    chatRuntimeContext?.serverHostConfig.allowUserAPIKey;
  return (
    <ImportAPluginViaUrlCard>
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
          setIsImportUrlOpen(true);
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
        sevenXlWide={true}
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
        open={isImportUrlOpen}
        setOpen={() => setIsImportUrlOpen(false)}
        showCloseButton={false}
      >
        <div>
          <ImportAPluginViaUrlSection>
            <Trans id="m5Z2VD" /* Import a plugin via URL: */ />
          </ImportAPluginViaUrlSection>
          <PluginsImportUrlFormColumn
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
              setIsImportUrlOpen(false);
            }}
          >
            <PluginUrlInput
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
          </PluginsImportUrlFormColumn>
        </div>
      </AppDialog>
    </ImportAPluginViaUrlCard>
  );
}

export const PluginsApi = {
  default: Plugins,
};

export {
  httpMethodOptions,
  requestBodyFormatOptions,
  responseTransformOptions,
  MCP_CONFIG_EXAMPLE,
  pluginFunctionTypeOptions,
  oauthBodyFormatOptions,
  authTypeOptions,
  PluginValidationError,
  getPluginIconUrl,
  skillCatalog,
  pluginCatalog,
} from "./pluginsHelpers.js";
export {
  PluginsPermissionCheckboxView,
  AddToStoreCardButton,
  StoreSectionHeader,
  ExpandingSearchInput,
} from "./PluginStoreElements.jsx";
export {
  useEnabledPluginsMap,
  useUserPluginSettings,
  useCachedPluginPreviewSettings,
  useDeletedPluginIDs,
} from "./pluginPreferences.js";
export { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
