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
