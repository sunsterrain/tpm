import type { Message, Plugin } from "../../shared/types";
import BuiltInPluginCatalog from "./catalog/BuiltInPluginCatalog.ts";
import { isSkillPlugin } from "../agents/skills.ts";

export const httpMethodOptions = ["GET", "POST", "PUT", "DELETE", "PATCH"].map((item) => ({
  value: item,
  label: item,
}));

export const requestBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "form-data",
    label: "FormData",
  },
];

export const responseTransformOptions = [
  {
    value: "jmes",
    label: {
      id: "V32Sm1" /* JMESPath Transform */,
    },
  },
  {
    value: "handlebars",
    label: {
      id: "uiSVe4" /* Handlebars.js Template */,
    },
  },
];

export const MCP_CONFIG_EXAMPLE = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server"]
    }
  }
}`;

export const pluginFunctionTypeOptions = [
  {
    value: "javascript",
    label: "JavaScript Code",
    labelMsg: {
      id: "4Esz3l" /* JavaScript Code */,
    },
  },
  {
    value: "http",
    label: "HTTP Action",
    labelMsg: {
      id: "qvRppp" /* HTTP Action */,
    },
  },
  {
    value: "mcp",
    label: "Model Context Protocol",
  },
];

export const oauthBodyFormatOptions = [
  {
    value: "json",
    label: "JSON",
  },
  {
    value: "urlencoded",
    labelMsg: {
      id: "laM5OG" /* URL encoded */,
    },
  },
];

export const authTypeOptions = [
  {
    value: "AUTH_TYPE_NONE",
    label: "None",
    labelMsg: {
      id: "EdQY6l" /* None */,
    },
  },
  {
    value: "AUTH_TYPE_API_KEY",
    label: "API Key",
    labelMsg: {
      id: "yRnk5W" /* API Key */,
    },
  },
  {
    value: "AUTH_TYPE_OAUTH",
    label: "OAuth 2.0",
  },
];

export class PluginValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PluginValidationError";
  }
}

export const getPluginIconUrl = (plugin: any) => {
  if (plugin.iconUrl) return plugin.iconUrl;
  if (plugin.author?.url) {
    try {
      const parsedURL = new URL(plugin.author.url);
      return `https://www.google.com/s2/favicons?domain=${parsedURL.hostname}&sz=64`;
    } catch (error) {}
  }
  return null;
};

export const skillCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && isSkillPlugin(item),
);

export const pluginCatalog = BuiltInPluginCatalog.filter(
  (item) => !item.deprecated && !isSkillPlugin(item),
);
