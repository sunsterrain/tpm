import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";

import { PluginIcon } from "../plugins/PluginIcon.tsx";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type {
  READ_KB_DOCUMENT_PLUGIN,
  SEARCH_KB_PLUGIN,
} from "../../shared/constants/ApplicationConstants.ts";
import type { Plugin } from "../../shared/types";
import type { ATTACHMENTS_PLUGIN } from "../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../plugins/Toolbox.ts";
import type { MEMORY_PLUGIN } from "./MemoryCommandRuntime.ts";
import type { ReactNode } from "react";

interface AssignedPluginBadgeProps {
  assignedPlugin:
    | Plugin
    | typeof MEMORY_PLUGIN
    | typeof TOOLBOX_PLUGIN
    | typeof SEARCH_KB_PLUGIN
    | typeof READ_KB_DOCUMENT_PLUGIN
    | typeof ATTACHMENTS_PLUGIN
    | {
        id: string;
        uuid: string | null | undefined;
        title: ReactNode;
        emoji: any;
        iconURL: string | null | undefined;
      };
  unsupportedModelNames: string;
  available: boolean;
  label: ReactNode;
  tooltipID: string;
}

/** The name of an assigned plugin, with a warning when it can't be used. */
export function AssignedPluginBadge({
  assignedPlugin,
  unsupportedModelNames,
  available,
  label,
  tooltipID,
}: AssignedPluginBadgeProps) {
  return (
    <Box
      tone={available ? "strong" : "danger"}
      layout="row"
      align="center"
      gap="1"
      textSize="xs"
      weight="semibold"
      antialiased
      data-tooltip-id={tooltipID}
      tabIndex={available ? undefined : 0}
    >
      {available ? (
        <Text layout="row" box="4" justify="center">
          <PluginIcon plugin={assignedPlugin} />
        </Text>
      ) : (
        <WarningTriangleIcon size="4" />
      )}
      <span>{label}</span>
      {available ? null : (
        <Tooltip id={tooltipID} place="top">
          {unsupportedModelNames ? (
            <Trans
              id="BUA20-"
              /* {unsupportedModelNames} can't use this plugin. */ values={{
                unsupportedModelNames,
              }}
            />
          ) : (
            <Trans
              id="4AaI7a" /* This plugin is assigned to the AI agent but could not be used. Please check if you have in... */
            />
          )}
        </Tooltip>
      )}
    </Box>
  );
}
