import {
  SEARCH_KB_PLUGIN,
  SEARCH_KB_PLUGIN_ID,
} from "../../../../shared/constants/ApplicationConstants.js";
import {
  getTrainingDataQuery,
  buildKnowledgeSourceCards,
} from "../../../knowledge/knowledgeSources.js";

export async function knowledgeBaseHandler({ callID, params, agent }) {
  const returnToolError = (message) =>
    this._toolErrorMessage({
      name: SEARCH_KB_PLUGIN.id,
      callID,
      message:
        message ||
        "Unable to search for training data. Please try again or contact support.",
    });
  try {
    const query = JSON.parse(params).query;
    const { tags } = getTrainingDataQuery(agent);
    const knowledgeBaseQueryResult = await this.getKnowledgeBaseQueryResult({
      query,
      tags,
    });
    return this._toolMessage({
      name: SEARCH_KB_PLUGIN_ID,
      callID,
      content: knowledgeBaseQueryResult,
      pluginResponse: buildKnowledgeSourceCards({
        query,
        data: knowledgeBaseQueryResult,
      }),
    });
  } catch (error) {
    console.error("knowledge base error", error);
    return returnToolError();
  }
}
