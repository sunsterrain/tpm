import { getIndividualAppBaseUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { v5 } from "uuid";
import { AGENT_UUID_NAMESPACE } from "../agents/skills.ts";
import type { HostConfig } from "../../shared/types";

export const providerToolDefinitions = [
  {
    id: "PROVIDER_WEB_SEARCH",
    name: "Web Browser",
    shortDescription: "Allows the model to search and browse the web for real-time information.",
    description: `## Search and browse the web

The web search tool gives the AI model direct access to real-time web content, allowing it to answer questions with up-to-date information beyond its knowledge cutoff.

This tool is provided directly by the AI model provider:

- **Gemini**: Powered by Grounding with Google Search and URL Context tool.
- **OpenAI**: Powered by the Web Browsing tool
- **Anthropic**: Powered by Anthropic's Web Search and Web Fetch tool

Using this will incur additional costs from the model provider for tool usage and search API calls.`,
    iconURL: getIndividualAppBaseUrl() + "/assets/provider-tools/web-search.svg",
  },
  {
    id: "PROVIDER_CODE_EXECUTION",
    name: "Code Sandbox",
    shortDescription: "Allows the model to write and execute code in a sandbox to solve problems.",
    description: `## Run and execute code in a secure sandbox

Code execution tool that enables the model to generate and run Python code. The model can then learn iteratively from the code execution results until it arrives at a final output.

This tool is provided directly by the AI model provider (OpenAI, Gemini, Anthropic).

## Features and limitations

- The code sandbox is provided natively by the AI provider, your data is only stored and processed in the provider.
- Each provider has its own specific features and limitations, as described below. Check official provider documentation for more details.

| Provider | Run Code | Output Files | Input Files | Persistent Container | Documentation |
|----------|----------|--------------|-------------|---------------------|---------------|
| OpenAI | Yes | Yes | Yes (limited file types) | Limited to 20 minutes | [Docs](https://platform.openai.com/docs/guides/tools-code-interpreter) |
| Anthropic | Yes | Partial support | No | No | [Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) |
| Gemini | Yes | Yes | No | No | [Docs](https://ai.google.dev/gemini-api/docs/code-execution) |
    `,
    iconURL: getIndividualAppBaseUrl() + "/assets/provider-tools/code-execution.svg",
  },
];

export const getApiKeyButtonVisibility = (serverHostConfig: HostConfig | undefined) => {
  const showLicenseKeyButton =
    !serverHostConfig!.managed ||
    (serverHostConfig!.managed &&
      serverHostConfig!.allowUserAPIKey &&
      serverHostConfig!.requireLicenseKey);
  return {
    showAPIKeysButton:
      !serverHostConfig!.managed ||
      (serverHostConfig!.managed && serverHostConfig!.allowUserAPIKey),
    showLicenseKeyButton,
  };
};

export const getProviderTools = () =>
  providerToolDefinitions
    .filter((providerToolDefinition: any) => !providerToolDefinition.hidden)
    .map((providerToolDefinition) => ({
      id: v5(providerToolDefinition.id, AGENT_UUID_NAMESPACE),
      uuid: v5(providerToolDefinition.id, AGENT_UUID_NAMESPACE),
      sourceUUID: null,
      title: providerToolDefinition.name,
      iconURL: providerToolDefinition.iconURL,
      overviewMarkdown: providerToolDefinition.description || "",
      enabled: true,
      emoji: null,
      isServerPlugin: true,
      hideUsageInUserConversation: false,
      turnedOnByDefault: false,
      userSettings: null,
      mcpHttpPlugin: true,
      createdAt: new Date("2025-01-01"),
      pluginFunctions: [],
      pluginType: "PLUGIN_TYPE_PROVIDER_TOOL",
      providerToolID: providerToolDefinition.id,
    }));
