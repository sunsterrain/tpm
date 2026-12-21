import { DEFAULT_MEMORY_QUERY_LIMIT, f, c } from "../MemoryCommandRuntime.jsx";
import { handleTextQuery } from "./handleTextQuery.jsx";
export const handleStoreQuery = ({
  store,
  query,
  scope,
  scopes,
  limit = DEFAULT_MEMORY_QUERY_LIMIT,
}) => {
  let s = String(query || "").trim();
  if (!s) return [];
  let a = f({
    store,
    scopes,
  });
  scope && (a = a.filter((e) => e.scope === scope));
  let l = s.toLowerCase(),
    d = [];
  for (let e of a) {
    let { title, description } = c(e),
      detail = e.detail;
    if (
      !`${title}
${detail}`
        .toLowerCase()
        .includes(l)
    )
      continue;
    let i = detail.toLowerCase().includes(l),
      a = handleTextQuery({
        text: i ? detail : title,
        query: s,
      });
    d.push({
      id: e.id,
      title,
      description,
      scope: e.scope,
      ...(i
        ? {
            line: a.line,
          }
        : {}),
      snippet: i ? a.snippet : title,
    });
    if (d.length >= limit) break;
  }
  return d;
};
