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
  const clonedStore = cloneMemoryList(store);
  const scopedEntityID = scope === "global" ? null : entityID;
  const found = clonedStore.find(
    (item) =>
      matchesMemoryScope(item, {
        scope,
        entityID: scopedEntityID,
      }) && getMemoryTitleAndDescription(item).title.toLowerCase() === title.toLowerCase(),
  );
  if (found) {
    found.detail = detail;
    found.updatedAt = new Date().toISOString();
    found.syncedAt = null;
    return {
      store: clonedStore,
      memory: found,
      deduped: true,
    };
  }
  const createdAt = new Date().toISOString();
  const memory = {
    id: `m-${uuidv4().slice(0, 8)}`,
    detail,
    scope,
    entityID: scopedEntityID,
    source,
    sourceChatID,
    createdAt,
    updatedAt: createdAt,
    syncedAt: null,
  };
  clonedStore.push(memory);
  return {
    store: clonedStore,
    memory,
    deduped: false,
  };
};
