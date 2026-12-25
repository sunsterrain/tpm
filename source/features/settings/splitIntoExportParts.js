import sizeof from "object-sizeof";

export function splitIntoExportParts(
  itemsToChunk,
  { chunkSize = 500, maxJSONSize = 0x6400000 } = {},
) {
  if (!Array.isArray(itemsToChunk) || itemsToChunk.length === 0) return itemsToChunk;
  const chunks = [];
  let number = 0;
  while (number < itemsToChunk.length) {
    let endIndex = Math.min(number + chunkSize, itemsToChunk.length);
    let sliced = itemsToChunk.slice(number, endIndex);
    let jsonSize = sizeof(sliced);
    while (jsonSize > maxJSONSize && sliced.length > 1) {
      endIndex = number + Math.floor(sliced.length / 2);
      sliced = itemsToChunk.slice(number, endIndex);
      jsonSize = sizeof(sliced);
    }
    if (jsonSize > maxJSONSize && sliced.length === 1) {
      console.warn(`Single item at index ${number} exceeds size limit (${jsonSize} bytes)`);
    }
    chunks.push(sliced);
    number = endIndex;
  }
  return chunks;
}
