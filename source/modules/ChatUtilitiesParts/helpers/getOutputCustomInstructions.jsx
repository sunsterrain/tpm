export function getOutputCustomInstructions(chatParams) {
  const outputCustomInstructions = chatParams?.outputCustomInstructions;
  return typeof outputCustomInstructions == "string"
    ? outputCustomInstructions.trim()
    : "";
}
