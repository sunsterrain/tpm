import { prepareTrainingFiles } from "./prepareTrainingFiles.ts";
import { saveAgent } from "./saveAgent.ts";
import { emptyAgentDefaults } from "../agentsPageHelpers.ts";
import { generateAgentFields } from "./generateAgentFields.ts";
import { useEffect } from "react";
import { DEFAULT_PROMPT_CATEGORIES } from "../../../shared/constants/ApplicationConstants.ts";
import { isDeepEqual } from "../../../shared/utils/data.ts";
import { createAgentSaver } from "./createAgentSaver.ts";
import { AgentAutoFillPanel } from "./AgentAutoFillPanel.jsx";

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
      const blobURL = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
      if (blobURL?.startsWith("blob:")) {
        URL.revokeObjectURL(blobURL);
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
  const saveEditedAgent = createAgentSaver({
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
  });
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
  const halfContextLength = (model?.contextLength || 0) / 2;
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
    <AgentAutoFillPanel
      fieldName={fieldName}
      agentTitle={agentTitle}
      isGeneratingFields={isGeneratingFields}
      getAgentFields={getAgentFields}
      allowSelectModelAutoFill={allowSelectModelAutoFill}
      canFillWithAI={canFillWithAI}
      getModelToAutoFillCharacter={getModelToAutoFillCharacter}
      setModelToAutoFillCharacter={setModelToAutoFillCharacter}
      availableModels={availableModels}
    />
  );
  return {
    amount: halfContextLength,
    releaseBlobURLs,
    handleSaveAgent,
    handleUpdate: saveEditedAgent,
    closeIfConfirmed,
    renderFieldset,
    handleKeyDown,
    tagSuggestions,
  };
}
