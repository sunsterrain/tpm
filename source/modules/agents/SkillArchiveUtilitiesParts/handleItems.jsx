import { handleUrls } from "./handleUrls.jsx";
import { handleFile2 } from "./handleFile2.jsx";
import { handleMetadataSourceUUID2 } from "./handleMetadataSourceUUID2.jsx";
export const handleItems = async ({ items }) => {
  if (!Array.isArray(items) || 0 === items.length) return [];
  let mapped = items.map((item) => item.sourceURL),
    handleUrlsResult = await handleUrls({
      urls: mapped,
    }),
    items2 = await handleFile2({
      file: handleUrlsResult,
    }),
    map = new Map();
  for (let item of items2) {
    let sourceURL = item.catalogueEntry?.skill?.sourceURL;
    sourceURL && map.set(sourceURL, item);
  }
  return Promise.all(
    items.map((item) => {
      let value = map.get(item.sourceURL);
      if (!value)
        throw Error(`Server did not return a skill for ${item.sourceURL}.`);
      return handleMetadataSourceUUID2({
        metadata: value.catalogueEntry,
        prebuiltZip: value.repackagedBlob,
        sourceUUID: item.sourceUUID,
      });
    }),
  );
};
