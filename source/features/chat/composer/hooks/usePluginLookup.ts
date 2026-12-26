import type { Plugin, ToolCall } from "../../../../shared/types";
import { useMemo, useCallback } from "react";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";
import { SKILLS_PLUGIN } from "../../../agents/skills.ts";
import { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.ts";
import BuiltInPluginCatalog from "../../../plugins/catalog/BuiltInPluginCatalog.ts";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.ts";

/** Find the plugin that belongs to a tool call. */
export function usePluginLookup(allPlugins: Plugin[]) {
  const availablePlugins = useMemo(
    () => [
      ...allPlugins,
      SEARCH_KB_PLUGIN,
      READ_KB_DOCUMENT_PLUGIN,
      ATTACHMENTS_PLUGIN,
      TOOLBOX_PLUGIN,
      SKILLS_PLUGIN,
      MEMORY_PLUGIN,
      ...BuiltInPluginCatalog,
    ],
    [allPlugins],
  );
  const toolInfoLookup = useCallback(
    (id: string) =>
      availablePlugins.find((availablePlugin: any) =>
        Array.isArray(availablePlugin.mcpDetails?.tools)
          ? availablePlugin.mcpDetails.tools.some((tool: any) => tool === id)
          : availablePlugin.id === id ||
            getPluginFunctions(availablePlugin).some(
              (pluginFunction) => pluginFunction.openaiSpec?.name === id,
            ),
      ),
    [availablePlugins],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall: ToolCall) =>
      toolCall.pluginUUID
        ? availablePlugins.find((availablePlugin) => availablePlugin.uuid === toolCall.pluginUUID)
        : toolCall.function
          ? availablePlugins.find((availablePlugin: any) =>
              Array.isArray(availablePlugin.mcpDetails?.tools)
                ? availablePlugin.mcpDetails.tools.some(
                    (tool: any) => tool === toolCall.function.name,
                  )
                : !!getPluginFunctions(availablePlugin).some(
                    (pluginFunction) => pluginFunction.openaiSpec?.name === toolCall.function.name,
                  ) || availablePlugin.id === toolCall.function.name,
            )
          : undefined,
    [availablePlugins],
  );
  return { toolInfoLookup, lookupPluginByCallParam };
}
