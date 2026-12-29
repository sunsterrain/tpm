import { parseResponsesApiOutput } from "./parseResponsesApiOutput.ts";
import { responsesNetworkErrorMessage } from "./responsesNetworkErrorMessage.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import { captureException } from "@sentry/browser";

export const retrieveOpenAIResponse = async ({
  endpoint = "https://api.openai.com/v1/responses",
  requestID,
  signal,
  headers = {},
}: {
  endpoint?: string;
  requestID: string;
  signal: AbortSignal;
  headers?: Record<string, any>;
}) => {
  let response;
  try {
    const requestHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };
    response = await fetchUrl(`${endpoint}/${requestID}`, {
      method: "GET",
      signal,
      headers: requestHeaders,
    });
  } catch (error: any) {
    if (error.name === "AbortError")
      return {
        status: "failed",
        error: "aborted",
      };
    throw error;
  }
  if (response.status === 500)
    return {
      status: "pending",
    };
  const handleCaptureException = (error: any) => {
    if (error === "access_denied")
      return {
        status: "failed",
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (error?.type === "insufficient_quota")
      return {
        status: "failed",
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (error.code === "invalid_api_key") {
      const Authorization = headers?.Authorization || headers?.authorization;
      return Authorization && Authorization.includes("encrypted-")
        ? {
            status: "failed",
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: "failed",
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (error.code === "context_length_exceeded")
      return {
        status: "failed",
        code: "context_length_exceeded",
        error: error?.message,
      };
    if (error.message) {
      let message = error.message;
      const missingModel = message.match(/The model: `(.*)` does not exist/);
      if (missingModel) {
        message += `. You are using ${missingModel[1]} model. Please change the model in the setting and try again.`;
      }
      return {
        status: "failed",
        error:
          "Sorry, the model provider has rejected your request. Here is the error message from the model provider: " +
          message,
      };
    }
    console.error("Unknown error from OpenAI API:", error);
    captureException(error);
    return {
      status: "failed",
      error: responsesNetworkErrorMessage + " Technical details: Not OK.",
    };
  };
  if (response.status >= 400) {
    let responseData;
    try {
      responseData = await response.clone().json();
    } catch (error: any) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await response.clone().text());
      return {
        status: "failed",
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (response.status === 429) {
      if (responseData.userMessage) {
        return {
          status: "failed",
          error: responseData.userMessage,
        };
      }
      return {
        status: "failed",
        error:
          "OpenAI has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from OpenAI: " +
          (responseData.error?.message || ""),
      };
    }
    if (responseData.userMessage) {
      return {
        status: "failed",
        error: responseData.userMessage,
      };
    }
    if (responseData.code === "tm_not_authorized") {
      return {
        status: "failed",
        error: "Your session has expired. Please reload the app and try again.",
      };
    }
    if (responseData.error) {
      return handleCaptureException(responseData.error);
    }
    return {
      status: "failed",
      error: responsesNetworkErrorMessage + " Technical details: " + JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!response.ok)
    return {
      status: "failed",
      error: responsesNetworkErrorMessage + " Technical details: Not OK.",
    };
  const json = await response.json();
  if (["queued", "in_progress"].includes(json.status))
    return {
      status: "pending",
    };
  if (["failed", "cancelled"].includes(json.status)) {
    if (json.error) {
      return handleCaptureException(json.error);
    }
    if (json.status === "cancelled") {
      return {
        status: "failed",
        error: "The request has been cancelled.",
      };
    }
    console.error(
      "OpenAI API returned failed status without error message:",
      json.id,
      json.status,
      json.incomplete_details,
    );
    return {
      status: "failed",
      error: responsesNetworkErrorMessage + " Technical details: Not OK.",
    };
  }
  if (json.error) return handleCaptureException(json.error);
  const responsesApiOutput = parseResponsesApiOutput(json);
  const message = {
    role: "assistant",
    ...responsesApiOutput,
  };
  const usage = responsesApiOutput.usage;
  if (message?.tool_calls && message.tool_calls.length === 0 && message.content) {
    delete message.tool_calls;
  }
  return {
    status: "completed",
    response: {
      ...message,
      usage,
    },
  };
};
