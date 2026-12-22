import "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
import { deleteSyncedBlobsViaCloudStorage } from "./deleteSyncedBlobsViaCloudStorage.jsx";
import { isSkillPlugin } from "../ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import { deleteBlob } from "../ChatStorage.jsx";
export const deleteSkillPluginBlobs = async ({ plugin }) => {
  if (!isSkillPlugin(plugin)) return;
  let localBlobID = plugin.skill?.localBlobID;
  if (localBlobID)
    try {
      await deleteBlob(localBlobID);
    } catch (error2) {
      console.error("Failed to delete local skill blob", localBlobID, error2);
      captureException(error2, {
        extra: {
          source: "delete-skill-local-blob",
          pluginUUID: plugin.uuid,
          localBlobID: localBlobID,
        },
      });
    }
  let blobID = plugin.skill?.sync?.blobID;
  blobID &&
    (await deleteSyncedBlobsViaCloudStorage({
      blobIDs: [blobID],
    }));
};
