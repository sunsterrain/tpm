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
    items = cloneMemoryList(store),
    value = "global" === scope ? null : entityID,
    found = items.find(
      (item) =>
        matchesMemoryScope(item, {
          scope,
          entityID: value,
        }) && c(item).title.toLowerCase() === title.toLowerCase(),
    );
  if (found) {
    found.detail = detail;
    found.updatedAt = new Date().toISOString();
    found.syncedAt = null;
    return {
      store: items,
      memory: found,
      deduped: true,
    };
  }
  let value2 = new Date().toISOString(),
    options = {
      id: `m-${uuidv4().slice(0, 8)}`,
      detail,
      scope,
      entityID: value,
      source,
      sourceChatID,
      createdAt: value2,
      updatedAt: value2,
      syncedAt: null,
    };
  items.push(options);
  return {
    store: items,
    memory: options,
    deduped: false,
  };
};
