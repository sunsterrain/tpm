import sizeof from "object-sizeof";

export function splitIntoExportParts(
  itemsToChunk: any,
  {
    chunkSize = 500,
    maxJSONSize = 100 * 1024 * 1024,
  }: { chunkSize?: number; maxJSONSize?: any } = {},
) {
  if (!Array.isArray(itemsToChunk) || itemsToChunk.length === 0) return itemsToChunk;
  const chunks: any[] = [];
  let chunkStart = 0;
  while (chunkStart < itemsToChunk.length) {
    let endIndex = Math.min(chunkStart + chunkSize, itemsToChunk.length);
    let partItems = itemsToChunk.slice(chunkStart, endIndex);
    let jsonSize = sizeof(partItems);
    while (jsonSize > maxJSONSize && partItems.length > 1) {
      endIndex = chunkStart + Math.floor(partItems.length / 2);
      partItems = itemsToChunk.slice(chunkStart, endIndex);
      jsonSize = sizeof(partItems);
    }
    if (jsonSize > maxJSONSize && partItems.length === 1) {
      console.warn(`Single item at index ${chunkStart} exceeds size limit (${jsonSize} bytes)`);
    }
    chunks.push(partItems);
    chunkStart = endIndex;
  }
  return chunks;
}
