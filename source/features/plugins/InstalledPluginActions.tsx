import { tooltip } from "../../shared/ui/tooltip.ts";

import { isSkillPlugin } from "../agents/skills.ts";
import { PluginToolbarButton } from "./ui/PluginToolbarButton.tsx";
import { i18n } from "@lingui/core";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.tsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { Trans } from "@lingui/react";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface InstalledPluginActionsProps {
  plugin: Plugin;
  onShare: (event: Plugin) => void;
  setIsEditMode: Dispatch<SetStateAction<boolean>>;
  isBulkUpdating: boolean;
  handleConfirmed: () => Promise<void>;
}

export function InstalledPluginActions({
  plugin,
  onShare,
  setIsEditMode,
  isBulkUpdating,
  handleConfirmed,
}: InstalledPluginActionsProps) {
  return (
    <div className="flex items-center ms-auto justify-end gap-2">
      {plugin.system || plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
        <PluginToolbarButton
          data-element-id="plugins-manager-share-button"
          aria-label={i18n._("Share {0}", {
            0: plugin.title,
          })}
          onClick={() => {
            onShare(plugin);
          }}
          {...tooltip(i18n._("Share plugin"))}
        >
          <ShareNodesIcon className="w-5 h-5" />
        </PluginToolbarButton>
      )}
      {plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
        <PluginToolbarButton
          data-element-id="plugins-manager-edit-button"
          onClick={() => setIsEditMode(true)}
          {...tooltip(i18n._("Edit plugin"))}
        >
          <EditPencilIcon className="w-5 h-5" />
        </PluginToolbarButton>
      )}
      {plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" || isBulkUpdating ? null : (
        <ConfirmationButton
          data-element-id="plugins-manager-uninstall-button"
          as="div"
          onConfirmed={handleConfirmed}
          confirmText={() => (
            <ThemedButton
              data-element-id="plugins-manager-uninstall-confirm-button"
              as="span"
              size="size10"
              theme="red"
            >
              <TrashIcon className="w-5 h-5" />
              <span className="hover:underline">
                <Trans id="Sure?" />
              </span>
            </ThemedButton>
          )}
        >
          <ThemedButton
            icon={<TrashIcon className="w-5 h-5" />}
            data-element-id="plugins-manager-uninstall-initial-button"
            as="span"
            size="size10"
            theme="red"
          >
            <Trans id="Uninstall" />
          </ThemedButton>
        </ConfirmationButton>
      )}
    </div>
  );
}
