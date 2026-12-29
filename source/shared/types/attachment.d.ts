/** Where a content block came from. See BLOCK_SOURCE in services/storage/chatStorageHelpers.ts. */
export type AttachmentSourceKind =
  | "user_upload"
  | "plugin_output"
  | "assistant_output"
  | "internal";

export interface AttachmentMetadata {
  name?: string;
  type?: string;
  size?: number;
  /** Key of the file in browser storage, saved there as `BLOB_<localBlobID>`. */
  localBlobID?: string;
  base64?: string;
  fileFormat?: string;
  width?: number;
  height?: number;
  [key: string]: any;
}

/** The uploaded copy of a file kept in browser storage. */
export interface BlobSyncState {
  blobID?: string;
  url?: string;
  at?: DateValue;
  [key: string]: any;
}

/**
 * One block of a message's content. Plain text is `{ type: "text", text }`. Files and images also carry
 * `metadata`, and provider replies add their own block types (such as `tool_use` and `thinking`).
 */
export interface ContentPart {
  type: string;
  id?: string;
  text?: string;
  metadata?: AttachmentMetadata;
  image_url?: { url: string; [key: string]: any } | string;
  source?: { kind?: AttachmentSourceKind; [key: string]: any };
  createdAt?: DateValue;
  /** Include the extracted text of the file in the request. */
  includeFullText?: boolean;
  /** Set while the file is kept in cloud storage. */
  syncURL?: string;
  /** Where the uploaded copy is. */
  sync?: BlobSyncState | null;
  cache_control?: { type: "ephemeral"; ttl?: string };
  /** Fields of `tool_use` blocks. */
  name?: string;
  input?: any;
  input_json_string?: string;
  [key: string]: any;
}

/** A file or image kept in a chat's attachment registry. Messages hold references to these. */
export interface Attachment extends ContentPart {
  id: string;
}

/** Dates are `Date` objects in memory and ISO strings after a round trip through JSON or cloud sync. */
export type DateValue = Date | string | number;
