import type { Provider } from "../../../../shared/types";
import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { BackgroundRequestTimeoutError, PollAbortedError } from "../ModelResponse.ts";
import { pollBackgroundMessage } from "../pollBackgroundMessage.ts";
import { captureException } from "@sentry/browser";
import { processMessageResult } from "./processMessageResult.ts";

export async function pollBackgroundMessageResult(generator: ModelResponseGenerator) {
  if (generator.backgroundRequest) {
    if (generator.backgroundRequest.status !== "started") {
      console.warn("Background request is already finished", generator.backgroundRequest.status);
      return;
    }
    try {
      let timeoutID: any;
      const { modelID, characterID, inlineCharacterInfo, functionNamePluginMap } =
        generator.backgroundRequest;
      const modelInfo = await generator.getModelByID(modelID);
      if (!modelInfo) {
        console.error("Model not found", modelID);
        generator._sendEvent("error", {
          code: "model_not_found",
          message: "Model not found: " + modelID,
        });
        return;
      }
      const providerInfo = generator.getProviderWithSettingsByID(modelInfo.providerID);
      const promise = new Promise<any>((resolve, reject) => {
        timeoutID = setTimeout(() => {
          reject(new BackgroundRequestTimeoutError());
          generator.abortController.abort();
        }, generator.backgroundRequestTimeout);
      });
      const pollResult = await Promise.race([
        pollBackgroundMessage({
          modelInfo,
          providerInfo: providerInfo as Provider,
          requestID: generator.backgroundRequest.id,
          signal: generator.abortController.signal,
          pollProgressCallback: () => {
            generator._sendEvent("backgroundPolled");
          },
        }),
        promise,
      ]).finally(() => clearTimeout(timeoutID));
      if (!pollResult) {
        generator._sendEvent("aborted");
        return;
      }
      if (pollResult.error) {
        generator._sendEvent("error", {
          code: "model_provider_error",
          message: pollResult.error,
        });
        return;
      }
      await processMessageResult(generator, pollResult, {
        modelInfo,
        characterID,
        inlineCharacterInfo,
        functionNamePluginMap,
      });
      generator.backgroundRequest.status = "completed";
      generator._sendEvent("backgroundModeStateChanged");
      generator._sendEvent("finished", {
        reason: "success",
      });
    } catch (error: any) {
      if (error instanceof PollAbortedError) {
        console.debug("Background poll aborted", generator.id);
        generator.backgroundRequest.status = "aborted";
        generator._sendEvent("backgroundModeStateChanged");
        generator._sendEvent("aborted");
        return;
      }
      if (error instanceof BackgroundRequestTimeoutError) {
        generator._sendEvent("background_poll_timeout");
        return;
      }
      generator._sendEvent("error", {
        code: "internal",
        message:
          "Internal error. Please try again or contact support. Technical details: " +
          error?.message,
      });
      captureException(
        Error("ModelResponseGeneratorError: " + error.message, {
          cause: error,
        }),
      );
    } finally {
      generator._close();
    }
  }
}
