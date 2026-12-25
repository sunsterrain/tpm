import { toast } from "react-hot-toast";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.js";
import { isRuleMissingUserTags } from "../agentsPageHelpers.js";

export async function saveAgent({
  _,
  getTrainingFiles,
  handleForEach,
  dynamicContextEndpoints,
  i18n,
  limits,
  onAdd,
  onCancel,
  setState,
  setIsExcludedForUserTags,
  setAvatarURL,
  setCharacterDescription,
  setInstruction,
  setTrainingExamples,
  setWelcomeMessage,
  state,
  avatarURL,
  instruction,
}) {
  if (!state || !instruction) {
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
    !avatarURL.startsWith("https://")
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
        (dynamicContextEndpoint?.source !== "static" &&
          !dynamicContextEndpoint.url),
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
    handleForEach(memoryBlobURLs);
    setState("");
    setAvatarURL("");
    setCharacterDescription("");
    setInstruction("");
    setTrainingExamples([]);
    setWelcomeMessage("");
    setIsExcludedForUserTags(false);
    onCancel();
  } catch (error) {
    console.error("Error adding character:", error);
    const userMessage = error.userMessage || i18n._(networkTroubleMessage);
    toast.error(userMessage);
  }
}
