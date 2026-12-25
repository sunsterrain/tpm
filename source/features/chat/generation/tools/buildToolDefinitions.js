import { annotateAttachmentParameters } from "../../../plugins/AttachmentParameterUtilities.js";

/** Turns the plugins into the function list sent to the model, plus the map that leads from a function name back to its plugin. */
export async function buildToolDefinitions(
  generator,
  { plugins, effectiveModelInfo, contextVariables, fullNameByShortName },
) {
  const providerTools = (
    await Promise.all(
      plugins
        .filter(
          (plugin) =>
            plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
            effectiveModelInfo?.providerTools?.includes(plugin.providerToolID),
        )
        .map(async (plugin) =>
          !generator.checkPluginUsageLimit || (await generator.checkPluginUsageLimit(plugin.uuid))
            ? plugin
            : null,
        ),
    )
  )
    .filter(Boolean)
    .map((item) => item.providerToolID);
  const pluginToolSets = (
    await Promise.all(
      plugins.map(async (plugin) => ({
        uuid: plugin.uuid,
        extractedPluginFunctions: await generator._extractFunctionsFromPlugin({
          plugin,
          contextVariables,
        }),
      })),
    )
  ).map((item) => ({
    ...item,
    extractedPluginFunctions: item.extractedPluginFunctions.map((extractedPluginFunction) => ({
      ...extractedPluginFunction,
      extractedOpenaiSpecs: extractedPluginFunction.extractedOpenaiSpecs.map(
        (extractedOpenaiSpec) => {
          const shortName = extractedOpenaiSpec.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128);
          if (shortName !== extractedOpenaiSpec.name) {
            if (!fullNameByShortName[shortName]) {
              fullNameByShortName[shortName] = extractedOpenaiSpec.name;
            }
            return {
              ...extractedOpenaiSpec,
              name: shortName,
            };
          }
          return extractedOpenaiSpec;
        },
      ),
    })),
  }));
  const functions = pluginToolSets
    .map((item) =>
      item.extractedPluginFunctions
        .map((extractedPluginFunction) => extractedPluginFunction.extractedOpenaiSpecs)
        .flat(),
    )
    .flat()
    .filter(Boolean)
    .map((item) => {
      if (!(item.parameters && (item.parameters.type !== "object" || item.parameters.properties))) {
        item.parameters = {
          ...item.parameters,
          type: "object",
          properties: {},
        };
      }
      return {
        ...item,
        parameters: annotateAttachmentParameters(item.parameters),
      };
    })
    .filter((item, index, list) => {
      if (list.findIndex((candidate) => candidate.name === item.name) === index) return true;
      console.warn(`Duplicate function name detected: ${item.name}. Ignoring duplicate.`);
      return false;
    });
  const functionNamePluginMap = {};
  for (const item of pluginToolSets) {
    for (const extractedPluginFunction of item.extractedPluginFunctions) {
      for (const extractedOpenaiSpec of extractedPluginFunction.extractedOpenaiSpecs) {
        if (!functionNamePluginMap[extractedOpenaiSpec.name]) {
          functionNamePluginMap[extractedOpenaiSpec.name] = {
            pluginUUID: item.uuid,
            pluginFunctionID: extractedPluginFunction.id,
            annotations: extractedOpenaiSpec.annotations,
            ...(fullNameByShortName[extractedOpenaiSpec.name]
              ? {
                  originalFuncName: fullNameByShortName[extractedOpenaiSpec.name],
                }
              : {}),
          };
        }
      }
    }
  }
  for (const [shortName, fullName] of Object.entries(fullNameByShortName)) {
    if (!functionNamePluginMap[fullName]) {
      functionNamePluginMap[fullName] = functionNamePluginMap[shortName];
    }
  }
  return { providerTools, pluginToolSets, functions, functionNamePluginMap };
}
