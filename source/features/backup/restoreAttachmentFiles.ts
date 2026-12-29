import { saveBlob } from "../../services/storage/ChatStorage.ts";
import { loadExportArchive } from "../../shared/utils/files.ts";
import { v4 as uuidv4 } from "uuid";

/** Saves the attachments of an export archive under every new blob id they were given. */
export async function restoreAttachmentFiles(attachmentsFile: Blob, blobIDs: Map<any, any>) {
  await loadExportArchive(attachmentsFile, async (entryPath, bytes) => {
    if (entryPath.startsWith("attachments/")) {
      const localBlobID = entryPath.replace("attachments/", "").replace(".blob", "");
      const blob = new Blob([bytes], {
        type: bytes.type || "application/octet-stream",
      });
      for (const blobID of blobIDs.get(localBlobID) || [uuidv4()])
        await saveBlob({
          blob,
          id: blobID,
        });
    }
  });
}
