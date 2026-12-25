import { useLingui } from "@lingui/react";
import { useGenerator } from "../../ModelResponse.jsx";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import {
  emptyAgentDefaults,
  pickRandomAvatarUrl,
  useModelToAutoFillCharacter,
} from "../../Agents.jsx";
import {
  isSkillPlugin,
  DEFAULT_SPEECH_SETTINGS,
  defaultModelParameters,
} from "../../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import "../AgentEditorHandlers/prepareTrainingFiles.jsx";
import "../AgentEditorHandlers/saveAgent.jsx";
import "react-hot-toast";
import "../AgentEditorHandlers/generateAgentFields.jsx";
import "../../state/ApplicationConstants.jsx";
import "../../components/ui/Button.jsx";
import "../../icons/ReactIconsStrokePack.jsx";
import "../MagicWandIcon.jsx";
import "@headlessui/react";
import "../AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
import { useAgentEditorActions } from "./useAgentEditorActions.jsx";
export function useAgentEditorState({
  allPlugins,
  allowSelectModelAutoFill,
  availableModels,
  character,
  isUpdating,
  onAdd,
  onCancel,
  onUpdate,
  showModelSection,
  showUserTags,
  userCategories,
}) {
  const { i18n, _ } = useLingui();
  const { getSimpleCompletion } = useGenerator();
  const isExistingCharacter = !!character;
  const [agentTitle, setAgentTitle] = useState(
    character?.title || emptyAgentDefaults.title,
  );
  const [avatarURL, setAvatarURL] = useState(
    character?.avatarURL || pickRandomAvatarUrl(),
  );
  const [characterDescription, setCharacterDescription] = useState(
    character?.description || emptyAgentDefaults.description,
  );
  const [instruction, setInstruction] = useState(
    character?.instruction || emptyAgentDefaults.instruction,
  );
  const [overrideSystemInstruction, setOverrideSystemInstruction] = useState(
    character?.overrideSystemInstruction ||
      emptyAgentDefaults.overrideSystemInstruction,
  );
  const [trainingExamples, setTrainingExamples] = useState(
    character?.trainingExamples || emptyAgentDefaults.trainingExamples,
  );
  const [conversationStarters, setConversationStarters] = useState(
    character?.conversationStarters || emptyAgentDefaults.conversationStarters,
  );
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    character?.dynamicContextEndpoints ||
      emptyAgentDefaults.dynamicContextEndpoints,
  );
  const [trainingFiles, setTrainingFiles] = useState(
    character?.trainingFiles || emptyAgentDefaults.trainingFiles,
  );
  const [welcomeMessage, setWelcomeMessage] = useState(
    character?.welcomeMessage || emptyAgentDefaults.welcomeMessage,
  );
  const [agentEditorStateFlag, setAgentEditorStateFlag] = useState(false);
  const [isLimitedToTags, setIsLimitedToTags] = useState(
    showUserTags && !!character?.userTags?.length,
  );
  const [isAvatarUploading, setIsAvatarUploading] = useState(false);
  const [agentEditorState5, setAgentEditorState5] = useState(
    character?.userTags?.map((userTag) => ({
      id: userTag,
    })) || emptyAgentDefaults.userTags,
  );
  const [tags, setTags] = useState(
    character?.categories?.map?.((category) => ({
      id: category,
      name: category,
    })) || emptyAgentDefaults.categories,
  );
  const [isExcludedForUserTags, setIsExcludedForUserTags] = useState(
    character?.isExcludedForUserTags ||
      emptyAgentDefaults.isExcludedForUserTags,
  );
  const [defaultModel, setDefaultModel] = useState(
    character?.defaultModel || null,
  );
  const [isEnforceDefaultModel, setIsEnforceDefaultModel] = useState(
    character?.isEnforceDefaultModel ||
      emptyAgentDefaults.isEnforceDefaultModel,
  );
  const [assignedPlugins, setAssignedPlugins] = useState(
    character?.assignedPlugins || emptyAgentDefaults.assignedPlugins,
  );
  const [isEnforceAssignedPlugins, setIsEnforceAssignedPlugins] = useState(
    character?.isEnforceAssignedPlugins ||
      emptyAgentDefaults.isEnforceAssignedPlugins,
  );
  const agentEditorStateValue = useMemo(() => {
    const set = new Set(
      (allPlugins || []).map((plugin) => plugin.uuid).filter(Boolean),
    );
    const idSet = new Set(
      (allPlugins || []).map((plugin) => plugin.id).filter(Boolean),
    );
    return Object.values(assignedPlugins || {}).filter(
      (assignedPlugin) =>
        !!assignedPlugin &&
        (assignedPlugin.uuid
          ? !set.has(assignedPlugin.uuid)
          : !idSet.has(assignedPlugin.id)),
    );
  }, [assignedPlugins, allPlugins]);
  const pluginChoices = useMemo(() => {
    const items = allPlugins || [];
    return {
      modelTools: items.filter(
        (item) => item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL",
      ),
      mcp: items.filter(
        (item) =>
          item.pluginType === "PLUGIN_TYPE_MCP" ||
          item.pluginType === "PLUGIN_TYPE_MCP_HTTP",
      ),
      skills: items.filter((item) => isSkillPlugin(item)),
      plugins: items
        .filter(
          (item) =>
            item.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
            item.pluginType !== "PLUGIN_TYPE_MCP" &&
            item.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
            !isSkillPlugin(item),
        )
        .sort(
          (left, right) =>
            Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
        ),
    };
  }, [allPlugins]);
  const [isEnforceSpeechSettings, setIsEnforceSpeechSettings] = useState(
    character?.isEnforceSpeechSettings ||
      emptyAgentDefaults.isEnforceSpeechSettings,
  );
  const [speechSettings, setSpeechSettings] = useState(
    character?.speechSettings || {
      ...DEFAULT_SPEECH_SETTINGS,
      speechSource: "elevenlabs",
    },
  );
  const [isEnforceModelParameters, setIsEnforceModelParameters] = useState(
    character?.isEnforceModelParameters ||
      emptyAgentDefaults.isEnforceModelParameters,
  );
  const [modelParameters, setModelParameters] = useReducer(
    (parameters, changes) => ({
      ...parameters,
      ...changes,
    }),
    {
      ...defaultModelParameters,
      ...character?.modelParameters,
    },
  );
  const [trainingDataAcessibility, setTrainingDataAcessibility] = useState(
    character
      ? character.trainingDataAcessibility
      : emptyAgentDefaults.trainingDataAcessibility,
  );
  const [tags2, setTags2] = useState(
    character?.trainingDataTags?.map((trainingDataTag) => ({
      id: trainingDataTag,
      name: trainingDataTag,
    })) || emptyAgentDefaults.trainingDataTags,
  );
  const [pinned, setPinned] = useState(
    character?.pinned ?? emptyAgentDefaults.pinned,
  );
  const [memoryEnabled, setMemoryEnabled] = useState(
    !!character?.memoryEnabled,
  );
  const [temporaryChatByDefault, setTemporaryChatByDefault] = useState(
    character?.temporaryChatByDefault ??
      emptyAgentDefaults.temporaryChatByDefault,
  );
  const [isAvatarShuffling, setIsAvatarShuffling] = useState(false);
  const [limits, setLimits] = useState(
    character?.appliedLimits || emptyAgentDefaults.appliedLimits,
  );
  const [isLoadingLimits, setIsLoadingLimits] = useState(false);
  const [modelToAutoFillCharacter, setModelToAutoFillCharacter] =
    useModelToAutoFillCharacter("gpt-5-mini");
  const getModelToAutoFillCharacter = useMemo(
    () =>
      availableModels.find(
        (availableModel) => availableModel.id === modelToAutoFillCharacter,
      )
        ? modelToAutoFillCharacter
        : availableModels[0]?.id,
    [availableModels, modelToAutoFillCharacter],
  );
  const inputRef = useRef(null);
  const textareaRef = useRef(null);
  const ref = useRef(null);
  const canFillWithAI = useChatRuntimeContext().userCanUse("fillContentWithAI");
  const showModelSection2 =
    showModelSection || character?.trainingFiles?.length > 0;
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const getAgentData = () => ({
    title: agentTitle,
    pinned,
    temporaryChatByDefault,
    avatarURL,
    description: characterDescription,
    instruction,
    overrideSystemInstruction,
    trainingExamples: trainingExamples.filter(
      (trainingExample) =>
        !!(
          trainingExample.assistantText?.trim() &&
          trainingExample.userText?.trim()
        ),
    ),
    conversationStarters: conversationStarters.filter(
      (conversationStarter) => conversationStarter.text,
    ),
    welcomeMessage,
    userTags: agentEditorState5.map((tag) => tag.id),
    categories: tags.map((tag) => tag.name),
    isExcludedForUserTags,
    defaultModel,
    isEnforceDefaultModel,
    trainingDataAcessibility,
    trainingDataTags: tags2.map((tag) => tag.name),
    isEnforceAssignedPlugins,
    assignedPlugins,
    isEnforceSpeechSettings,
    speechSettings: isEnforceSpeechSettings ? speechSettings : undefined,
    isEnforceModelParameters,
    modelParameters: isEnforceModelParameters ? modelParameters : undefined,
    dynamicContextEndpoints,
    trainingFiles,
    appliedLimits: limits,
    memoryEnabled,
  });
  const {
    amount,
    handleForEach: addTrainingFiles,
    handleSaveAgent,
    handleUpdate,
    closeIfConfirmed,
    renderFieldset,
    handleKeyDown,
    agentEditorActionsItems,
    mapped,
  } = useAgentEditorActions({
    _,
    allowSelectModelAutoFill,
    availableModels,
    getAgentData,
    character,
    dynamicContextEndpoints,
    isEnforceDefaultModel,
    agentEditorStateFlag,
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
    setAgentEditorStateFlag,
    setModelToAutoFillCharacter,
    setState: setAgentTitle,
    setIsExcludedForUserTags,
    setAvatarURL,
    setCharacterDescription,
    setInstruction,
    setTrainingExamples,
    setWelcomeMessage,
    state: agentTitle,
    defaultModel,
    avatarURL,
    characterDescription,
    instruction,
    trainingFiles,
    userCategories,
    welcomeMessage,
    getModelToAutoFillCharacter,
    canFillWithAI,
  });
  return {
    _,
    amount,
    addTrainingFiles,
    handleSaveAgent,
    handleUpdate,
    closeIfConfirmed,
    renderFieldset,
    dynamicContextEndpoints,
    enabled: overrideSystemInstruction,
    isEnforceDefaultModel,
    isEnforceAssignedPlugins,
    isEnforceSpeechSettings,
    isEnforceModelParameters,
    memoryEnabled,
    temporaryChatByDefault,
    agentEditorStateFlag,
    isAvatarUploading,
    isAvatarShuffling,
    isLoadingLimits,
    handleKeyDown,
    inputRef,
    isExistingCharacter,
    agentEditorActionsItems,
    limits,
    mapped,
    modelParameters,
    ref,
    setDynamicContextEndpoints,
    setEnabled: setOverrideSystemInstruction,
    setIsEnforceDefaultModel,
    setIsEnforceAssignedPlugins,
    setIsEnforceSpeechSettings,
    setIsEnforceModelParameters,
    setMemoryEnabled,
    setTemporaryChatByDefault,
    setIsAvatarUploading,
    setIsAvatarShuffling,
    setIsLoadingLimits,
    setLimits,
    setModelParameters,
    setSpeechSettings,
    setState: setAgentTitle,
    setIsExcludedForUserTags,
    setDefaultModel,
    setAssignedPlugins,
    setTrainingDataAcessibility,
    setPinned,
    setAvatarURL,
    setCharacterDescription,
    setInstruction,
    setTrainingExamples,
    setConversationStarters,
    setTrainingFiles,
    setIsLimitedToTags,
    setState9: setAgentEditorState5,
    setTags,
    setTags2,
    setWelcomeMessage,
    speechSettings,
    state: agentTitle,
    isExcludedForUserTags,
    defaultModel,
    assignedPlugins,
    trainingDataAcessibility,
    pinned,
    avatarURL,
    characterDescription,
    instruction,
    trainingExamples,
    conversationStarters,
    trainingFiles,
    isLimitedToTags,
    agentEditorState11: agentEditorState5,
    tags,
    tags2,
    textareaRef,
    agentEditorStateValue: welcomeMessage,
    agentEditorStateValue2: agentEditorStateValue,
    pluginChoices,
    agentEditorStateValue4: showModelSection2,
  };
}
