import { i18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import {
  OAuthClientRequiredError,
  OAuthClientRegistrationError,
  OAuthRefreshTokenError,
} from "./oAuthClientHelpers.ts";
import { McpConnectorClientNotInitializedError } from "./McpConnectorProvider.tsx";
import { toast } from "react-hot-toast";
import { MCPClientError } from "../chat/generation/ModelResponse.ts";
import { McpConnectorUpgradeRequiredError } from "./McpConnectorClient.ts";

/** Shows why connecting to an MCP server failed. Unexpected errors are reported as well. */
export function showMcpConnectError(error: any, mcpConnection: { url: any }) {
  if (error instanceof OAuthClientRequiredError) {
    toast.error(
      i18n._({
        id: "I1aRhy" /* This MCP connection requires OAuth client configuration. Please update the connection sett... */,
      }),
    );
    return;
  }
  if (error instanceof McpConnectorClientNotInitializedError) {
    toast.error(
      i18n._({
        id: "xKe1CJ" /* MCP Connector client is not initialized. Please set it up or select another connector. */,
      }),
    );
    return;
  }
  if (error instanceof OAuthClientRegistrationError) {
    const { url } = mcpConnection;
    const { message } = error;
    toast.error(
      i18n._({
        id: "KAog8q" /* The target MCP server ({mcpURL}) has rejected the connection. Original error message: {ori... */,
        values: {
          mcpURL: url,
          originalErrorMessage: message,
        },
      }),
    );
    return;
  } else if (error instanceof OAuthRefreshTokenError) {
    toast.error(
      i18n._({
        id: "FvM1VE" /* Your session has expired and needs to be re-authenticated. */,
      }),
    );
    return;
  } else if (error instanceof McpConnectorUpgradeRequiredError) {
    toast.error(
      error.message ||
        i18n._({
          id: "xuI-s6" /* Failed to fetch MCP connector. */,
        }),
    );
    return;
  } else if (error instanceof MCPClientError) {
    toast.error(error.message);
    return;
  }
  console.error("MCP connect error:", error);
  captureException(error);
  toast.error(
    i18n._({
      id: "DZqMMX" /* Failed to connect to the MCP server. */,
    }),
  );
}
