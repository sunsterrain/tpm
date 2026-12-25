import { prepareTrainingFiles } from "./prepareTrainingFiles.js";
import { saveAgent } from "./saveAgent.js";
import { toast } from "react-hot-toast";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.js";
import { isRuleMissingUserTags, emptyAgentDefaults } from "../agentsPageHelpers.js";
import { generateAgentFields } from "./generateAgentFields.js";
import { useEffect } from "react";
import { DEFAULT_PROMPT_CATEGORIES } from "../../../shared/constants/ApplicationConstants.js";
import { isDeepEqual } from "../../../shared/utils/data.js";
import { SpinnerIcon } from "../../../shared/icons/SpinnerIcon.jsx";
import { MagicWandIcon } from "../MagicWandIcon.js";
import { Trans } from "@lingui/react";
import { Listbox } from "@headlessui/react";
import { AgentsEditorAutoFillModelButton } from "./AgentsEditorAutoFillModelButton.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { AgentsEditorAutoFillButton } from "./AgentsEditorAutoFillButton.jsx";

export function useAgentEditorActions({
  _,
  allowSelectModelAutoFill,
  availableModels,
  getAgentData,
  character,
  dynamicContextEndpoints,
  isEnforceDefaultModel,
  isGeneratingFields,
  isAvatarUploading,
  isLoadingLimits,
  getSimpleCompletion,
  i18n,
  isExistingCharacter,
  isUpdating,
  limits,
  onAdd,
  onCancel,
  onUpdate,
  setIsGeneratingFields,
  setModelToAutoFillCharacter,
  setAgentTitle,
  setIsExcludedForUserTags,
  setAvatarURL,
  setCharacterDescription,
  setInstruction,
  setTrainingExamples,
  setWelcomeMessage,
  agentTitle,
  defaultModel,
  avatarURL,
  characterDescription,
  instruction,
  trainingFiles,
  userCategories,
  welcomeMessage,
  getModelToAutoFillCharacter,
  canFillWithAI,
}) {
  const getTrainingFiles = () =>
    prepareTrainingFiles({
      _,
      getAgentData,
    });
  const releaseBlobURLs = (items) => {
    items.forEach((item) => {
      const text = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
      if (text?.startsWith("blob:")) {
        URL.revokeObjectURL(text);
      }
    });
  };
  const handleSaveAgent = () =>
    saveAgent({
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
    });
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
    } catch (error) {
      console.error("Error updating character:", error);
      const userMessage = error.userMessage || i18n._(networkTroubleMessage);
      toast.error(userMessage);
    }
  };
  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeIfConfirmed();
      return;
    }
    if (
      !isGeneratingFields &&
      !isUpdating &&
      !isAvatarUploading &&
      !isLoadingLimits &&
      event.key === "Enter" &&
      event.metaKey
    ) {
      event.preventDefault();
      if (isExistingCharacter) {
        saveEditedAgent();
      } else {
        handleSaveAgent();
      }
    }
  };
  const getAgentFields = (fieldName) =>
    generateAgentFields(
      {
        _,
        getSimpleCompletion,
        i18n,
        availableModels,
        setIsGeneratingFields,
        setCharacterDescription,
        setInstruction,
        setWelcomeMessage,
        agentTitle,
        characterDescription,
        instruction,
        welcomeMessage,
        getModelToAutoFillCharacter,
        canFillWithAI,
      },
      fieldName,
    );
  const model = isEnforceDefaultModel
    ? availableModels.find((model) => model.id === defaultModel)
    : null;
  const amount = (model?.contextLength || 0) / 2;
  const hasUnsavedChanges = () => {
    const agentData = getAgentData();
    const savedCharacter = character || emptyAgentDefaults;
    return Object.keys(agentData).some(
      (item) =>
        JSON.stringify(agentData[item]) !== JSON.stringify(savedCharacter[item]) &&
        !(
          !savedCharacter[item] &&
          [false, "", [], {}].some(
            (emptyValue) => JSON.stringify(emptyValue) === JSON.stringify(agentData[item]),
          )
        ) &&
        (typeof savedCharacter[item] != "object" ||
          typeof agentData[item] != "object" ||
          !isDeepEqual(savedCharacter[item], agentData[item])),
    );
  };
  const closeIfConfirmed = () => {
    if (
      !hasUnsavedChanges() ||
      confirm(
        _({
          id: "yxWgYu" /* You will lose all changes, are you sure? */,
        }),
      )
    ) {
      releaseBlobURLs(trainingFiles);
      onCancel();
    }
  };
  useEffect(() => {
    const handleBeforeunload = (event) => {
      if (hasUnsavedChanges()) {
        event.preventDefault();
        event.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", handleBeforeunload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeunload);
    };
  }, [hasUnsavedChanges]);
  const tagSuggestions = [
    ...userCategories.filter((userCategory) => !DEFAULT_PROMPT_CATEGORIES.includes(userCategory)),
    ...DEFAULT_PROMPT_CATEGORIES,
  ].map((item) => ({
    id: item,
    name: item,
  }));
  const renderFieldset = (fieldName) => (
    <fieldset
      data-element-id="agents-editor-auto-fill-panel"
      data-element-key={fieldName}
      className="inline-flex items-center rounded-lg disabled:opacity-50"
      disabled={!agentTitle.trim() || isGeneratingFields}
    >
      <AgentsEditorAutoFillButton
        data-element-id="agents-editor-auto-fill-button"
        onClick={() => getAgentFields(fieldName)}
        className={joinClassNames(
          "h-fit rounded-s-md focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
          allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
        )}
      >
        {isGeneratingFields ? (
          <SpinnerIcon className="h-4 w-4 animate-spin" />
        ) : (
          <MagicWandIcon className="h-4 w-4" />
        )}
        <span>
          <Trans id="xBo-m8" /* Auto fill */ />
          {canFillWithAI ? null : <span className="ms-1">🔒</span>}
        </span>
      </AgentsEditorAutoFillButton>
      {allowSelectModelAutoFill ? (
        <Listbox value={getModelToAutoFillCharacter} onChange={setModelToAutoFillCharacter}>
          <AgentsEditorAutoFillModelButton
            availableModels={availableModels}
            modelID={getModelToAutoFillCharacter}
          />
        </Listbox>
      ) : null}
    </fieldset>
  );
  return {
    amount,
    releaseBlobURLs,
    handleSaveAgent,
    handleUpdate: saveEditedAgent,
    closeIfConfirmed,
    renderFieldset,
    handleKeyDown,
    tagSuggestions,
  };
}
