import type { AssignedLimit } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.ts";
import { isRuleMissingUserTags } from "../agentsPageHelpers.ts";
import type { ContentPart, DynamicContextEndpoint, Translate } from "../../../shared/types";

export async function saveAgent({
  _,
  getTrainingFiles,
  releaseBlobURLs,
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
  _: Translate;
  getTrainingFiles: () => Promise<{ payload: any; memoryBlobURLs: ContentPart[] }>;
  releaseBlobURLs: (items: ContentPart[]) => void;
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
  if (avatarURL && !avatarURL.startsWith("http://") && !avatarURL.startsWith("https://")) {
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
    await onAdd(payload, {
      throwOnError: true,
    });
    releaseBlobURLs(memoryBlobURLs);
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
