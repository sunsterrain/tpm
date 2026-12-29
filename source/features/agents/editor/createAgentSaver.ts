import type {
  AssignedLimit,
  Agent,
  Translate,
  ContentPart,
  DynamicContextEndpoint,
} from "../../../shared/types";
import type { I18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { isRuleMissingUserTags } from "../agentsPageHelpers.ts";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.ts";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.ts";

/** Check the fields of the agent, then save it. */
export function createAgentSaver({
  agentTitle,
  instruction,
  translate,
  limits,
  avatarURL,
  dynamicContextEndpoints,
  getTrainingFiles,
  onUpdate,
  character,
  onCancel,
  i18n,
}: {
  agentTitle: string;
  instruction: string;
  translate: Translate;
  limits: AssignedLimit[];
  avatarURL: string;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  getTrainingFiles: () => Promise<{ payload: any; memoryBlobURLs: ContentPart[] }>;
  onUpdate: (...args: any[]) => any;
  character: Agent;
  onCancel: () => void;
  i18n: I18n;
}) {
  const saveEditedAgent = async () => {
    if (!agentTitle || !instruction) {
      toast.error(translate("Title and System instruction cannot be empty!"));
      return;
    }
    if (limits.some(isRuleMissingUserTags)) {
      toast.error(translate("Select at least one user group for each usage limit."));
      return;
    }
    if (
      avatarURL &&
      !avatarURL.startsWith("http://") &&
      !avatarURL.startsWith("https://") &&
      !avatarURL.startsWith("/assets/ai-characters")
    ) {
      toast.error(translate("Profile picture URL must starts with http:// or https://"));
      return;
    }
    if (
      (dynamicContextEndpoints || []).some(
        (dynamicContextEndpoint) =>
          !dynamicContextEndpoint.name ||
          (dynamicContextEndpoint?.source !== "static" && !dynamicContextEndpoint.url),
      )
    ) {
      toast.error(translate("All Dynamic Context Endpoints must have a name and a URL"));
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
      revokeBlobUrls(memoryBlobURLs);
      onCancel();
    } catch (error: any) {
      console.error("Error updating character:", error);
      const userMessage = error.userMessage || i18n._(networkTroubleMessage);
      toast.error(userMessage);
    }
  };
  return saveEditedAgent;
}
