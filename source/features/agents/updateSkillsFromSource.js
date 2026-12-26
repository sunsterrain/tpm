import { fetchSkillsFromGithub } from "./fetchSkillsFromGithub.js";
import { readSkillArchive } from "./readSkillArchive.js";
import { installSkill } from "./installSkill.js";

export const updateSkillsFromSource = async ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return [];
  const sourceURLs = items.map((item) => item.sourceURL);
  const skillsFromGithub = await fetchSkillsFromGithub({
    urls: sourceURLs,
  });
  const skillArchive = await readSkillArchive({
    file: skillsFromGithub,
  });
  const archiveSkills = new Map();
  for (const item of skillArchive) {
    const sourceURL = item.catalogueEntry?.skill?.sourceURL;
    if (sourceURL) {
      archiveSkills.set(sourceURL, item);
    }
  }
  return Promise.all(
    items.map((item) => {
      const preview = archiveSkills.get(item.sourceURL);
      if (!preview)
        throw Error(`Server did not return a skill for ${item.sourceURL}.`);
      return installSkill({
        metadata: preview.catalogueEntry,
        prebuiltZip: preview.repackagedBlob,
        sourceUUID: item.sourceUUID,
      });
    }),
  );
};
