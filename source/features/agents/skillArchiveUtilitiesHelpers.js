import { loadJSZip, getMimeTypeForPath } from "../../shared/utils/files.js";
import { v4 as uuidv4 } from "uuid";
import { saveBlob } from "../../services/storage/ChatStorage.jsx";

export const indexResourcesFromZipBlob = async (prebuiltZip) => {
  if (!prebuiltZip || typeof prebuiltZip.arrayBuffer != "function")
    throw Error("indexResourcesFromZipBlob: expected a Blob.");
  const jSZip = await loadJSZip();
  const async = await jSZip.loadAsync(await prebuiltZip.arrayBuffer());
  const zipEntries = [];
  async.forEach((relPath, index) => {
    if (!index.dir) {
      zipEntries.push({
        relPath,
        entry: index,
      });
    }
  });
  const skillFiles = await Promise.all(
    zipEntries.map(async ({ relPath, entry }) => {
      const fileBytes = await entry.async("uint8array");
      return {
        path: relPath,
        mimeType: getMimeTypeForPath(relPath),
        size: fileBytes.byteLength,
      };
    }),
  );
  skillFiles.sort((left, right) => left.path.localeCompare(right.path));
  return skillFiles;
};

export const readSkillZip = async (file) => {
  let inputZip;
  if (!file || typeof file.arrayBuffer != "function")
    throw Error("Please select a .zip file.");
  const jSZip = await loadJSZip();
  try {
    inputZip = await jSZip.loadAsync(await file.arrayBuffer());
  } catch (error) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  const allPaths = [];
  inputZip.forEach((item, index) => {
    if (!(index.dir || item.startsWith("__MACOSX/"))) {
      allPaths.push(item);
    }
  });
  if (allPaths.length === 0) throw Error("The zip file appears to be empty.");
  return {
    inputZip,
    allPaths,
  };
};

export const readSkillManifest = async (inputZip) => {
  const manifestFile = inputZip.file("manifest.json");
  if (!manifestFile) return new Map();
  try {
    const parsed = JSON.parse(await manifestFile.async("string"));
    if (!Array.isArray(parsed?.skills)) return new Map();
    return new Map(
      parsed.skills
        .filter((skill) => skill?.name && typeof skill.sourceURL == "string")
        .map((skill) => [skill.name, skill.sourceURL]),
    );
  } catch (error) {
    console.warn(
      "Skill bundle manifest.json is unreadable:",
      error?.message || error,
    );
    return new Map();
  }
};

export const applyManifestOverrides = (preview, skillManifest) => {
  const name = preview?.catalogueEntry?.skill?.name;
  const sourceURL = name ? skillManifest.get(name) : null;
  return sourceURL
    ? {
        ...preview,
        catalogueEntry: {
          ...preview.catalogueEntry,
          skill: {
            ...preview.catalogueEntry.skill,
            sourceURL,
          },
        },
      }
    : preview;
};

export const SIGN_IN_REQUIRED_CODE = "sign_in_required";
export const readResponseUserMessage = async (fetchResult, fallbackMessage) => {
  const responseData = await fetchResult.json().catch(() => ({}));
  return responseData?.userMessage || fallbackMessage;
};

export const saveBlobAndGetID = async (blob) => {
  const uuidv4Result = uuidv4();
  await saveBlob({
    id: uuidv4Result,
    blob,
  });
  return uuidv4Result;
};
