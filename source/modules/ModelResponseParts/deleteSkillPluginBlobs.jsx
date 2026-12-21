import { undefinedBinding20, undefinedBinding18, undefinedBinding17 } from "../ModelResponse.jsx";
import { deleteSyncedBlobsViaCloudStorage } from "./deleteSyncedBlobsViaCloudStorage.jsx";
export const deleteSkillPluginBlobs = async ({
  plugin
}) => {
  if (!(0, undefinedBinding20.Z)(plugin)) return;
  let s = plugin.skill?.localBlobID;
  if (s) try {
    await (0, undefinedBinding18.I)(s);
  } catch (error2) {
    console.error("Failed to delete local skill blob", s, error2), undefinedBinding17.y(error2, {
      extra: {
        source: "delete-skill-local-blob",
        pluginUUID: plugin.uuid,
        localBlobID: s
      }
    });
  }
  let l = plugin.skill?.sync?.blobID;
  l && (await deleteSyncedBlobsViaCloudStorage({
    blobIDs: [l]
  }));
};
