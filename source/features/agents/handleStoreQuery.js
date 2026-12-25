import {
  DEFAULT_MEMORY_QUERY_LIMIT,
  filterMemoriesByScopes,
  getMemoryTitleAndDescription,
} from "./memoryCommandRuntimeHelpers.js";
import { handleTextQuery } from "./handleTextQuery.js";

export const handleStoreQuery = ({
  store,
  query,
  scope,
  scopes,
  limit = DEFAULT_MEMORY_QUERY_LIMIT,
}) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return [];
  let items = filterMemoriesByScopes({
    store,
    scopes,
  });
  if (scope) {
    items = items.filter((item) => item.scope === scope);
  }
  const lowerCased = trimmed.toLowerCase();
  const matchingMemories = [];
  for (const memory of items) {
    const { title, description } = getMemoryTitleAndDescription(memory);
    const detail = memory.detail;
    if (
      !`${title}
${detail}`
        .toLowerCase()
        .includes(lowerCased)
    )
      continue;
    const isDetailMatch = detail.toLowerCase().includes(lowerCased);
    const textQuery = handleTextQuery({
      text: isDetailMatch ? detail : title,
      query: trimmed,
    });
    matchingMemories.push({
      id: memory.id,
      title,
      description,
      scope: memory.scope,
      ...(isDetailMatch
        ? {
            line: textQuery.line,
          }
        : {}),
      snippet: isDetailMatch ? textQuery.snippet : title,
    });
    if (matchingMemories.length >= limit) break;
  }
  return matchingMemories;
};
