export const FILE_FILTER = {
  ALL: "all",
  MEDIA: "media",
  DOCUMENTS: "documents",
};

export const VIEW_GRID = "grid";
export const VIEW_LIST = "list";
export const isMediaMimeType = (text) =>
  text?.startsWith("image/") || text?.startsWith("video/");

export const toTimestamp = (createdAt) => {
  const timestamp = createdAt ? new Date(createdAt).getTime() : NaN;
  return Number.isNaN(timestamp) ? 0 : timestamp;
};
