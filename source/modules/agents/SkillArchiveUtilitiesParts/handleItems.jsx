import { fetchSkillsFromGithub } from "./handleUrls.jsx";
import { readSkillArchive } from "./handleFile2.jsx";
import { installSkill } from "./handleMetadataSourceUUID2.jsx";
export const handleItems = async ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return [];
  let mapped = items.map((item) => item.sourceURL),
    handleUrlsResult = await fetchSkillsFromGithub({
      urls: mapped,
    }),
    items2 = await readSkillArchive({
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
      return installSkill({
        metadata: value.catalogueEntry,
        prebuiltZip: value.repackagedBlob,
        sourceUUID: item.sourceUUID,
      });
    }),
  );
};
