import type { Folder } from "../../shared/types";
import type { Agent, Chat, ContentPart } from "../../shared/types";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import * as Jszip from "jszip";
import { v4 as uuidv4 } from "uuid";
import { collectSyncedBlobs } from "../../services/storage/ChatStorage.ts";
import { getBlobPresignTokens } from "../attachments/getBlobPresignTokens.ts";
import type { AttachmentMetadata, BlobSyncState } from "../../shared/types";

export const mcpServersConfigExample = `{
  "mcpServers": {
    "my_mcp_server": {
      "command": "npx",
      "args": ["-y", "this is an example server - replace with your own "]
    }
  }
}`;

export class ZipBatchWriter {
  declare batchSize: any;
  declare fileCount: any;
  declare filename: any;
  declare includeMetadata: any;
  declare metadata: Record<string, any>;
  declare pendingFiles: any;
  declare zip: any;

  constructor(writerOptions: Record<string, any> = {}) {
    this.zip = new (Jszip as any).default();
    this.pendingFiles = [];
    this.fileCount = 0;
    this.batchSize = writerOptions.batchSize || 10;
    this.filename = writerOptions.filename || `download_${Date.now()}.zip`;
    this.metadata = {};
    this.includeMetadata = writerOptions.includeMetadata !== false;
  }
  queueFile(path: string, contentProvider: any, fileOptions: Record<string, any> = {}) {
    if (!(typeof contentProvider != "string" || path.includes("."))) {
      path = `${path}.txt`;
    }
    this.pendingFiles.push({
      path,
      contentProvider,
      options: fileOptions,
    });
    return this;
  }
  async _processBatch() {
    const batch = this.pendingFiles.splice(0, this.batchSize);
    for (const item of batch) {
      try {
        let text =
          typeof item.contentProvider == "function"
            ? await item.contentProvider()
            : item.contentProvider;
        if (text == null) continue;
        let mimeType = item.options.mimeType || "application/octet-stream";
        if (text instanceof Blob) {
          mimeType = text.type || mimeType;
        }
        let lastModified = null;
        if (text instanceof File) {
          lastModified = text.lastModified;
        }
        this.metadata[item.path] = {
          type: mimeType,
          size: text.size || (typeof text == "string" ? text.length : 0),
          lastModified: lastModified || Date.now(),
        };
        const parts = item.path.split("/");
        const last = parts.pop();
        let zip = this.zip;
        for (const part of parts) {
          if (part) {
            zip = zip.folder(part);
          }
        }
        const zipOptions: any = {
          compression: item.options.compression || "DEFLATE",
          compressionOptions: {
            level: item.options.compressionLevel || 1,
          },
        };
        if (typeof text == "string") {
          zipOptions.binary = false;
          if (!item.options.compressionLevel) {
            zipOptions.compressionOptions.level = 6;
          }
          this.metadata[item.path].type = item.options.mimeType || "text/plain";
        } else if (typeof text != "object" || text instanceof Blob || text instanceof ArrayBuffer) {
          if (text instanceof Blob) {
            zipOptions.binary = true;
            if (this._isCompressedType(mimeType)) {
              zipOptions.compression = "STORE";
            }
          } else if (text instanceof ArrayBuffer || text instanceof Uint8Array)
            zipOptions.binary = true;
          else {
            text = String(text);
            zipOptions.binary = false;
            this.metadata[item.path].type = "text/plain";
          }
        } else {
          text = JSON.stringify(text, null, 2);
          zipOptions.binary = false;
          if (!item.options.compressionLevel) {
            zipOptions.compressionOptions.level = 6;
          }
          this.metadata[item.path].type = "application/json";
        }
        zip.file(last, text, zipOptions);
        this.fileCount++;
      } catch (error) {
        console.error(`Error processing file ${item.path}:`, error);
      }
    }
    return batch.length;
  }
  async generateZipStreaming(onProgress: (...args: any[]) => any) {
    const length = this.pendingFiles.length;
    let processed = 0;
    while (this.pendingFiles.length > 0) {
      processed += await this._processBatch();
      if (onProgress) {
        onProgress({
          phase: "processing",
          processed,
          total: length,
          percentage: Math.round((processed / length) * 100),
        });
      }
    }
    if (this.includeMetadata && Object.keys(this.metadata).length > 0) {
      this.zip.file("metadata.json", JSON.stringify(this.metadata, null, 2), {
        compression: "DEFLATE",
        compressionOptions: {
          level: 6,
        },
      });
    }
    if (onProgress) {
      onProgress({
        phase: "generating",
        percentage: 0,
      });
    }
    return await this.zip.generateAsync(
      {
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: {
          level: 1,
        },
        streamFiles: true,
      },
      (progressInfo: any) => {
        if (onProgress) {
          onProgress({
            phase: "generating",
            percentage: Math.round(progressInfo.percent),
          });
        }
      },
    );
  }
  async download({
    filename,
    onProgress,
  }: {
    filename: boolean;
    onProgress: () => void;
  }) {
    const blob = await this.generateZipStreaming(onProgress);
    downloadBlob({ blob, fileName: filename || this.filename, revokeDelay: 1000 });
  }
  _isCompressedType(mimeType: string) {
    return [
      "image/jpeg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/webm",
      "audio/mp3",
      "audio/mpeg",
      "application/zip",
      "application/pdf",
    ].includes(mimeType);
  }
  getMetadata() {
    return {
      ...this.metadata,
    };
  }
}

export const DELETE_ALL_CONFIRM_TEXT = "delete all";
export const exportSectionDataGroups = [
  {
    section: "chats",
    data: ["chats"],
  },
  {
    section: "attachments",
    data: [],
  },
  {
    section: "folders",
    data: ["folders"],
  },
  {
    section: "prompts",
    data: ["userPrompts", "promptSettings"],
  },
  {
    section: "characters",
    data: ["userCharacters", "characterSettings"],
  },
  {
    section: "plugins",
    data: [
      "installedPlugins",
      "customSearchEngineID",
      "customSearchAPIKey",
      "userPluginSettings",
      "pluginPresets",
    ],
  },
  {
    section: "profile",
    data: ["userProfiles"],
  },
  {
    section: "preferences",
    data: [
      "hiddenButtons",
      "actionButtonsLabel",
      "streaming",
      "automaticTitle",
      "suggestKeywords",
      "searchEngine",
    ],
  },
  {
    section: "modelSettings",
    data: [
      "defaultModel",
      "defaultSystemMessage",
      "defaultModelParameters",
      "modelIDsOrder",
      "hiddenModelIDs",
    ],
  },
  {
    section: "keyboardShortcuts",
    data: ["keyboardShortcuts"],
  },
  {
    section: "customModels",
    data: ["customModels"],
  },
];

export const collectBlobEntries = async (allData: Record<string, any>) => {
  const blobEntries = new Map<any, any>();
  const addBlobEntry = ({
    blobID,
    metadata,
    sync,
    path,
  }: {
    blobID: string;
    metadata: AttachmentMetadata | undefined;
    sync: { blobID: string | null | undefined; url: string; at: any } | BlobSyncState;
    path: (string | number)[];
  }) => {
    const existingEntry = blobEntries.get(blobID);
    if (existingEntry) {
      existingEntry.metadata = existingEntry.metadata || metadata;
      existingEntry.sync = existingEntry.sync?.url ? existingEntry.sync : sync;
      existingEntry.blobPaths.push(path);
      return;
    }
    const blobEntry = {
      localBlobID: uuidv4(),
      metadata,
      sync,
      blobPaths: [path],
    };
    blobEntries.set(blobID, blobEntry);
  };
  if (Array.isArray(allData.chats)) {
    allData.chats.forEach((chat: Chat, index: number) => {
      collectSyncedBlobs(chat).forEach((syncedBlob) => {
        const blobID = syncedBlob.blobID;
        addBlobEntry({
          blobID,
          metadata: syncedBlob.metadata,
          sync: {
            blobID,
            url: syncedBlob.url,
            at: syncedBlob.syncedAt,
          },
          path: ["chats", index, ...syncedBlob.path],
        });
      });
    });
  }
  if (Array.isArray(allData.userCharacters)) {
    allData.userCharacters.forEach((userCharacter: Agent, index: number) => {
      (userCharacter.trainingFiles || []).forEach((trainingFile: ContentPart, fileIndex) => {
        if (trainingFile?.sync?.blobID) {
          addBlobEntry({
            blobID: trainingFile.sync.blobID,
            metadata: trainingFile.metadata,
            sync: trainingFile.sync,
            path: ["userCharacters", index, "trainingFiles", fileIndex],
          });
        }
      });
    });
  }
  if (Array.isArray(allData.folders)) {
    allData.folders.forEach((folder: Folder, index: number) => {
      (folder.settings?.files || []).forEach((file: any, fileIndex: string | number) => {
        if (file?.sync?.blobID) {
          addBlobEntry({
            blobID: file.sync.blobID,
            metadata: file.metadata,
            sync: file.sync,
            path: ["folders", index, "settings", "files", fileIndex],
          });
        }
      });
    });
  }
  const remoteSyncs = Array.from(blobEntries.values())
    .map((item) => item.sync)
    .filter((sync) => sync?.url && new URL(sync.url).origin !== window.location.origin);
  const presignTokensByBlobID = new Map<any, any>();
  (await getBlobPresignTokens(remoteSyncs)).forEach((blobPresignToken: any) => {
    presignTokensByBlobID.set(blobPresignToken.blobID, blobPresignToken.url);
  });
  return Array.from(blobEntries.values()).map((item) => ({
    ...item,
    sync: {
      ...item.sync,
      url:
        item.sync?.url && new URL(item.sync.url).origin === window.location.origin
          ? item.sync.url
          : presignTokensByBlobID.get(item.sync?.blobID),
    },
  }));
};

export const KEYBOARD_SHORTCUT_LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];
