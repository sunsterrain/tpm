import {
  parseMemoryPage,
  cloneMemoryList,
  matchesMemoryScope,
  getMemoryTitleAndDescription,
} from "./memoryCommandRuntimeHelpers.ts";
import { v4 as uuidv4 } from "uuid";

export const saveMemoryPage = ({
  store,
  detail,
  scope = "global",
  entityID = null,
  source = "runtime_tool",
  sourceChatID = null,
}: {
  store: any[];
  detail: string;
  scope?: string;
  entityID?: string | null;
  source?: string;
  sourceChatID?: string | null;
}) => {
  const { title } = parseMemoryPage(detail);
  const clonedStore = cloneMemoryList(store);
  const scopedEntityID = scope === "global" ? null : entityID;
  const savedMemory = clonedStore.find(
    (item: any) =>
      matchesMemoryScope(item, {
        scope,
        entityID: scopedEntityID,
      }) && getMemoryTitleAndDescription(item).title.toLowerCase() === title.toLowerCase(),
  );
  if (savedMemory) {
    savedMemory.detail = detail;
    savedMemory.updatedAt = new Date().toISOString();
    savedMemory.syncedAt = null;
    return {
      store: clonedStore,
      memory: savedMemory,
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
