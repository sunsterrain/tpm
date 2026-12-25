import { tryParseJson } from "../../../../shared/utils/data.js";
import {
  handleParamsGetAttachmentsByIDs,
  AttachmentCommandError,
} from "../../../attachments/AttachmentCommandRuntime.js";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.js";

export async function attachmentCmdHandler({ callID, params, modelInfo }) {
  const parsedJson = typeof params == "string" ? tryParseJson(params) : params;
  try {
    const paramsGetAttachmentsByIDs = await handleParamsGetAttachmentsByIDs({
      params: parsedJson,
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
      content: paramsGetAttachmentsByIDs,
      pluginUUID: ATTACHMENTS_PLUGIN.uuid,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: parsedJson,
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
