import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";

/** Sends the request, straight to Amazon Bedrock when the model runs there. Returns the response, or `failure` when there was no connection. */
export async function sendClaudeRequest({
  endpoint,
  headers,
  requestHeaders,
  body,
  signal,
  customLLMDependencies,
}: {
  endpoint: string | URL | undefined;
  headers: Record<string, any>;
  requestHeaders: HeadersInit;
  body: any;
  signal: AbortSignal | undefined;
  customLLMDependencies: Record<string, any>;
}) {
  if (endpoint === "tm_internal_bedrock_sdk://") {
    const { getBedrockClaudeResponse } =
      customLLMDependencies?.["tm_internal_bedrock_sdk://"] || {};
    if (getBedrockClaudeResponse) {
      const { awsAccessKey, awsSecretKey, awsRegion } = headers;
      delete headers.awsAccessKey;
      delete headers.awsSecretKey;
      delete headers.awsRegion;
      return await getBedrockClaudeResponse({
        body,
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          ...headers,
        },
        keys: {
          awsAccessKey,
          awsSecretKey,
          awsRegion,
        },
      });
    } else
      throw Error(
        "Anthropic Bedrock SDK is not available for use directly in the browser. This limitation is set by Anthropic/AWS. Checkout our team version that support server-side LLMs at https://custom.typingmnd.com",
      );
  } else {
    try {
      return await fetchUrl(endpoint!, {
        method: "POST",
        signal,
        headers: requestHeaders,
        body: JSON.stringify(body),
      });
    } catch (error) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 3).",
        };
      throw error;
    }
  }
}
