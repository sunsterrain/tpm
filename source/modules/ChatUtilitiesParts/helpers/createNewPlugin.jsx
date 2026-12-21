import { uuidv4 } from "../../state/UuidUtilities.jsx";
export let createNewPlugin = () => {
  let text = "new_plugin_id_" + Math.floor(1e8 * Math.random());
  return {
    uuid: uuidv4(),
    id: text,
    title: "New Plugin",
    overviewMarkdown: `## New Plugin

Describe your plugin here`,
    userSettings: "",
    syncedAt: null,
    createdAt: new Date(),
    pluginFunctions: [createNewFunction()],
  };
};
export let DEFAULT_FUNCTION_SPEC = {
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
export let createNewFunction = () => ({
  id: uuidv4(),
  name: "New function",
  implementationType: "javascript",
  outputType: "respond_to_ai",
  code: 'function get_weather() { return "Sunny"; }',
  openaiSpec: DEFAULT_FUNCTION_SPEC,
});
