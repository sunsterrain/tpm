import { type FieldProps, Field } from "../../shared/ui/Field.tsx";

import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { createNewPlugin } from "./pluginDefinitions.ts";
import { useInstalledPlugins } from "./useInstalledPlugins.ts";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { PluginImportDialog } from "./PluginImportDialog.tsx";
import { PluginEditor } from "./PluginEditor.tsx";
import { PluginManager } from "./PluginManager.tsx";
import { SharePluginPanel } from "./SharePluginPanel.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";

function Plugins({
  onOpenManageSharedLinks,
  onLoginCloudSync,
}: {
  onOpenManageSharedLinks?: () => void;
  onLoginCloudSync?: ((...args: any[]) => void) | null | undefined;
}) {
  const [sharedPluginID, setSharedPluginID] = useState("");
  const [plugin, setPlugin] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [newPlugin, setNewPlugin] = useState<ReturnType<typeof createNewPlugin> | null>(null);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const { allPlugins, chatPlugins } = useAvailablePlugins();
  const [isImportUrlOpen, setIsImportUrlOpen] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const showPluginsStore =
    !chatRuntimeContext?.serverHostConfig.managed ||
    chatRuntimeContext?.serverHostConfig.allowUserAPIKey;
  return (
    <div className="px-6 py-6 overflow-y-auto h-screen sm:overflow-hidden sm:flex sm:flex-col">
      <PluginImportDialog
        open={!!sharedPluginID}
        setOpen={() => {
          setSharedPluginID("");
        }}
        sharedPluginID={sharedPluginID}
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
          setNewPlugin(createNewPlugin());
        }}
        onImportPlugin={() => {
          setIsImportUrlOpen(true);
        }}
        onLoginCloudSync={onLoginCloudSync}
      />
      <AppDialog
        data-element-id="plugins-share-dialog"
        size="lg"
        open={!!plugin}
        setOpen={() => setPlugin(null)}
      >
        <SharePluginPanel
          plugin={plugin}
          onOpenManageSharedLinks={() => {
            onOpenManageSharedLinks!();
            setPlugin(null);
          }}
          showManageSharedLinks={!!onOpenManageSharedLinks}
        />
      </AppDialog>
      <AppDialog
        data-element-id="plugins-create-dialog"
        size="7xl"
        open={isOpen}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {newPlugin ? (
          <PluginEditor
            plugin={newPlugin}
            onCanceled={() => {
              setIsOpen(false);
              setNewPlugin(null);
            }}
            onSaved={(event) => {
              setInstalledPlugins((previousInstalledPlugins) =>
                [...previousInstalledPlugins, event].filter(
                  (item, index, list) =>
                    index === list.findIndex((otherPlugin) => otherPlugin.uuid === item.uuid),
                ),
              );
              setIsOpen(false);
              setNewPlugin(null);
            }}
            showTypingMindCustomAds={true}
            key={newPlugin.uuid}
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
          <div className="my-4 text-center text-gray-500 hidden sm:block">
            <Trans id="Import a plugin via URL:" />
          </div>
          <form
            className="flex flex-col my-4 items-center justify-center gap-2"
            data-element-id="plugins-import-url-form"
            onSubmit={(event) => {
              event.preventDefault();
              const targetUrlValue = event.target.url.value;
              const [match, sharedID, legacyID] =
                PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.exec(targetUrlValue)!;
              setSharedPluginID(sharedID || legacyID);
              setIsImportUrlOpen(false);
            }}
          >
            <PluginUrlInput
              data-element-id="plugin-url-input"
              type="text"
              name="url"
              required={true}
              pattern={PluginImportAndValidation.SHARED_PLUGIN_LINK_REGEX.source}
              placeholder={i18n._("Enter the plugin URL")}
            />
            <div className="text-center">
              <ActionButton
                data-element-id="continue-import-plugin-button"
                className="gap-2 whitespace-nowrap"
                padding="cozy"
              >
                <Trans id="Continue" />
              </ActionButton>
            </div>
          </form>
        </div>
      </AppDialog>
    </div>
  );
}

export const PluginsApi = {
  default: Plugins,
};

function PluginUrlInput(props: FieldProps) {
  return (
    <Field
      className="border border-gray-300 dark:border-gray-500 rounded-lg px-4 w-full text-sm dark:bg-zinc-800 py-2 dark:focus:border-blue-500 focus:border-blue-500"
      layout="none"
      {...props}
    />
  );
}
