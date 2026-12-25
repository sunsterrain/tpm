import { tryParseJson } from "../../ChatUtilities.jsx";
import {
  handleParamsGetAttachmentsByIDs,
  AttachmentCommandError,
} from "../../attachments/AttachmentCommandRuntime.jsx";
import { ATTACHMENTS_PLUGIN } from "../../state/ApplicationConstants.jsx";
export async function attachmentCmdHandler({ callID, params, modelInfo }) {
  const tryParseJsonResult =
    typeof params == "string" ? tryParseJson(params) : params;
  try {
    const handleParamsGetAttachmentsByIDsResult =
      await handleParamsGetAttachmentsByIDs({
        params: tryParseJsonResult,
        getAttachmentsByIDs: async (attachmentIDs) =>
          await this._createPresignedURLsForAttachments(
            await this.getAttachmentsByIDs(attachmentIDs),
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
  } catch (error) {
    if (!(error instanceof AttachmentCommandError)) {
      console.error("attachment_cmd error", error);
    }
    return this._toolErrorMessage({
      name: ATTACHMENTS_PLUGIN.id,
      callID,
      message:
        error instanceof AttachmentCommandError
          ? error.message
          : "Unable to run the attachment command. Please try again.",
      pluginUUID: ATTACHMENTS_PLUGIN.uuid,
    });
  }
}
