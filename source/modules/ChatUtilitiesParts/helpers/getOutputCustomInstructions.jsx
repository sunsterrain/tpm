export function getOutputCustomInstructions(value2) {
  let outputCustomInstructions = value2?.outputCustomInstructions;
  return typeof outputCustomInstructions == "string"
    ? outputCustomInstructions.trim()
    : "";
}
