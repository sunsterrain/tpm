import type { AssignedLimit } from "../../../shared/types";
import type { I18n } from "@lingui/core";
import type { Agent, Translate } from "../../../shared/types";
import { toast } from "react-hot-toast";
import { isRuleMissingUserTags } from "../agentsPageHelpers.ts";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.ts";
import type { ContentPart, DynamicContextEndpoint } from "../../../shared/types";

/** Check the fields of the agent, then save it. */
export function createAgentSaver({
  agentTitle,
  instruction,
  _,
  limits,
  avatarURL,
  dynamicContextEndpoints,
  getTrainingFiles,
  onUpdate,
  character,
  releaseBlobURLs,
  onCancel,
  i18n,
}: {
  agentTitle: string;
  instruction: string;
  _: Translate;
  limits: AssignedLimit[];
  avatarURL: string;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  getTrainingFiles: () => Promise<{ payload: any; memoryBlobURLs: ContentPart[] }>;
  onUpdate: (...args: any[]) => any;
  character: Agent;
  releaseBlobURLs: (items: ContentPart[]) => void;
  onCancel: () => void;
  i18n: I18n;
}) {
  const saveEditedAgent = async () => {
    if (!agentTitle || !instruction) {
      toast.error(
        _({
          id: "Q9vh8b" /* Title and System instruction cannot be empty! */,
        }),
      );
      return;
    }
    if (limits.some(isRuleMissingUserTags)) {
      toast.error(
        _({
          id: "nNcJGb" /* Select at least one user group for each usage limit. */,
        }),
      );
      return;
    }
    if (
      avatarURL &&
      !avatarURL.startsWith("http://") &&
      !avatarURL.startsWith("https://") &&
      !avatarURL.startsWith("/assets/ai-characters")
    ) {
      toast.error(
        _({
          id: "NI0r0N" /* Profile picture URL must starts with http:// or https:// */,
        }),
      );
      return;
    }
    if (
      (dynamicContextEndpoints || []).some(
        (dynamicContextEndpoint) =>
          !dynamicContextEndpoint.name ||
          (dynamicContextEndpoint?.source !== "static" && !dynamicContextEndpoint.url),
      )
    ) {
      toast.error(
        _({
          id: "NdMF3Q" /* All Dynamic Context Endpoints must have a name and a URL */,
        }),
      );
      return;
    }
    try {
      const { payload, memoryBlobURLs } = await getTrainingFiles();
      await onUpdate(
        {
          ...character,
          ...payload,
        },
        {
          throwOnError: true,
        },
      );
      releaseBlobURLs(memoryBlobURLs);
      onCancel();
    } catch (error: any) {
      console.error("Error updating character:", error);
      const userMessage = error.userMessage || i18n._(networkTroubleMessage);
      toast.error(userMessage);
    }
  };
  return saveEditedAgent;
}
