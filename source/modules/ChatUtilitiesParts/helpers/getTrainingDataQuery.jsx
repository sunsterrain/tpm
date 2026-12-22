export let TRAINING_DATA_ACCESSIBILITY = {
  NONE: "NONE",
  ALL: "ALL",
  WITH_TAGS: "WITH_TAGS",
};
export let getTrainingDataQuery = (value2) => {
  if (!value2)
    return {
      shouldQueryTrainingData: false,
      tags: [],
    };
  let matches =
      value2.trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS,
    list = Array.isArray(value2.trainingDataTags)
      ? value2.trainingDataTags
          .filter((trainingDataTag) => typeof trainingDataTag == "string")
          .map((item) => item.trim())
          .filter(Boolean)
      : [],
    value3 = matches ? list : undefined,
    matches2 = list.length === 0;
  return {
    shouldQueryTrainingData:
      value2.trainingDataAcessibility !== TRAINING_DATA_ACCESSIBILITY.NONE &&
      !(matches && matches2),
    tags: value3,
  };
};
