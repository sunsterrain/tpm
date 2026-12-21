import {
  geminiNetworkErrorMessage,
  parseResponsesApiOutput,
} from "../GeminiRequestAdapter.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { captureException } from "@sentry/browser";
export const handleEndpointRequestID = async ({
  endpoint = "https://api.openai.com/v1/responses",
  requestID,
  signal,
  headers = {},
}) => {
  let value;
  try {
    let options = {
      "Content-Type": "application/json",
      ...headers,
    };
    value = await fetchUrl(`${endpoint}/${requestID}`, {
      method: "GET",
      signal,
      headers: options,
    });
  } catch (error) {
    if ("AbortError" === error.name)
      return {
        status: "failed",
        error: "aborted",
      };
    throw error;
  }
  if (500 === value.status)
    return {
      status: "pending",
    };
  let callback = (value2) => {
    if ("access_denied" === value2)
      return {
        status: "failed",
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (value2?.type === "insufficient_quota")
      return {
        status: "failed",
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if ("invalid_api_key" === value2.code) {
      let Authorization = headers?.Authorization || headers?.authorization;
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
    if ("context_length_exceeded" === value2.code)
      return {
        status: "failed",
        code: "context_length_exceeded",
        error: value2?.message,
      };
    if (value2.message) {
      let message = value2.message;
      message.match(/The model: `(.*)` does not exist/) &&
        (message += `. You are using ${model} model. Please change the model in the setting and try again.`);
      return {
        status: "failed",
        error:
          "Sorry, the model provider has rejected your request. Here is the error message from the model provider: " +
          message,
      };
    }
    console.error("Unknown error from OpenAI API:", value2);
    captureException(value2);
    return {
      status: "failed",
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  };
  if (value.status >= 400) {
    let value2;
    try {
      value2 = await value.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await value.clone().text());
      return {
        status: "failed",
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    return 429 === value.status
      ? value2.userMessage
        ? {
            status: "failed",
            error: value2.userMessage,
          }
        : {
            status: "failed",
            error:
              "OpenAI has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from OpenAI: " +
              (value2.error?.message || ""),
          }
      : value2.userMessage
        ? {
            status: "failed",
            error: value2.userMessage,
          }
        : "tm_not_authorized" === value2.code
          ? {
              status: "failed",
              error:
                "Your session has expired. Please reload the app and try again.",
            }
          : value2.error
            ? callback(value2.error)
            : {
                status: "failed",
                error:
                  geminiNetworkErrorMessage +
                  " Technical details: " +
                  JSON.stringify(value2),
                serverError: value2,
              };
  }
  if (!value.ok)
    return {
      status: "failed",
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  let data = await value.json();
  if (["queued", "in_progress"].includes(data.status))
    return {
      status: "pending",
    };
  if (["failed", "cancelled"].includes(data.status))
    return data.error
      ? callback(data.error)
      : "cancelled" === data.status
        ? {
            status: "failed",
            error: "The request has been cancelled.",
          }
        : (console.error(
            "OpenAI API returned failed status without error message:",
            data.id,
            data.status,
            data.incomplete_details,
          ),
          {
            status: "failed",
            error: geminiNetworkErrorMessage + " Technical details: Not OK.",
          });
  if (data.error) return callback(data.error);
  let responsesApiOutput = parseResponsesApiOutput(data),
    options2 = {
      role: "assistant",
      ...responsesApiOutput,
    },
    usage = responsesApiOutput.usage;
  options2?.tool_calls &&
    0 === options2.tool_calls.length &&
    options2.content &&
    delete options2.tool_calls;
  return {
    status: "completed",
    response: {
      ...options2,
      usage,
    },
  };
};
