import type {
  AssignedLimit,
  ContentPart,
  DynamicContextEndpoint,
  Translate,
} from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.ts";
import { isRuleMissingUserTags } from "../agentsPageHelpers.ts";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.ts";

export async function saveAgent({
  translate,
  getTrainingFiles,
  dynamicContextEndpoints,
  i18n,
  limits,
  onAdd,
  onCancel,
  setAgentTitle,
  setIsExcludedForUserTags,
  setAvatarURL,
  setCharacterDescription,
  setInstruction,
  setTrainingExamples,
  setWelcomeMessage,
  agentTitle,
  avatarURL,
  instruction,
}: {
  translate: Translate;
  getTrainingFiles: () => Promise<{ payload: any; memoryBlobURLs: ContentPart[] }>;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  i18n: I18n;
  limits: AssignedLimit[];
  onAdd: (...args: any[]) => any;
  onCancel: () => void;
  setAgentTitle: Dispatch<SetStateAction<string>>;
  setIsExcludedForUserTags: Dispatch<SetStateAction<boolean>>;
  setAvatarURL: Dispatch<SetStateAction<string>>;
  setCharacterDescription: Dispatch<SetStateAction<string>>;
  setInstruction: Dispatch<SetStateAction<string>>;
  setTrainingExamples: (value: any) => void;
  setWelcomeMessage: Dispatch<SetStateAction<string>>;
  agentTitle: string;
  avatarURL: string;
  instruction: string;
}) {
  if (!agentTitle || !instruction) {
    toast.error(translate("Title and System instruction cannot be empty!"));
    return;
  }
  if (limits.some(isRuleMissingUserTags)) {
    toast.error(translate("Select at least one user group for each usage limit."));
    return;
  }
  if (avatarURL && !avatarURL.startsWith("http://") && !avatarURL.startsWith("https://")) {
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
    await onAdd(payload, {
      throwOnError: true,
    });
    revokeBlobUrls(memoryBlobURLs);
    setAgentTitle("");
    setAvatarURL("");
    setCharacterDescription("");
    setInstruction("");
    setTrainingExamples([]);
    setWelcomeMessage("");
    setIsExcludedForUserTags(false);
    onCancel();
  } catch (error: any) {
    console.error("Error adding character:", error);
    const userMessage = error.userMessage || i18n._(networkTroubleMessage);
    toast.error(userMessage);
  }
}
