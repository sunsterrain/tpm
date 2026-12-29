/** Finds the next `{{placeholder}}` that lies completely between two positions in the text. */
export function findNextPlaceholder(text: string, start: number, end: any) {
  const opening = text.indexOf("{{", start);
  if (opening === -1) return null;
  const closing = text.indexOf("}}", opening);
  if (closing === -1 || closing + 2 > end) return null;
  return { start: opening, end: closing + 2 };
}
