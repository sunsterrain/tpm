import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import {
  PluginTimeoutError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
  PluginMCPConnectionError,
  NoMCPConnectorError,
  MCPConnectionTokenRefreshError,
  UnsupportedPluginModelError,
} from "../ModelResponse.ts";
import { McpConnectorFetchError } from "../../../plugins/McpConnectorClient.ts";
import { UsageLimitReachedError } from "../../../account/UsageLimitUtilities.ts";
import { captureException } from "@sentry/browser";

/** Tells the user why a reply failed. A cancelled request is not an error. */
export function reportGenerationError(generator: ModelResponseGenerator, error: any) {
  if (error.name === "AbortError") return;
  if (error instanceof PluginTimeoutError) {
    generator._sendEvent("error", {
      code: "plugin_timeout",
      message: error.message,
    });
    return;
  }
  if (error instanceof PluginAuthRequiredError) {
    generator._sendEvent("pluginAuthRequired", toPluginAuthRequiredDescriptor(error.plugin));
    generator._sendEvent("finished", {
      reason: "wait_user_input",
    });
    return;
  }
  if (error instanceof PluginMCPConnectionError) {
    generator._sendEvent("error", {
      code: "plugin_mcp_connection_error",
      message: error.message,
    });
    return;
  }
  if (error instanceof NoMCPConnectorError) {
    generator._sendEvent("error", {
      code: "mcp_connector_error",
      message: error.message,
    });
    return;
  }
  if (error instanceof McpConnectorFetchError) {
    generator._sendEvent("error", {
      code: "mcp_connector_fetch_error",
      message: error.message,
    });
    return;
  }
  if (error instanceof MCPConnectionTokenRefreshError) {
    generator._sendEvent("error", {
      code: "mcp_token_refresh_error",
      message: `MCP connection "${error.connectionName}" failed to refresh its authentication token. Please disable this MCP connection and try again, or reconnect it in the MCP settings.`,
    });
    return;
  }
  if (error instanceof UnsupportedPluginModelError) {
    generator._sendEvent("error", {
      code: "unsupported_plugin_model",
      message: error.message,
    });
    return;
  }
  if (error instanceof UsageLimitReachedError) {
    generator._sendEvent("error", {
      code: "reached_limit",
      message: error.message,
    });
    return;
  }
  console.error("ModelResponseGenerator error:", error);
  console.error(
    "ModelResponseGenerator stringified error:",
    JSON.stringify({
      message: error?.message,
      stack: error?.stack,
      name: error?.name,
      cause: error?.cause,
    }),
  );
  generator._sendEvent("error", {
    code: "internal",
    message:
      "Internal error. Please try again or contact support if the error persists. Technical details: " +
      error.message,
  });
  captureException(
    Error("ModelResponseGeneratorError: " + error.message, {
      cause: error,
    }),
  );
}
