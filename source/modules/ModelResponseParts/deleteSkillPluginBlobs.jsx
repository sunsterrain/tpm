import { undefinedBinding20, undefinedBinding18 } from "../ModelResponse.jsx";
import { captureException } from "@sentry/browser";
import { deleteSyncedBlobsViaCloudStorage } from "./deleteSyncedBlobsViaCloudStorage.jsx";
export const deleteSkillPluginBlobs = async ({ plugin }) => {
  if (!(0, undefinedBinding20.Z)(plugin)) return;
  let localBlobID = plugin.skill?.localBlobID;
  if (localBlobID)
    try {
      await (0, undefinedBinding18.I)(localBlobID);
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
