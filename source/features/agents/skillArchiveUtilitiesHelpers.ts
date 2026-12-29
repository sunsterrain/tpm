import { loadJSZip, getMimeTypeForPath } from "../../shared/utils/files.ts";
import { v4 as uuidv4 } from "uuid";
import { saveBlob } from "../../services/storage/ChatStorage.ts";
import type { Skill } from "../../shared/types";
import type { readSkillFolder } from "./readSkillFolder.ts";

export const indexResourcesFromZipBlob = async (prebuiltZip: any) => {
  if (!prebuiltZip || typeof prebuiltZip.arrayBuffer != "function")
    throw Error("indexResourcesFromZipBlob: expected a Blob.");
  const JSZip = await loadJSZip();
  const async = await JSZip.loadAsync(await prebuiltZip.arrayBuffer());
  const zipEntries: any[] = [];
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

export const readSkillZip = async (file: File) => {
  let inputZip;
  if (!file || typeof file.arrayBuffer != "function") throw Error("Please select a .zip file.");
  const JSZip = await loadJSZip();
  try {
    inputZip = await JSZip.loadAsync(await file.arrayBuffer());
  } catch (error: any) {
    throw Error("Could not open the zip file: " + (error?.message || error));
  }
  const allPaths: any[] = [];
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

export const readSkillManifest = async (inputZip: any) => {
  const manifestFile = inputZip.file("manifest.json");
  if (!manifestFile) return new Map<any, any>();
  try {
    const manifest = JSON.parse(await manifestFile.async("string"));
    if (!Array.isArray(manifest?.skills)) return new Map<any, any>();
    return new Map(
      manifest.skills
        .filter((skill: Skill) => skill?.name && typeof skill.sourceURL == "string")
        .map((skill: Skill) => [skill.name, skill.sourceURL]),
    );
  } catch (error: any) {
    console.warn("Skill bundle manifest.json is unreadable:", error?.message || error);
    return new Map<any, any>();
  }
};

export const applyManifestOverrides = (
  preview: Awaited<ReturnType<typeof readSkillFolder>>,
  skillManifest: Map<any, any>,
) => {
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
export const readResponseUserMessage = async (fetchResult: Response, fallbackMessage: string) => {
  const responseData = await fetchResult.json().catch(() => ({}));
  return responseData?.userMessage || fallbackMessage;
};

export const saveBlobAndGetID = async (blob: Blob) => {
  const skillID = uuidv4();
  await saveBlob({
    id: skillID,
    blob,
  });
  return skillID;
};
