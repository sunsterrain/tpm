import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Model } from "../../../../shared/types";
import { tryParseJson } from "../../../../shared/utils/data.ts";
import {
  runAttachmentCommand,
  AttachmentCommandError,
} from "../../../attachments/AttachmentCommandRuntime.ts";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import { createPresignedURLsForAttachments } from "./createPresignedURLsForAttachments.ts";

export async function attachmentCmdHandler(
  generator: ModelResponseGenerator,
  { callID, params, modelInfo }: { callID: string; params: Record<string, any>; modelInfo: Model },
) {
  const parsedJson = typeof params == "string" ? tryParseJson(params) : params;
  try {
    const commandResult = await runAttachmentCommand({
      params: parsedJson,
      getAttachmentsByIDs: async (attachmentIDs: any[]) =>
        await createPresignedURLsForAttachments(
          generator,
          await generator.getAttachmentsByIDs(attachmentIDs),
        ),
      modelInfo,
      cacheController: generator.cacheController,
      blobStorageController: generator.blobStorageController,
    });
    return generator._toolMessage({
      name: ATTACHMENTS_PLUGIN.id,
      callID,
      content: commandResult,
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
    return generator._toolErrorMessage({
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
