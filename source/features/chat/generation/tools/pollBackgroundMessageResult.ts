import type { Provider } from "../../../../shared/types";
import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { BackgroundRequestTimeoutError, PollAbortedError } from "../ModelResponse.ts";
import { pollBackgroundMessage } from "../pollBackgroundMessage.ts";
import { captureException } from "@sentry/browser";

export async function pollBackgroundMessageResult(this: ModelResponseGenerator) {
  if (this.backgroundRequest) {
    if (this.backgroundRequest.status !== "started") {
      console.warn("Background request is already finished", this.backgroundRequest.status);
      return;
    }
    try {
      let timeoutID: any;
      const { modelID, characterID, inlineCharacterInfo, functionNamePluginMap } =
        this.backgroundRequest;
      const modelInfo = await this.getModelByID(modelID);
      if (!modelInfo) {
        console.error("Model not found", modelID);
        this._sendEvent("error", {
          code: "model_not_found",
          message: "Model not found: " + modelID,
        });
        return;
      }
      const providerInfo = this.getProviderWithSettingsByID(modelInfo.providerID);
      const promise = new Promise<any>((resolve, reject) => {
        timeoutID = setTimeout(() => {
          reject(new BackgroundRequestTimeoutError());
          this.abortController.abort();
        }, this.backgroundRequestTimeout);
      });
      const pollResult = await Promise.race([
        pollBackgroundMessage({
          modelInfo,
          providerInfo: providerInfo as Provider,
          requestID: this.backgroundRequest.id,
          signal: this.abortController.signal,
          pollProgressCallback: () => {
            this._sendEvent("backgroundPolled");
          },
        }),
        promise,
      ]).finally(() => clearTimeout(timeoutID));
      if (!pollResult) {
        this._sendEvent("aborted");
        return;
      }
      if (pollResult.error) {
        this._sendEvent("error", {
          code: "model_provider_error",
          message: pollResult.error,
        });
        return;
      }
      await this._processMessageResult(pollResult, {
        modelInfo,
        characterID,
        inlineCharacterInfo,
        functionNamePluginMap,
      });
      this.backgroundRequest.status = "completed";
      this._sendEvent("backgroundModeStateChanged");
      this._sendEvent("finished", {
        reason: "success",
      });
    } catch (error: any) {
      if (error instanceof PollAbortedError) {
        console.debug("Background poll aborted", this.id);
        this.backgroundRequest.status = "aborted";
        this._sendEvent("backgroundModeStateChanged");
        this._sendEvent("aborted");
        return;
      }
      if (error instanceof BackgroundRequestTimeoutError) {
        this._sendEvent("background_poll_timeout");
        return;
      }
      this._sendEvent("error", {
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
      this._close();
    }
  }
}
