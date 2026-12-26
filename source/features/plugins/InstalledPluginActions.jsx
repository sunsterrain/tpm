import { tooltip } from "../../shared/ui/tooltip.ts";
import { Row } from "../../shared/ui/Row.jsx";
import { isSkillPlugin } from "../agents/skills.ts";
import { PluginToolbarButton } from "./ui/PluginToolbarButton.jsx";
import { i18n } from "@lingui/core";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { Trans } from "@lingui/react";

export function InstalledPluginActions({
  plugin,
  onShare,
  setIsEditMode,
  isBulkUpdating,
  handleConfirmed,
}) {
  return (
    <Row ms="auto" justify="end" gap="2">
      {plugin.system || plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
        <PluginToolbarButton
          data-element-id="plugins-manager-share-button"
          aria-label={i18n._({
            id: "xy569a" /* Share {0} */,
            values: {
              0: plugin.title,
            },
          })}
          onClick={() => {
            onShare(plugin);
          }}
          {...tooltip(
            i18n._({
              id: "CB-kHM" /* Share plugin */,
            }),
          )}
        >
          <ShareNodesIcon className="w-5 h-5" />
        </PluginToolbarButton>
      )}
      {plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
        <PluginToolbarButton
          data-element-id="plugins-manager-edit-button"
          onClick={() => setIsEditMode(true)}
          {...tooltip(
            i18n._({
              id: "CL5Gfb" /* Edit plugin */,
            }),
          )}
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
                <Trans id="Aqw8Kb" /* Sure? */ />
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
            <Trans id="fo0VXg" /* Uninstall */ />
          </ThemedButton>
        </ConfirmationButton>
      )}
    </Row>
  );
}
