import {
  DEFAULT_MEMORY_QUERY_LIMIT,
  filterMemoriesByScopes,
  getMemoryTitleAndDescription,
} from "./memoryCommandRuntimeHelpers.ts";
import { getMatchSnippet } from "./getMatchSnippet.ts";

export const searchMemories = ({
  store,
  query,
  scope,
  scopes,
  limit = DEFAULT_MEMORY_QUERY_LIMIT,
}: {
  store: any;
  query: any;
  scope: any;
  scopes?: string[];
  limit?: number;
}) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return [];
  let memories = filterMemoriesByScopes({
    store,
    scopes,
  });
  if (scope) {
    memories = memories.filter((item: any) => item.scope === scope);
  }
  const lowerCased = trimmed.toLowerCase();
  const matchingMemories: any[] = [];
  for (const memory of memories) {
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
    const textQuery = getMatchSnippet({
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
