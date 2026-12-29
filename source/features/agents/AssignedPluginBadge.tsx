import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";

import { PluginIcon } from "../plugins/PluginIcon.tsx";
import { Tooltip } from "react-tooltip";
import { Trans } from "@lingui/react";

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
    <div
      className={`flex items-center gap-1 text-xs font-semibold antialiased ${available ? "text-slate-900 dark:text-white" : "text-red-600 dark:text-red-400"}`}
      data-tooltip-id={tooltipID}
      tabIndex={available ? undefined : 0}
    >
      {available ? (
        <span className="flex items-center h-4 w-4 justify-center">
          <PluginIcon plugin={assignedPlugin} />
        </span>
      ) : (
        <WarningTriangleIcon className="w-4 h-4" />
      )}
      <span>{label}</span>
      {available ? null : (
        <Tooltip id={tooltipID} place="top">
          {unsupportedModelNames ? (
            <Trans
              id="{unsupportedModelNames} can't use this plugin."
              values={{
                unsupportedModelNames,
              }}
            />
          ) : (
            <Trans id="This plugin is assigned to the AI agent but could not be used. Please check if you have installed the plugin and make sure you are using a model with plugins support." />
          )}
        </Tooltip>
      )}
    </div>
  );
}
