import {
  SEARCH_KB_PLUGIN,
  SEARCH_KB_PLUGIN_ID,
} from "../../state/ApplicationConstants.jsx";
import { getTrainingDataQuery, handleQueryData } from "../../ChatUtilities.jsx";
export async function knowledgeBaseHandler({ callID, params, agent }) {
  let callback = (value) =>
    this._toolErrorMessage({
      name: SEARCH_KB_PLUGIN.id,
      callID,
      message:
        value ||
        "Unable to search for training data. Please try again or contact support.",
    });
  try {
    let query = JSON.parse(params).query,
      { tags } = getTrainingDataQuery(agent),
      value = await this.getKnowledgeBaseQueryResult({
        query,
        tags,
      });
    return this._toolMessage({
      name: SEARCH_KB_PLUGIN_ID,
      callID,
      content: value,
      pluginResponse: handleQueryData({
        query,
        data: value,
      }),
    });
  } catch (error2) {
    console.error("knowledge base error", error2);
    return callback();
  }
}
