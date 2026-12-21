import { tryParseJson } from "../../ChatUtilities.jsx";
import {
  handleParamsGetAttachmentsByIDs,
  AttachmentCommandError,
} from "../../attachments/AttachmentCommandRuntime.jsx";
import { ATTACHMENTS_PLUGIN } from "../../state/ApplicationConstants.jsx";
export async function attachmentCmdHandler({ callID, params, modelInfo }) {
  let tryParseJsonResult =
    "string" == typeof params ? tryParseJson(params) : params;
  try {
    let handleParamsGetAttachmentsByIDsResult =
      await handleParamsGetAttachmentsByIDs({
        params: tryParseJsonResult,
        getAttachmentsByIDs: async (value) =>
          await this._createPresignedURLsForAttachments(
            await this.getAttachmentsByIDs(value),
          ),
        modelInfo,
        cacheController: this.cacheController,
        blobStorageController: this.blobStorageController,
      });
    return this._toolMessage({
      name: ATTACHMENTS_PLUGIN.id,
      callID,
      content: handleParamsGetAttachmentsByIDsResult,
      pluginUUID: ATTACHMENTS_PLUGIN.uuid,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: tryParseJsonResult,
      },
    });
  } catch (error2) {
    error2 instanceof AttachmentCommandError ||
      console.error("attachment_cmd error", error2);
    return this._toolErrorMessage({
      name: ATTACHMENTS_PLUGIN.id,
      callID,
      message:
        error2 instanceof AttachmentCommandError
          ? error2.message
          : "Unable to run the attachment command. Please try again.",
      pluginUUID: ATTACHMENTS_PLUGIN.uuid,
    });
  }
}
