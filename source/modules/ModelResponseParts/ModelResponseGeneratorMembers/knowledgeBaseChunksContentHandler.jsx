import { READ_KB_DOCUMENT_PLUGIN } from "../../state/ApplicationConstants.jsx";
export async function knowledgeBaseChunksContentHandler({ callID, params }) {
  let callback = (value) =>
    this._toolErrorMessage({
      name: READ_KB_DOCUMENT_PLUGIN.id,
      callID,
      message:
        value ||
        "Unable to get chunks content from the knowledge base. Please try again or contact support.",
    });
  try {
    let parsed = JSON.parse(params),
      { documentID, chunkIndex, chunkCount } = parsed,
      value = await this.getKnowledgeBaseChunksContent({
        documentID,
        chunkIndex,
        chunkCount,
      });
    return this._toolMessage({
      name: READ_KB_DOCUMENT_PLUGIN.id,
      callID,
      content: value,
      pluginResponse: {
        options: null,
        type: "respond_to_ai",
        inputParams: parsed,
      },
    });
  } catch (error2) {
    console.error("knowledge base chunk content error", error2);
    return callback();
  }
}
