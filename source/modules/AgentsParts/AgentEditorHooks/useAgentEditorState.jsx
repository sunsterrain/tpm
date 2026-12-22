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
  const isMissing = !!character;
  const [state, setState] = useState(
    character?.title || emptyAgentDefaults.title,
  );
  const [avatarURL, setState2] = useState(
    character?.avatarURL || pickRandomAvatarUrl(),
  );
  const [agentEditorState, setState3] = useState(
    character?.description || emptyAgentDefaults.description,
  );
  const [instruction, setState4] = useState(
    character?.instruction || emptyAgentDefaults.instruction,
  );
  const [enabled, setEnabled] = useState(
    character?.overrideSystemInstruction ||
      emptyAgentDefaults.overrideSystemInstruction,
  );
  const [agentEditorState2, setState5] = useState(
    character?.trainingExamples || emptyAgentDefaults.trainingExamples,
  );
  const [agentEditorState3, setState6] = useState(
    character?.conversationStarters || emptyAgentDefaults.conversationStarters,
  );
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    character?.dynamicContextEndpoints ||
      emptyAgentDefaults.dynamicContextEndpoints,
  );
  const [trainingFiles, setState7] = useState(
    character?.trainingFiles || emptyAgentDefaults.trainingFiles,
  );
  const [welcomeMessage, setValue] = useState(
    character?.welcomeMessage || emptyAgentDefaults.welcomeMessage,
  );
  const [agentEditorStateFlag, setFlag] = useState(false);
  const [agentEditorState4, setState8] = useState(
    showUserTags && !!character?.userTags?.length,
  );
  const [agentEditorStateFlag2, setFlag2] = useState(false);
  const [agentEditorState5, setState9] = useState(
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
  const [isExcludedForUserTags, setState10] = useState(
    character?.isExcludedForUserTags ||
      emptyAgentDefaults.isExcludedForUserTags,
  );
  const [defaultModel, setState11] = useState(character?.defaultModel || null);
  const [enabled2, setEnabled2] = useState(
    character?.isEnforceDefaultModel ||
      emptyAgentDefaults.isEnforceDefaultModel,
  );
  const [assignedPlugins, setState12] = useState(
    character?.assignedPlugins || emptyAgentDefaults.assignedPlugins,
  );
  const [enabled3, setEnabled3] = useState(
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
  const agentEditorStateValue2 = useMemo(() => {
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
  const [enabled4, setEnabled4] = useState(
    character?.isEnforceSpeechSettings ||
      emptyAgentDefaults.isEnforceSpeechSettings,
  );
  const [speechSettings, setSpeechSettings] = useState(
    character?.speechSettings || {
      ...DEFAULT_SPEECH_SETTINGS,
      speechSource: "elevenlabs",
    },
  );
  const [enabled5, setEnabled5] = useState(
    character?.isEnforceModelParameters ||
      emptyAgentDefaults.isEnforceModelParameters,
  );
  const [modelParameters, setModelParameters] = useReducer(
    (value, value5) => ({
      ...value,
      ...value5,
    }),
    {
      ...defaultModelParameters,
      ...character?.modelParameters,
    },
  );
  const [trainingDataAcessibility, setState13] = useState(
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
  const [pinned, setState14] = useState(
    character?.pinned ?? emptyAgentDefaults.pinned,
  );
  const [enabled6, setEnabled6] = useState(!!character?.memoryEnabled);
  const [enabled7, setEnabled7] = useState(
    character?.temporaryChatByDefault ??
      emptyAgentDefaults.temporaryChatByDefault,
  );
  const [agentEditorStateFlag3, setFlag3] = useState(false);
  const [limits, setLimits] = useState(
    character?.appliedLimits || emptyAgentDefaults.appliedLimits,
  );
  const [agentEditorStateFlag4, setFlag4] = useState(false);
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
  const value7 = useChatRuntimeContext().userCanUse("fillContentWithAI");
  const showModelSection2 =
    showModelSection || character?.trainingFiles?.length > 0;
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const callback = () => ({
    title: state,
    pinned,
    temporaryChatByDefault: enabled7,
    avatarURL,
    description: agentEditorState,
    instruction,
    overrideSystemInstruction: enabled,
    trainingExamples: agentEditorState2.filter(
      (item) => !!(item.assistantText?.trim() && item.userText?.trim()),
    ),
    conversationStarters: agentEditorState3.filter((item) => item.text),
    welcomeMessage,
    userTags: agentEditorState5.map((item) => item.id),
    categories: tags.map((tag) => tag.name),
    isExcludedForUserTags,
    defaultModel,
    isEnforceDefaultModel: enabled2,
    trainingDataAcessibility,
    trainingDataTags: tags2.map((tag) => tag.name),
    isEnforceAssignedPlugins: enabled3,
    assignedPlugins,
    isEnforceSpeechSettings: enabled4,
    speechSettings: enabled4 ? speechSettings : undefined,
    isEnforceModelParameters: enabled5,
    modelParameters: enabled5 ? modelParameters : undefined,
    dynamicContextEndpoints,
    trainingFiles,
    appliedLimits: limits,
    memoryEnabled: enabled6,
  });
  const {
    amount,
    handleForEach: callback3,
    handleSaveAgent: callback4,
    handleUpdate: callback5,
    callback8,
    renderFieldset,
    handleKeyDown,
    agentEditorActionsItems,
    mapped,
  } = useAgentEditorActions({
    _,
    allowSelectModelAutoFill,
    availableModels,
    callback,
    character,
    dynamicContextEndpoints,
    enabled2,
    agentEditorStateFlag,
    agentEditorStateFlag2,
    agentEditorStateFlag3: agentEditorStateFlag4,
    getSimpleCompletion,
    i18n,
    isMissing,
    isUpdating,
    limits,
    onAdd,
    onCancel,
    onUpdate,
    setFlag,
    setModelToAutoFillCharacter,
    setState,
    setState10,
    setState2,
    setState3,
    setState4,
    setState5,
    setValue2: setValue,
    state,
    defaultModel,
    avatarURL,
    agentEditorState,
    instruction,
    trainingFiles,
    userCategories,
    welcomeMessage,
    getModelToAutoFillCharacter,
    value7,
  });
  return {
    _,
    amount,
    callback3,
    callback4,
    callback5,
    callback8,
    renderFieldset,
    dynamicContextEndpoints,
    enabled,
    enabled2,
    enabled3,
    enabled4,
    enabled5,
    enabled6,
    enabled7,
    agentEditorStateFlag,
    agentEditorStateFlag2,
    agentEditorStateFlag3,
    agentEditorStateFlag4,
    handleKeyDown,
    inputRef,
    isMissing,
    agentEditorActionsItems,
    limits,
    mapped,
    modelParameters,
    ref,
    setDynamicContextEndpoints,
    setEnabled,
    setEnabled2,
    setEnabled3,
    setEnabled4,
    setEnabled5,
    setEnabled6,
    setEnabled7,
    setFlag2,
    setFlag3,
    setFlag4,
    setLimits,
    setModelParameters,
    setSpeechSettings,
    setState,
    setState10,
    setState11,
    setState12,
    setState13,
    setState14,
    setState2,
    setState3,
    setState4,
    setState5,
    setState6,
    setState7,
    setState8,
    setState9,
    setTags,
    setTags2,
    setValue2: setValue,
    speechSettings,
    state,
    isExcludedForUserTags,
    agentEditorState: defaultModel,
    agentEditorState2: assignedPlugins,
    trainingDataAcessibility,
    agentEditorState3: pinned,
    agentEditorState4: avatarURL,
    agentEditorState5: agentEditorState,
    agentEditorState6: instruction,
    agentEditorState7: agentEditorState2,
    agentEditorState8: agentEditorState3,
    agentEditorState9: trainingFiles,
    agentEditorState10: agentEditorState4,
    agentEditorState11: agentEditorState5,
    tags,
    tags2,
    textareaRef,
    agentEditorStateValue: welcomeMessage,
    agentEditorStateValue2: agentEditorStateValue,
    agentEditorStateValue3: agentEditorStateValue2,
    agentEditorStateValue4: showModelSection2,
  };
}
