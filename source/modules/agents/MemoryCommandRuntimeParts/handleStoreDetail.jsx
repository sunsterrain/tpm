import { l, u, p, c } from "../MemoryCommandRuntime.jsx";
import { UuidUtilities_f2 } from "../../state/UuidUtilities.jsx";
export const handleStoreDetail = ({
  store,
  detail,
  scope = "global",
  entityID = null,
  source = "runtime_tool",
  sourceChatID = null
}) => {
  let {
      title
    } = l(detail),
    a = u(store),
    m = "global" === scope ? null : entityID,
    f = a.find(e => p(e, {
      scope,
      entityID: m
    }) && c(e).title.toLowerCase() === title.toLowerCase());
  if (f) return f.detail = detail, f.updatedAt = new Date().toISOString(), f.syncedAt = null, {
    store: a,
    memory: f,
    deduped: true
  };
  let h = new Date().toISOString(),
    g = {
      id: `m-${UuidUtilities_f2().slice(0, 8)}`,
      detail,
      scope,
      entityID: m,
      source,
      sourceChatID,
      createdAt: h,
      updatedAt: h,
      syncedAt: null
    };
  return a.push(g), {
    store: a,
    memory: g,
    deduped: false
  };
};
