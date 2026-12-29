import type { Plugin } from "../../../shared/types";
import { captureException } from "@sentry/browser";
import { deleteSyncedBlobsViaCloudStorage } from "./deleteSyncedBlobsViaCloudStorage.ts";
import { isSkillPlugin } from "../../agents/skills.ts";
import { deleteBlob } from "../../../services/storage/ChatStorage.ts";

export const deleteSkillPluginBlobs = async ({ plugin }: { plugin: Plugin }) => {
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
