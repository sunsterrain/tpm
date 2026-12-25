import { DEFAULT_MEMORY_QUERY_LIMIT, f, c } from "../MemoryCommandRuntime.jsx";
import { handleTextQuery } from "./handleTextQuery.jsx";
export const handleStoreQuery = ({
  store,
  query,
  scope,
  scopes,
  limit = DEFAULT_MEMORY_QUERY_LIMIT,
}) => {
  const trimmed = String(query || "").trim();
  if (!trimmed) return [];
  let items = f({
    store,
    scopes,
  });
  if (scope) {
    items = items.filter((item) => item.scope === scope);
  }
  const lowerCased = trimmed.toLowerCase();
  const matchingMemories = [];
  for (const memory of items) {
    const { title, description } = c(memory);
    const detail = memory.detail;
    if (
      !`${title}
${detail}`
        .toLowerCase()
        .includes(lowerCased)
    )
      continue;
    const isDetailMatch = detail.toLowerCase().includes(lowerCased);
    const handleTextQueryResult = handleTextQuery({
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
            line: handleTextQueryResult.line,
          }
        : {}),
      snippet: isDetailMatch ? handleTextQueryResult.snippet : title,
    });
    if (matchingMemories.length >= limit) break;
  }
  return matchingMemories;
};
