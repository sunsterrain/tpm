import {
  BackgroundRequestTimeoutError,
  PollAbortedError,
} from "../../ModelResponse.jsx";
import { pollBackgroundMessage } from "../pollBackgroundMessage.jsx";
import { captureException } from "@sentry/browser";
export async function pollBackgroundMessageResult() {
  if (this.backgroundRequest) {
    if (this.backgroundRequest.status !== "started")
      return void console.warn(
        "Background request is already finished",
        this.backgroundRequest.status,
      );
    try {
      let setTimeoutResult,
        { modelID, characterID, inlineCharacterInfo, functionNamePluginMap } =
          this.backgroundRequest,
        value = await this.getModelByID(modelID);
      if (!value) {
        console.error("Model not found", modelID);
        this._sendEvent("error", {
          code: "model_not_found",
          message: "Model not found: " + modelID,
        });
        return;
      }
      let value2 = this.getProviderWithSettingsByID(value.providerID),
        promise = new Promise((resolve, reject) => {
          setTimeoutResult = setTimeout(() => {
            reject(new BackgroundRequestTimeoutError());
            this.abortController.abort();
          }, this.backgroundRequestTimeout);
        }),
        value3 = await Promise.race([
          pollBackgroundMessage({
            modelInfo: value,
            providerInfo: value2,
            requestID: this.backgroundRequest.id,
            signal: this.abortController.signal,
            pollProgressCallback: () => {
              this._sendEvent("backgroundPolled");
            },
          }),
          promise,
        ]).finally(() => clearTimeout(setTimeoutResult));
      if (!value3) return void this._sendEvent("aborted");
      if (value3.error)
        return void this._sendEvent("error", {
          code: "model_provider_error",
          message: value3.error,
        });
      await this._processMessageResult(value3, {
        modelInfo: value,
        characterID,
        inlineCharacterInfo,
        functionNamePluginMap,
      });
      this.backgroundRequest.status = "completed";
      this._sendEvent("backgroundModeStateChanged");
      this._sendEvent("finished", {
        reason: "success",
      });
    } catch (error2) {
      if (error2 instanceof PollAbortedError) {
        console.debug("Background poll aborted", this.id);
        this.backgroundRequest.status = "aborted";
        this._sendEvent("backgroundModeStateChanged");
        this._sendEvent("aborted");
        return;
      }
      if (error2 instanceof BackgroundRequestTimeoutError)
        return void this._sendEvent("background_poll_timeout");
      this._sendEvent("error", {
        code: "internal",
        message:
          "Internal error. Please try again or contact support. Technical details: " +
          error2?.message,
      });
      captureException(
        Error("ModelResponseGeneratorError: " + error2.message, {
          cause: error2,
        }),
      );
    } finally {
      this._close();
    }
  }
}
