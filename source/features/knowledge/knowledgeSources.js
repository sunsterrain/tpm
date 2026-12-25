import { tryParseJson } from "../../shared/utils/data.js";

export const buildKnowledgeSourceCards = ({ query, data }) => {
  const tryParseJsonResult = tryParseJson(
    data.match(/<KB_QUERY_RESULT>([\s\S]*?)<\/KB_QUERY_RESULT>/)?.[1],
  );
  const sources = tryParseJsonResult?.sources || [];
  return sources?.length
    ? {
        data: {
          title: `"${query}"`,
          cards: sources.map((source) => ({
            id: source.documentID,
            title: source.sourceSummary?.title || source.documentName,
            description:
              source.sourceSummary?.description ||
              `${source.sourceName} - ${source.sourceType}`,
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

export const getTrainingDataQuery = (character) => {
  if (!character)
    return {
      shouldQueryTrainingData: false,
      tags: [],
    };
  const matches =
    character.trainingDataAcessibility ===
    TRAINING_DATA_ACCESSIBILITY.WITH_TAGS;
  const list = Array.isArray(character.trainingDataTags)
    ? character.trainingDataTags
        .filter((trainingDataTag) => typeof trainingDataTag == "string")
        .map((trainingDataTag) => trainingDataTag.trim())
        .filter(Boolean)
    : [];
  const tags = matches ? list : undefined;
  const matches2 = list.length === 0;
  return {
    shouldQueryTrainingData:
      character.trainingDataAcessibility !== TRAINING_DATA_ACCESSIBILITY.NONE &&
      !(matches && matches2),
    tags,
  };
};
