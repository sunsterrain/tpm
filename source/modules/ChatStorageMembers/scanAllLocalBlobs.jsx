import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
export async function scanAllLocalBlobs(callback7) {
  await this.scanAllChats(async (value) => {
    for (let item of collectLocalBlobAttachments(value))
      await callback7({
        ...item,
        chat: {
          id: value.id,
          chatID: value.chatID,
        },
        source: "blob_source_chat",
        blobLocationDescription: `Chat ${value.id || value.chatID}`,
      });
  });
  await this.scanAllAgents(async (value) => {
    for (let item of value.trainingFiles || [])
      item.metadata?.localBlobID &&
        (await callback7({
          source: "blob_source_agent",
          agent: value,
          localBlobID: item.metadata.localBlobID,
          metadata: item.metadata,
          blobLocationDescription: `Agent ${value.title}`,
        }));
  });
  await this.scanAllProjects(async (value) => {
    for (let item of value.settings?.files || [])
      item.metadata?.localBlobID &&
        (await callback7({
          source: "blob_source_project",
          project: value,
          localBlobID: item.metadata.localBlobID,
          metadata: item.metadata,
          blobLocationDescription: `Project Folder ${value.title}`,
        }));
  });
  await this.scanDraftLocalBlobs(callback7);
  await this.scanAllInstalledPlugins(async (value) => {
    let localBlobID = value?.skill?.localBlobID;
    if (!localBlobID) return;
    let name = value.skill?.name || value.title || "unnamed";
    await callback7({
      source: "blob_source_skill",
      plugin: {
        uuid: value.uuid,
        title: value.title,
        skill: value.skill,
      },
      localBlobID: localBlobID,
      metadata: {
        name: `skills-resources-${name}.zip`,
      },
      blobLocationDescription: `Skill ${value.title || value.skill?.name || value.uuid}`,
    });
  });
}
