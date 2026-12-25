import {
  parseMemoryPage,
  cloneMemoryList,
  matchesMemoryScope,
  getMemoryTitleAndDescription,
} from "./memoryCommandRuntimeHelpers.js";
import { v4 as uuidv4 } from "uuid";

export const handleStoreDetail = ({
  store,
  detail,
  scope = "global",
  entityID = null,
  source = "runtime_tool",
  sourceChatID = null,
}) => {
  const { title } = parseMemoryPage(detail);
  const store2 = cloneMemoryList(store);
  const entityID2 = scope === "global" ? null : entityID;
  const found = store2.find(
    (item) =>
      matchesMemoryScope(item, {
        scope,
        entityID: entityID2,
      }) &&
      getMemoryTitleAndDescription(item).title.toLowerCase() ===
        title.toLowerCase(),
  );
  if (found) {
    found.detail = detail;
    found.updatedAt = new Date().toISOString();
    found.syncedAt = null;
    return {
      store: store2,
      memory: found,
      deduped: true,
    };
  }
  const createdAt = new Date().toISOString();
  const memory = {
    id: `m-${uuidv4().slice(0, 8)}`,
    detail,
    scope,
    entityID: entityID2,
    source,
    sourceChatID,
    createdAt,
    updatedAt: createdAt,
    syncedAt: null,
  };
  store2.push(memory);
  return {
    store: store2,
    memory,
    deduped: false,
  };
};
