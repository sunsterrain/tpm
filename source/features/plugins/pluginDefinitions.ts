import type { Plugin, UserSettings } from "../../shared/types";
import { v4 as uuidv4 } from "uuid";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";

export const createNewPlugin = () => {
  const pluginID = "new_plugin_id_" + Math.floor(100_000_000 * Math.random());
  return {
    uuid: uuidv4(),
    id: pluginID,
    title: "New Plugin",
    overviewMarkdown: `## New Plugin

Describe your plugin here`,
    userSettings: "",
    syncedAt: null,
    createdAt: new Date(),
    pluginFunctions: [createNewFunction()],
  };
};

export const DEFAULT_FUNCTION_SPEC = {
  type: "function",
  name: "get_weather",
  description: "Retrieves current weather for the given location.",
  parameters: {
    type: "object",
    properties: {
      location: {
        type: "string",
        description: "City and country e.g. Bogotá, Colombia",
      },
      units: {
        type: "string",
        enum: ["celsius", "fahrenheit"],
        description: "Units the temperature will be returned in.",
      },
    },
    required: ["location", "units"],
    additionalProperties: false,
  },
  strict: true,
};

export const createNewFunction = () => ({
  id: uuidv4(),
  name: "New function",
  implementationType: "javascript",
  outputType: "respond_to_ai",
  code: 'function get_weather() { return "Sunny"; }',
  openaiSpec: DEFAULT_FUNCTION_SPEC,
});

export const mapServerPlugins = (userMcpConnections: any[]) =>
  (userMcpConnections || []).map((userMcpConnection) => ({
    id: userMcpConnection.id,
    uuid: userMcpConnection.id,
    sourceUUID: null,
    title: userMcpConnection.name,
    iconURL: userMcpConnection.iconURL,
    overviewMarkdown: userMcpConnection.description || "",
    enabled: userMcpConnection.enabled,
    emoji: null,
    isServerPlugin: true,
    hideUsageInUserConversation:
      userMcpConnection.hideUsageInUserConversation !== undefined &&
      userMcpConnection.hideUsageInUserConversation,
    turnedOnByDefault:
      userMcpConnection.turnedOnByDefault !== undefined && userMcpConnection.turnedOnByDefault,
    userSettings: null,
    mcpHttpPlugin: true,
    createdAt: userMcpConnection.createdAt || new Date(),
    pluginFunctions: [
      {
        id: "func_" + userMcpConnection.id,
        name: "MCP HTTP",
        implementationType: "mcp_http",
        outputType: "respond_to_ai",
        mcpConnectionID: userMcpConnection.id,
        disabledToolNames: userMcpConnection.disabledToolNames || [],
      },
    ],
    pluginType: "PLUGIN_TYPE_MCP_HTTP",
  }));

export const hasRequiredPluginSettings = (
  plugin: any,
  {
    userPluginSettings,
    idField = "id",
  }: { userPluginSettings?: Record<string, Record<string, any>>; idField?: string } = {},
) => {
  if (
    !plugin ||
    !plugin.userSettings ||
    !Array.isArray(plugin.userSettings) ||
    !plugin.userSettings.some((userSetting: any) => userSetting.required)
  )
    return true;
  if (!userPluginSettings) return false;
  const userPluginSetting = userPluginSettings[plugin[idField]] || {};
  for (const userSetting of plugin.userSettings.filter(
    (userSetting: any) => userSetting.required,
  )) {
    if (!userPluginSetting[userSetting.name]) return false;
  }
  return true;
};

export function validateUserSettings(userSettings: Partial<UserSettings>) {
  if (!Array.isArray(userSettings))
    throw Error("Invalid User Settings: JSON string must be an array");
  for (let index = 0; index < userSettings.length; index++) {
    if (typeof userSettings[index].name != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "name" parameter does not exists or is not a string',
      );
    if (typeof userSettings[index].label != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "label" parameter does not exists or is not a string',
      );
    if (userSettings[index].type && typeof userSettings[index].type != "string")
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter does not exists or is not a string',
      );
    if (
      userSettings[index].type &&
      !["text", "password", "number", "email", "enum"].includes(userSettings[index].type)
    )
      throw Error(
        'Invalid User Settings: One of the setting\'s "type" parameter is not valid. It must be "text", "password", "number", "email" or "enum"',
      );
  }
  return true;
}

export const EXAMPLE_USER_SETTINGS = [
  {
    name: "variableName1",
    label: "Variable Name 1",
    description:
      "This value will be provided by the user and passed to the plugin function when called",
    required: true,
  },
  {
    name: "varibaleName2",
    label: "Variable Name 2",
    description:
      "This value will be provided by the user and passed to the plugin function when called",
    type: "password",
    required: true,
  },
];

export function isPluginAllowed(plugin: Plugin, isExtraPluginAllowed: boolean) {
  return (
    !!plugin &&
    (plugin.uuid === TOOLBOX_PLUGIN.uuid ||
      plugin.providerToolID === "PROVIDER_WEB_SEARCH" ||
      plugin.id === "get_web_search_results" ||
      plugin.id === "gpt_image_editor" ||
      plugin.id === "get_calculation_result" ||
      isExtraPluginAllowed)
  );
}
