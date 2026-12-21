import { DEFAULT_MEMORY_QUERY_LIMIT, f, c } from "../MemoryCommandRuntime.jsx";
import { handleTextQuery } from "./handleTextQuery.jsx";
export const handleStoreQuery = ({
  store,
  query,
  scope,
  scopes,
  limit = DEFAULT_MEMORY_QUERY_LIMIT,
}) => {
  let trimmed = String(query || "").trim();
  if (!trimmed) return [];
  let items = f({
    store,
    scopes,
  });
  scope && (items = items.filter((item) => item.scope === scope));
  let lowerCased = trimmed.toLowerCase(),
    items2 = [];
  for (let item of items) {
    let { title, description } = c(item),
      detail = item.detail;
    if (
      !`${title}
${detail}`
        .toLowerCase()
        .includes(lowerCased)
    )
      continue;
    let value = detail.toLowerCase().includes(lowerCased),
      handleTextQueryResult = handleTextQuery({
        text: value ? detail : title,
        query: trimmed,
      });
    items2.push({
      id: item.id,
      title,
      description,
      scope: item.scope,
      ...(value
        ? {
            line: handleTextQueryResult.line,
          }
        : {}),
      snippet: value ? handleTextQueryResult.snippet : title,
    });
    if (items2.length >= limit) break;
  }
  return items2;
};
