import { handleUrls } from "./handleUrls.jsx";
import { handleFile2 } from "./handleFile2.jsx";
import { handleMetadataSourceUUID2 } from "./handleMetadataSourceUUID2.jsx";
export const handleItems = async ({ items }) => {
  if (!Array.isArray(items) || 0 === items.length) return [];
  let t = items.map((e) => e.sourceURL),
    r = await handleUrls({
      urls: t,
    }),
    n = await handleFile2({
      file: r,
    }),
    l = new Map();
  for (let e of n) {
    let t = e.catalogueEntry?.skill?.sourceURL;
    t && l.set(t, e);
  }
  return Promise.all(
    items.map((e) => {
      let t = l.get(e.sourceURL);
      if (!t) throw Error(`Server did not return a skill for ${e.sourceURL}.`);
      return handleMetadataSourceUUID2({
        metadata: t.catalogueEntry,
        prebuiltZip: t.repackagedBlob,
        sourceUUID: e.sourceUUID,
      });
    }),
  );
};
