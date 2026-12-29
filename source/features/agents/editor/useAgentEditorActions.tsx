import type { AssignedLimit } from "../../../shared/types";
import type { Model, Translate } from "../../../shared/types";
import { prepareTrainingFiles } from "./prepareTrainingFiles.ts";
import { saveAgent } from "./saveAgent.ts";
import { emptyAgentDefaults } from "../agentsPageHelpers.ts";
import { generateAgentFields } from "./generateAgentFields.ts";
import { useEffect } from "react";
import { DEFAULT_PROMPT_CATEGORIES } from "../../../shared/constants/ApplicationConstants.ts";
import { isDeepEqual } from "../../../shared/utils/data.ts";
import { createAgentSaver } from "./createAgentSaver.ts";
import { AgentAutoFillPanel } from "./AgentAutoFillPanel.tsx";
import type { ContentPart, DynamicContextEndpoint, Message } from "../../../shared/types";
import type { I18n } from "@lingui/core";
import type { Dispatch, SetStateAction } from "react";

interface UseAgentEditorActionsOptions {
  _: Translate;
  allowSelectModelAutoFill: boolean;
  availableModels: Model[];
  getAgentData: () => Record<string, any>;
  character: any;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  isEnforceDefaultModel: boolean;
  isGeneratingFields: boolean;
  isAvatarUploading: boolean;
  isLoadingLimits: boolean;
  getSimpleCompletion: ({
    modelID,
    messages,
    onGeneratorCreated,
  }: {
    modelID: string;
    messages: Message[];
    onGeneratorCreated: (...args: any[]) => any;
  }) => Promise<any>;
  i18n: I18n;
  isExistingCharacter: boolean;
  isUpdating: boolean;
  limits: AssignedLimit[];
  onAdd: () => void;
  onCancel: () => void;
  onUpdate: (changes: Record<string, any>) => void;
  setIsGeneratingFields: Dispatch<SetStateAction<boolean>>;
  setModelToAutoFillCharacter: (
    nextStateOrUpdater: string | ((previousState: string) => string),
  ) => void;
  setAgentTitle: Dispatch<SetStateAction<string>>;
  setIsExcludedForUserTags: Dispatch<SetStateAction<boolean>>;
  setAvatarURL: Dispatch<SetStateAction<string>>;
  setCharacterDescription: Dispatch<SetStateAction<string>>;
  setInstruction: Dispatch<SetStateAction<string>>;
  setTrainingExamples: Dispatch<SetStateAction<Partial<Message>[]>>;
  setWelcomeMessage: Dispatch<SetStateAction<string>>;
  agentTitle: string;
  defaultModel: string | null;
  avatarURL: string;
  characterDescription: string;
  instruction: string;
  trainingFiles: ContentPart[];
  userCategories: any[];
  welcomeMessage: string;
  getModelToAutoFillCharacter: string;
  canFillWithAI: boolean;
}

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
}: UseAgentEditorActionsOptions) {
  const getTrainingFiles = () =>
    prepareTrainingFiles({
      _,
      getAgentData,
    });
  const releaseBlobURLs = (items: ContentPart[]) => {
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
  const handleKeyDown = (event: any) => {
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
  const getAgentFields = (fieldName: string) =>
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
    const handleBeforeunload = (event: BeforeUnloadEvent) => {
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
  const renderFieldset = (fieldName: string) => (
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
