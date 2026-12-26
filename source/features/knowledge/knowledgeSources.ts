import type { Agent } from "../../shared/types";
import { tryParseJson } from "../../shared/utils/data.ts";

export const buildKnowledgeSourceCards = ({ query, data }: { query: any; data: any }) => {
  const parsedJson = tryParseJson(
    data.match(/<KB_QUERY_RESULT>([\s\S]*?)<\/KB_QUERY_RESULT>/)?.[1],
  );
  const sources = parsedJson?.sources || [];
  return sources?.length
    ? {
        data: {
          title: `"${query}"`,
          cards: sources.map((source: any) => ({
            id: source.documentID,
            title: source.sourceSummary?.title || source.documentName,
            description:
              source.sourceSummary?.description || `${source.sourceName} - ${source.sourceType}`,
            icon: source.sourceSummary?.icon,
            image: source.sourceSummary?.image,
            link: source.sourceSummary?.link,
          })),
        },
        type: "cards",
      }
    : {
        type: "hidden",
      };
};

export const TRAINING_DATA_ACCESSIBILITY = {
  NONE: "NONE",
  ALL: "ALL",
  WITH_TAGS: "WITH_TAGS",
};

export const getTrainingDataQuery = (character: Agent) => {
  if (!character)
    return {
      shouldQueryTrainingData: false,
      tags: [],
    };
  const usesTags = character.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS;
  const list = Array.isArray(character.trainingDataTags)
    ? character.trainingDataTags
        .filter((trainingDataTag: any) => typeof trainingDataTag == "string")
        .map((trainingDataTag: any) => trainingDataTag.trim())
        .filter(Boolean)
    : [];
  const tags = usesTags ? list : undefined;
  const hasNoTags = list.length === 0;
  return {
    shouldQueryTrainingData:
      character.trainingDataAcessibility !== TRAINING_DATA_ACCESSIBILITY.NONE &&
      !(usesTags && hasNoTags),
    tags,
  };
};
