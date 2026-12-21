export function getOutputCustomInstructions(value2) {
  let outputCustomInstructions = value2?.outputCustomInstructions;
  return "string" == typeof outputCustomInstructions
    ? outputCustomInstructions.trim()
    : "";
}
