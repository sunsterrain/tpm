export const buildTrainingFilesPrompt = (props) =>
  props
    .map((prop) =>
      [
        "",
        `<TRAINING_FILE name="${prop.metadata?.name}">`,
        prop.text,
        "</TRAINING_FILE>\n",
      ].join("\n"),
    )
    .join("\n");
