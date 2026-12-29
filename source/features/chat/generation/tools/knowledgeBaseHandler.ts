import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Agent, Message } from "../../../../shared/types";
import {
  SEARCH_KB_PLUGIN,
  SEARCH_KB_PLUGIN_ID,
} from "../../../../shared/constants/ApplicationConstants.ts";
import {
  getTrainingDataQuery,
  buildKnowledgeSourceCards,
} from "../../../knowledge/knowledgeSources.ts";

export async function knowledgeBaseHandler(
  generator: ModelResponseGenerator,
  { callID, params, agent }: { callID: string; params: string; agent: Agent },
) {
  const returnToolError = (message?: string) =>
    generator._toolErrorMessage({
      name: SEARCH_KB_PLUGIN.id,
      callID,
      message:
        message || "Unable to search for training data. Please try again or contact support.",
    });
  try {
    const query = JSON.parse(params).query;
    const { tags } = getTrainingDataQuery(agent);
    const knowledgeBaseQueryResult = await generator.getKnowledgeBaseQueryResult!({
      query,
      tags,
    });
    return generator._toolMessage({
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
