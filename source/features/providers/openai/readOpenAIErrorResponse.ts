import type { Model, ProviderErrorBody } from "../../../shared/types";
import {
  formatProviderError,
  openAIChatNetworkErrorMessage,
} from "./OpenAIChatCompletionsAdapter.ts";

/** The message to show when the provider refused or failed the request, or undefined when it went well. */
export async function readOpenAIErrorResponse({
  response,
  headers,
  model,
  modelInfo,
  onModelUnavailable,
}: {
  response: Response;
  headers: Record<string, any>;
  model: string | undefined;
  modelInfo: Model | undefined;
  onModelUnavailable: () => void;
}) {
  if (response.status === 500)
    return {
      status: response.status,
      error:
        "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status.",
    };
  if (response.status >= 400) {
    let responseData: ProviderErrorBody;
    try {
      responseData = await response.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await response.clone().text());
      return {
        status: response.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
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
    if (responseData.error?.code === "setapp_insufficient_credits") {
      const paymentUrl = responseData.error.paymentUrl;
      return {
        status: response.status,
        error: paymentUrl
          ? `You've run out of Setapp AI credits. Add more credits here: ${paymentUrl}`
          : "You've run out of Setapp AI credits. Please add more credits in your Setapp account and try again.",
      };
    }
    if (responseData.error?.type === "insufficient_quota")
      return {
        status: response.status,
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (response.status === 429) {
      if (responseData.userMessage)
        return {
          status: response.status,
          error: responseData.userMessage,
        };
      const source = modelInfo?.source || model;
      return {
        status: response.status,
        error:
          `${source} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${source}: ` +
          formatProviderError(responseData.error),
      };
    }
    if (responseData.error && responseData.error.code === "invalid_api_key") {
      const Authorization = headers?.Authorization || headers?.authorization;
      return Authorization && Authorization.includes("encrypted-")
        ? {
            status: response.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: response.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (responseData.error && responseData.error.code === "context_length_exceeded")
      return {
        status: response.status,
        code: "context_length_exceeded",
        error: responseData.error?.message,
      };
    if (
      modelInfo?.providerID === "xiaomi" &&
      /webSearchEnabled is false/i.test(responseData.error?.param || "")
    )
      return {
        status: response.status,
        error:
          "To use Web browser with Xiaomi models, enable the “Web Search” plugin here: https://platform.xiaomimimo.com/console/plugin, then try again. It may take a few minutes to apply. Otherwise, turn off web search for this chat.",
      };
    if (responseData.error && responseData.error.message) {
      let providerError = formatProviderError(responseData.error);
      if (providerError.match(/The model: `(.*)` does not exist/)) {
        providerError += `. You are using ${model} model. Please change the model in the setting and try again. Note that even if you have ChatGPT Plus, you still need to request access to the GPT-4 API in order to use it with your API Key. This is OpenAI's restriction and we can't do anything about it. You can join the waitlist here https://openai.com/waitlist/gpt-4-api.`;
      }
      onModelUnavailable();
      const source = modelInfo?.source || model;
      return {
        status: response.status,
        error:
          `Sorry, ${source} has rejected your request. Here is the error message from ${source}: ` +
          providerError,
      };
    }
    if (responseData.userMessage) {
      return {
        status: response.status,
        error: responseData.userMessage,
      };
    }
    if (responseData.code === "tm_not_authorized") {
      return {
        status: response.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    }
    return {
      status: response.status,
      error: openAIChatNetworkErrorMessage + " Technical details: " + JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: openAIChatNetworkErrorMessage + " Technical details: Not OK.",
    };
}
