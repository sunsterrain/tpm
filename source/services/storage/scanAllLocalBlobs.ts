import { collectLocalBlobAttachments } from "./chatStorageHelpers.ts";
import type { Agent, Chat, Plugin } from "../../shared/types";

export async function scanAllLocalBlobs(this: any, visit: any) {
  await this.scanAllChats(async (chat: Chat) => {
    for (const localBlobAttachment of collectLocalBlobAttachments(chat))
      await visit({
        ...localBlobAttachment,
        chat: {
          id: chat.id,
          chatID: chat.chatID,
        },
        source: "blob_source_chat",
        blobLocationDescription: `Chat ${chat.id || chat.chatID}`,
      });
  });
  await this.scanAllAgents(async (agent: Agent) => {
    for (const trainingFile of agent.trainingFiles || []) {
      if (trainingFile.metadata?.localBlobID) {
        await visit({
          source: "blob_source_agent",
          agent,
          localBlobID: trainingFile.metadata.localBlobID,
          metadata: trainingFile.metadata,
          blobLocationDescription: `Agent ${agent.title}`,
        });
      }
    }
  });
  await this.scanAllProjects(async (project: any) => {
    for (const file of project.settings?.files || []) {
      if (file.metadata?.localBlobID) {
        await visit({
          source: "blob_source_project",
          project,
          localBlobID: file.metadata.localBlobID,
          metadata: file.metadata,
          blobLocationDescription: `Project Folder ${project.title}`,
        });
      }
    }
  });
  await this.scanDraftLocalBlobs(visit);
  await this.scanAllInstalledPlugins(async (plugin: Plugin) => {
    const localBlobID = plugin?.skill?.localBlobID;
    if (!localBlobID) return;
    const name = plugin.skill?.name || plugin.title || "unnamed";
    await visit({
      source: "blob_source_skill",
      plugin: {
        uuid: plugin.uuid,
        title: plugin.title,
        skill: plugin.skill,
      },
      localBlobID,
      metadata: {
        name: `skills-resources-${name}.zip`,
      },
      blobLocationDescription: `Skill ${plugin.title || plugin.skill?.name || plugin.uuid}`,
    });
  });
}
