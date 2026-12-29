import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message } from "../../../../shared/types";
import { READ_KB_DOCUMENT_PLUGIN } from "../../../../shared/constants/ApplicationConstants.ts";

export async function knowledgeBaseChunksContentHandler(
  this: ModelResponseGenerator,
  { callID, params }: { callID: string; params: string },
) {
  const returnToolError = (message?: string) =>
    this._toolErrorMessage({
      name: READ_KB_DOCUMENT_PLUGIN.id,
      callID,
      message:
        message ||
        "Unable to get chunks content from the knowledge base. Please try again or contact support.",
    });
  try {
    const parsed = JSON.parse(params);
    const { documentID, chunkIndex, chunkCount } = parsed;
    const knowledgeBaseChunksContent = await this.getKnowledgeBaseChunksContent!({
      documentID,
      chunkIndex,
      chunkCount,
    });
    return this._toolMessage({
      name: READ_KB_DOCUMENT_PLUGIN.id,
      callID,
      content: knowledgeBaseChunksContent,
      pluginResponse: {
        options: null,
        type: "respond_to_ai",
        inputParams: parsed,
      },
    });
  } catch (error) {
    console.error("knowledge base chunk content error", error);
    return returnToolError();
  }
}
