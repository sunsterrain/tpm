import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Plugin, ContentPart, PluginImplementation } from "../../../../shared/types";
import { PluginOutputUploadError } from "../ModelResponse.ts";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";
import { getExtensionFromMimeType } from "../../../attachments/AttachmentContentBuilders.ts";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.ts";
import { formatAttachmentDescription } from "../../../attachments/AttachmentPromptFormatter.ts";
import { v4 as uuidv4 } from "uuid";
import { processToolContentBlocks } from "./processToolContentBlocks.ts";
import { saveOutputAttachments } from "./saveOutputAttachments.ts";

const getPluginOutputSource = (plugin: Plugin, callID: string) => ({
  kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
  pluginUUID: plugin.uuid,
  pluginTitle: plugin.title,
  toolCallID: callID,
});

const isUnsavedImageData = (card: any) =>
  card.type === "image" && card.image?.url?.startsWith("data:image/");

/** Whether a card shows an image that only exists inside the answer and still has to be stored. */
export const hasImagesToSave = (cards: any) =>
  (cards || []).some((card: any) => isUnsavedImageData(card) && !card.image?.syncedAt);

function toImageAttachment(image: any, callID: string) {
  const imageName =
    typeof image.filename == "string" && image.filename.trim()
      ? image.filename
          .trim()
          .replace(/[/\\]/g, "-")
          .replace(/\.[a-z0-9]+$/i, "")
      : "plugin-output-" + callID;
  const mimeType = image.url.split(";")[0].split(":")[1].trim().toLowerCase();
  const extension = getExtensionFromMimeType(mimeType) || mimeType.split("/")[1];
  return {
    id: uuidv4(),
    type: "tm_image_file",
    metadata: {
      name: `${imageName}.${extension}`,
      type: mimeType,
      alt: image.alt,
      base64: image.url,
    },
  };
}

/**
 * Stores the images of the cards in `response` and points the cards at the stored files.
 * Returns the text that tells the model which files were made.
 */
export async function savePluginCardImages(
  generator: ModelResponseGenerator,
  { response, plugin, callID }: { response: any; plugin: Plugin; callID: string },
) {
  try {
    const cardBlocks = response.cards.map((card: any) =>
      isUnsavedImageData(card) ? toImageAttachment(card.image, callID) : card,
    );
    const { blocks, records } = await saveOutputAttachments(generator, {
      blocks: cardBlocks,
      source: getPluginOutputSource(plugin, callID),
    });
    response.cards = blocks.map((block: ContentPart) =>
      block.type === ATTACHMENT_REF_TYPE
        ? {
            ...block,
            image: {
              alt: records.find((attachmentRecord: any) => attachmentRecord.id === block.id)
                ?.metadata?.alt,
            },
          }
        : block,
    );
    if (!records.length) return "";
    return ["", "Files created by this call:", ...records.map(formatAttachmentDescription)].join(
      "\n",
    );
  } catch (error: any) {
    console.error("plugin output upload error", error);
    throw new PluginOutputUploadError(
      `Unable to save plugin output for "${plugin.title}": ${error.message}`,
    );
  }
}

/** Works out what the model is told (`text`) and what is kept with the message (`responseText`). */
export async function describePluginOutput(
  generator: ModelResponseGenerator,
  {
    response,
    outputType,
    resolvedOutputType,
    implementationType,
    plugin,
    callID,
  }: {
    response: any;
    outputType: string;
    resolvedOutputType: string;
    implementationType: PluginImplementation;
    plugin: Plugin;
    callID: string;
  },
) {
  let outputText;
  let responseText = response === undefined ? "[Empty]" : response;
  if (resolvedOutputType === "render_markdown")
    outputText = "The output has been rendered to the user in markdown format.";
  else if (resolvedOutputType === "render_html")
    outputText = "The output has been rendered to the user in HTML format.";
  else if (resolvedOutputType === "cards")
    outputText =
      "The tool output has already been displayed to the user directly below the tool call. Do NOT repeat, embed, or link the output again in your reply; only add a short comment if needed.";
  else if (resolvedOutputType === "respond_to_ai") {
    if (["mcp", "mcp_http"].includes(implementationType)) {
      outputText = response.content || [];
      responseText = undefined;
    } else if (outputType === "content_blocks") {
      if (
        !Array.isArray(response?.content) ||
        response.content.some((item: any) => !item || typeof item.type != "string")
      )
        throw Error(
          "Structured output must be an object with a content array of blocks, each with a type.",
        );
      outputText = await processToolContentBlocks(generator, {
        content: response.content,
        callID,
        pluginItem: plugin,
        source: getPluginOutputSource(plugin, callID),
      });
      responseText = undefined;
    } else {
      outputText = typeof response == "string" ? response : JSON.stringify(response, null, 2) || "";
      if (typeof response == "string") {
        responseText = undefined;
      }
    }
  } else outputText = "Error: Invalid output type";
  return { text: outputText, responseText };
}
