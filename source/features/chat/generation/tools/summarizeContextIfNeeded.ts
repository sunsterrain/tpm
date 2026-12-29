import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message, Model, Provider } from "../../../../shared/types";
import { checkAndSummarizeContextIfNeeded } from "./checkAndSummarizeContextIfNeeded.ts";
/** Summarises the conversation when it no longer fits the context window. Returns the added summary message, or `shouldStop` when the reply cannot go on. */
export async function summarizeContextIfNeeded(
  generator: ModelResponseGenerator,
  {
    messages,
    effectiveModelInfo,
    providerInfo,
    characterID,
  }: {
    messages: Message[];
    effectiveModelInfo: Model;
    providerInfo: Provider;
    characterID: string;
  },
) {
  const contextSummarySettings = await generator.getContextSummarySettings?.();
  if (contextSummarySettings?.enabled ?? true) {
    const summarizeResult = await checkAndSummarizeContextIfNeeded(generator, {
      messages,
      modelInfo: effectiveModelInfo,
      providerInfo,
      characterID,
      contextSummarySettings,
    });
    if (summarizeResult?.result === "context_summary_added") {
      generator._sendEvent("messagesAdded", [summarizeResult.summaryMessage]);
      generator._sendEvent("tokenUsed", {
        model: effectiveModelInfo.id,
        characterID,
        usage: summarizeResult.summaryMessage?.usage,
        type: "context_summary",
        recordedAt: new Date(),
      });
      return { summaryMessage: summarizeResult.summaryMessage };
    }
    if (summarizeResult?.result === "aborted") {
      generator._sendEvent("aborted");
      return { shouldStop: true };
    }
    if (summarizeResult?.result === "error") {
      const providerError = summarizeResult.error;
      const code = summarizeResult.code || providerError?.code;
      const error =
        typeof providerError == "string"
          ? providerError
          : providerError?.error || providerError?.message;
      if (code === "client_fetch_error") {
        generator._sendEvent("clientFetchFailed", {
          modelID: effectiveModelInfo.id,
        });
      }
      console.error(
        "summarization error",
        JSON.stringify({
          code,
          providerStatus: summarizeResult.providerStatus,
        }),
      );
      generator._sendEvent("error", {
        code: code || "model_provider_error",
        message:
          error ||
          "Could not summarize the conversation to fit the context window. Please try again.",
        providerStatus: summarizeResult.providerStatus,
      });
      return { shouldStop: true };
    }
  }
  return {};
}
