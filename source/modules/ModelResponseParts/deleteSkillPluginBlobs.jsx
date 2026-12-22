import "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
import { deleteSyncedBlobsViaCloudStorage } from "./deleteSyncedBlobsViaCloudStorage.jsx";
import { isSkillPlugin } from "../ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import { deleteBlob } from "../ChatStorage.jsx";
export const deleteSkillPluginBlobs = async ({ plugin }) => {
  if (!isSkillPlugin(plugin)) return;
  const localBlobID = plugin.skill?.localBlobID;
  if (localBlobID) {
    try {
      await deleteBlob(localBlobID);
    } catch (error) {
      console.error("Failed to delete local skill blob", localBlobID, error);
      captureException(error, {
        extra: {
          source: "delete-skill-local-blob",
          pluginUUID: plugin.uuid,
          localBlobID,
        },
      });
    }
  }
  const blobID = plugin.skill?.sync?.blobID;
  if (blobID) {
    await deleteSyncedBlobsViaCloudStorage({
      blobIDs: [blobID],
    });
  }
};
