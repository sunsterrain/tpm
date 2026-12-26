import { useMemo, useCallback } from "react";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.js";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.js";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.js";
import { SKILLS_PLUGIN } from "../../../agents/skills.js";
import { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.js";
import BuiltInPluginCatalog from "../../../plugins/catalog/BuiltInPluginCatalog.js";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.js";

/** Find the plugin that belongs to a tool call. */
export function usePluginLookup(allPlugins) {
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
    (id) =>
      availablePlugins.find((availablePlugin) =>
        Array.isArray(availablePlugin.mcpDetails?.tools)
          ? availablePlugin.mcpDetails.tools.some((tool) => tool === id)
          : availablePlugin.id === id ||
            getPluginFunctions(availablePlugin).some(
              (pluginFunction) => pluginFunction.openaiSpec?.name === id,
            ),
      ),
    [availablePlugins],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall) =>
      toolCall.pluginUUID
        ? availablePlugins.find((availablePlugin) => availablePlugin.uuid === toolCall.pluginUUID)
        : toolCall.function
          ? availablePlugins.find((availablePlugin) =>
              Array.isArray(availablePlugin.mcpDetails?.tools)
                ? availablePlugin.mcpDetails.tools.some((tool) => tool === toolCall.function.name)
                : !!getPluginFunctions(availablePlugin).some(
                    (pluginFunction) => pluginFunction.openaiSpec?.name === toolCall.function.name,
                  ) || availablePlugin.id === toolCall.function.name,
            )
          : undefined,
    [availablePlugins],
  );
  return { toolInfoLookup, lookupPluginByCallParam };
}
