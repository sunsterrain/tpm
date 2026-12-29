import type { Model } from "../../../shared/types";
import { geminiFallbackErrorMessage } from "./geminiFallbackErrorMessage.ts";

/** The message to show when Gemini refused or failed the request, or undefined when it went well. */
export async function readGeminiErrorResponse({
  response,
  modelInfo,
}: {
  response: Response;
  modelInfo: Model | undefined;
}) {
  if (response.status === 500)
    return {
      status: response.status,
      error:
        "Could not connect to API server. Usually this is a temporary problem. Please try again. If the problem persist, please contact support.",
    };
  if (response.status >= 400) {
    let responseData;
    try {
      responseData = (await response.clone().json()) || {};
    } catch {
      console.error("Could not parse JSON response from Gemini API, status", response.status);
      return {
        status: response.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model.",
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
    const message = responseData.error?.message || responseData[0]?.error?.message;
    return typeof message == "string" && message.includes("not supported for StreamGenerateContent")
      ? {
          status: response.status,
          error: `Sorry, your API Key does not have access to the model ${modelInfo!.title} (${modelInfo!.id}). Please select another model.`,
        }
      : {
          status: response.status,
          error: `Sorry, the provider of this model has rejected your request (Message: ${message || "(Unknown)"}). Please try again or contact support.`,
        };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: geminiFallbackErrorMessage,
    };
}
