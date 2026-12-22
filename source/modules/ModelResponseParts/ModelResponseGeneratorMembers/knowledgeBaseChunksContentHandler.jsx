import { READ_KB_DOCUMENT_PLUGIN } from "../../state/ApplicationConstants.jsx";
export async function knowledgeBaseChunksContentHandler({ callID, params }) {
  const callback = (value) =>
    this._toolErrorMessage({
      name: READ_KB_DOCUMENT_PLUGIN.id,
      callID,
      message:
        value ||
        "Unable to get chunks content from the knowledge base. Please try again or contact support.",
    });
  try {
    const parsed = JSON.parse(params);
    const { documentID, chunkIndex, chunkCount } = parsed;
    const knowledgeBaseChunksContent = await this.getKnowledgeBaseChunksContent(
      {
        documentID,
        chunkIndex,
        chunkCount,
      },
    );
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
    return callback();
  }
}
