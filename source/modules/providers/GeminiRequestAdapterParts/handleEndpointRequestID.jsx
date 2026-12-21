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
  let c;
  try {
    let d = {
      "Content-Type": "application/json",
      ...headers,
    };
    c = await fetchUrl(`${endpoint}/${requestID}`, {
      method: "GET",
      signal,
      headers: d,
    });
  } catch (error) {
    if ("AbortError" === error.name)
      return {
        status: "failed",
        error: "aborted",
      };
    throw error;
  }
  if (500 === c.status)
    return {
      status: "pending",
    };
  let p = (o) => {
    if ("access_denied" === o)
      return {
        status: "failed",
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (o?.type === "insufficient_quota")
      return {
        status: "failed",
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if ("invalid_api_key" === o.code) {
      let o = headers?.Authorization || headers?.authorization;
      return o && o.includes("encrypted-")
        ? {
            status: "failed",
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: "failed",
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if ("context_length_exceeded" === o.code)
      return {
        status: "failed",
        code: "context_length_exceeded",
        error: o?.message,
      };
    if (o.message) {
      let message = o.message;
      message.match(/The model: `(.*)` does not exist/) &&
        (message += `. You are using ${model} model. Please change the model in the setting and try again.`);
      return {
        status: "failed",
        error:
          "Sorry, the model provider has rejected your request. Here is the error message from the model provider: " +
          message,
      };
    }
    console.error("Unknown error from OpenAI API:", o);
    captureException(o);
    return {
      status: "failed",
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  };
  if (c.status >= 400) {
    let o;
    try {
      o = await c.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await c.clone().text());
      return {
        status: "failed",
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    return 429 === c.status
      ? o.userMessage
        ? {
            status: "failed",
            error: o.userMessage,
          }
        : {
            status: "failed",
            error:
              "OpenAI has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from OpenAI: " +
              (o.error?.message || ""),
          }
      : o.userMessage
        ? {
            status: "failed",
            error: o.userMessage,
          }
        : "tm_not_authorized" === o.code
          ? {
              status: "failed",
              error:
                "Your session has expired. Please reload the app and try again.",
            }
          : o.error
            ? p(o.error)
            : {
                status: "failed",
                error:
                  geminiNetworkErrorMessage +
                  " Technical details: " +
                  JSON.stringify(o),
                serverError: o,
              };
  }
  if (!c.ok)
    return {
      status: "failed",
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  let m = await c.json();
  if (["queued", "in_progress"].includes(m.status))
    return {
      status: "pending",
    };
  if (["failed", "cancelled"].includes(m.status))
    return m.error
      ? p(m.error)
      : "cancelled" === m.status
        ? {
            status: "failed",
            error: "The request has been cancelled.",
          }
        : (console.error(
            "OpenAI API returned failed status without error message:",
            m.id,
            m.status,
            m.incomplete_details,
          ),
          {
            status: "failed",
            error: geminiNetworkErrorMessage + " Technical details: Not OK.",
          });
  if (m.error) return p(m.error);
  let g = parseResponsesApiOutput(m),
    f = {
      role: "assistant",
      ...g,
    },
    usage = g.usage;
  f?.tool_calls &&
    0 === f.tool_calls.length &&
    f.content &&
    delete f.tool_calls;
  return {
    status: "completed",
    response: {
      ...f,
      usage,
    },
  };
};
