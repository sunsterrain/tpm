export const DATA_TYPE_LABELS: Record<string, any> = {
  CHAT: "Chats",
  PROMPT: "Prompts",
  CHARACTER: "Agents",
  PLUGIN: "Plugins",
  BLOB: "Files",
  KB: "KB",
  RECENTLY_DELETED: "Recently deleted",
};

export const DATA_TYPE_LABEL_MESSAGES: Record<string, any> = {
  CHAT: {
    id: "8Q-lLG" /* Chats */,
  },
  PROMPT: {
    id: "Qmr3jO" /* Prompts */,
  },
  CHARACTER: {
    id: "8Uv5e6" /* Agents */,
  },
  PLUGIN: {
    id: "ohUJJM" /* Plugins */,
  },
  BLOB: {
    id: "sER-bs" /* Files */,
  },
  KB: {
    id: "FIkhWn" /* KB */,
  },
  RECENTLY_DELETED: {
    id: "lQhbeI" /* Recently deleted */,
  },
};

export const RESOURCE_TYPE_LABEL_MESSAGES: Record<string, any> = {
  CHAT: {
    id: "5j4DOc" /* chats */,
  },
  PROMPT: {
    id: "Ad1kG_" /* prompts */,
  },
  CHARACTER: {
    id: "ftfADk" /* agents */,
  },
  PLUGIN: {
    id: "eTB1Zi" /* plugins */,
  },
  BLOB: {
    id: "49BbAW" /* files */,
  },
  KB: {
    id: "MwRsd_" /* kb */,
  },
  RECENTLY_DELETED: {
    id: "y3o7dq" /* recently deleted */,
  },
};

export const resourceTypes = {
  CHAT: "CHAT",
  PROMPT: "PROMPT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  BLOB: "BLOB",
  KB: "KB",
  RECENTLY_DELETED: "RECENTLY_DELETED",
};

export const shareTypes = {
  CHAT: "CHAT",
  CHARACTER: "CHARACTER",
  PLUGIN: "PLUGIN",
  ARTIFACT: "ARTIFACT",
};

export const SYNC_SECTIONS = [
  "profile",
  "preferences",
  "modelSettings",
  "keyboardShortcuts",
  "customModels",
  "latestSeenUpdate",
  "pluginSettings",
  "characters",
  "prompts",
  "apiKeys",
];

export const defaultExportSelections: Record<string, any> = {
  chats: true,
  prompts: true,
  characters: true,
  plugins: true,
  profile: true,
  preferences: true,
  modelSettings: true,
  keyboardShortcuts: true,
  customModels: true,
  latestSeenUpdate: true,
  pluginSettings: true,
  attachments: true,
  apiKeys: true,
};

/** Public page of a shared chat, agent, artifact or plugin. */
export function getSharedResourceURL(shareType: string | boolean, item: any) {
  if (shareType === shareTypes.CHAT) return `/share/${item.id}`;
  if (shareType === shareTypes.CHARACTER) return `/characters/${item.id}`;
  if (shareType === shareTypes.ARTIFACT) return `/artifacts/${item.id}`;
  return `/plugins/${item.id}`;
}
