import type { ProviderErrorBody } from "../../../shared/types";
import { claudeNetworkErrorMessage } from "./ClaudeRequestAdapter.ts";

/** The message to show when Claude refused or failed the request, or undefined when it went well. */
export async function readClaudeErrorResponse(response: Response, headers: Record<string, any>) {
  if (response.status === 500) {
    const responseData = await response
      .clone()
      .json()
      .catch(() => null);
    return {
      status: response.status,
      error:
        responseData?.userMessage ||
        "Could not connect to Claude API. Please try again later. This could be because Claude's server is experiencing high demand and rejected your request.",
    };
  }
  if (response.status >= 400) {
    let responseData: ProviderErrorBody;
    try {
      responseData = await response.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from Claude API", error);
      console.error("Original error message:", await response.clone().text());
      return {
        status: response.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (responseData.userMessage)
      return {
        status: response.status,
        error: responseData.userMessage,
      };
    if (responseData.code === "tm_not_authorized")
      return {
        status: response.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    if (responseData.error === "access_denied")
      return {
        status: response.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (responseData.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_REFRESH_TOKEN_FAILED");
      return {
        status: response.status,
        error: "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (response.status === 429)
      return responseData.userMessage
        ? {
            status: response.status,
            error: responseData.userMessage,
          }
        : {
            status: response.status,
            error:
              "Claude has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from Claude: " +
              (responseData.error?.message || ""),
          };
    if (responseData.error && responseData.error.type === "authentication_error") {
      const headerKey = headers?.["x-api-key"];
      return typeof headerKey == "string" && headerKey.startsWith("encrypted-")
        ? {
            status: response.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: response.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (responseData.error && responseData.error.code === "context_length_exceeded") {
      return {
        status: response.status,
        code: "context_length_exceeded",
        error: responseData.error?.message,
      };
    }
    if (
      responseData.error &&
      responseData.error.type === "invalid_request_error" &&
      responseData.error.message
    ) {
      return {
        status: response.status,
        error: "Request failed. Error details: " + responseData.error.message,
      };
    }
    if (responseData.error && responseData.userMessage) {
      return {
        status: response.status,
        error: responseData.userMessage,
      };
    }
    return {
      status: response.status,
      error: claudeNetworkErrorMessage + " Technical details: " + JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: claudeNetworkErrorMessage + " Technical details: Not OK.",
    };
}
