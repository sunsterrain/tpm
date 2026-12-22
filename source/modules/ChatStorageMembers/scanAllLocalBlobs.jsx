import { collectLocalBlobAttachments } from "../ChatStorage.jsx";
export async function scanAllLocalBlobs(callback7) {
  await this.scanAllChats(async (chat) => {
    for (const localBlobAttachment of collectLocalBlobAttachments(chat))
      await callback7({
        ...localBlobAttachment,
        chat: {
          id: chat.id,
          chatID: chat.chatID,
        },
        source: "blob_source_chat",
        blobLocationDescription: `Chat ${chat.id || chat.chatID}`,
      });
  });
  await this.scanAllAgents(async (agent) => {
    for (const trainingFile of agent.trainingFiles || []) {
      if (trainingFile.metadata?.localBlobID) {
        await callback7({
          source: "blob_source_agent",
          agent,
          localBlobID: trainingFile.metadata.localBlobID,
          metadata: trainingFile.metadata,
          blobLocationDescription: `Agent ${agent.title}`,
        });
      }
    }
  });
  await this.scanAllProjects(async (project) => {
    for (const file of project.settings?.files || []) {
      if (file.metadata?.localBlobID) {
        await callback7({
          source: "blob_source_project",
          project,
          localBlobID: file.metadata.localBlobID,
          metadata: file.metadata,
          blobLocationDescription: `Project Folder ${project.title}`,
        });
      }
    }
  });
  await this.scanDraftLocalBlobs(callback7);
  await this.scanAllInstalledPlugins(async (value) => {
    const localBlobID = value?.skill?.localBlobID;
    if (!localBlobID) return;
    const name = value.skill?.name || value.title || "unnamed";
    await callback7({
      source: "blob_source_skill",
      plugin: {
        uuid: value.uuid,
        title: value.title,
        skill: value.skill,
      },
      localBlobID,
      metadata: {
        name: `skills-resources-${name}.zip`,
      },
      blobLocationDescription: `Skill ${value.title || value.skill?.name || value.uuid}`,
    });
  });
}
