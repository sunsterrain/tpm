import {
  parseMemoryPage,
  cloneMemoryList,
  matchesMemoryScope,
  c,
} from "../MemoryCommandRuntime.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
export const handleStoreDetail = ({
  store,
  detail,
  scope = "global",
  entityID = null,
  source = "runtime_tool",
  sourceChatID = null,
}) => {
  let { title } = parseMemoryPage(detail),
    a = cloneMemoryList(store),
    m = "global" === scope ? null : entityID,
    f = a.find(
      (e) =>
        matchesMemoryScope(e, {
          scope,
          entityID: m,
        }) && c(e).title.toLowerCase() === title.toLowerCase(),
    );
  if (f) {
    f.detail = detail;
    f.updatedAt = new Date().toISOString();
    f.syncedAt = null;
    return {
      store: a,
      memory: f,
      deduped: true,
    };
  }
  let h = new Date().toISOString(),
    g = {
      id: `m-${uuidv4().slice(0, 8)}`,
      detail,
      scope,
      entityID: m,
      source,
      sourceChatID,
      createdAt: h,
      updatedAt: h,
      syncedAt: null,
    };
  a.push(g);
  return {
    store: a,
    memory: g,
    deduped: false,
  };
};
