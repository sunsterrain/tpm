import { useLingui } from "@lingui/react";
import { useGenerator } from "../../ModelResponse.jsx";
import * as React from "react";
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
import "../AgentEditorHandlers/agentEditorHandler.jsx";
import "../AgentEditorHandlers/agentEditorHandler2.jsx";
import "react-hot-toast";
import "../AgentEditorHandlers/agentEditorHandler3.jsx";
import "../../state/ApplicationConstants.jsx";
import "../../components/ui/Button.jsx";
import "../../icons/ReactIconsStrokePack.jsx";
import "../MagicWandIcon.jsx";
import "@headlessui/react";
import "../AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
import { useAgentEditorHandleKeyDownHandleKeyDown } from "./useAgentEditorHandleKeyDownHandleKeyDown.jsx";
export function useAgentEditorHandleKeyDown({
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
  let { i18n, _: _ } = useLingui();
  let { getSimpleCompletion } = useGenerator();
  let isMissing = !!character;
  let [state, setState] = React.useState(
    character?.title || emptyAgentDefaults.title,
  );
  let [state2, setState2] = React.useState(
    character?.avatarURL || pickRandomAvatarUrl(),
  );
  let [state3, setState3] = React.useState(
    character?.description || emptyAgentDefaults.description,
  );
  let [state4, setState4] = React.useState(
    character?.instruction || emptyAgentDefaults.instruction,
  );
  let [enabled, setEnabled] = React.useState(
    character?.overrideSystemInstruction ||
      emptyAgentDefaults.overrideSystemInstruction,
  );
  let [state5, setState5] = React.useState(
    character?.trainingExamples || emptyAgentDefaults.trainingExamples,
  );
  let [state6, setState6] = React.useState(
    character?.conversationStarters || emptyAgentDefaults.conversationStarters,
  );
  let [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
    character?.dynamicContextEndpoints ||
      emptyAgentDefaults.dynamicContextEndpoints,
  );
  let [state7, setState7] = React.useState(
    character?.trainingFiles || emptyAgentDefaults.trainingFiles,
  );
  let [value2, setValue2] = React.useState(
    character?.welcomeMessage || emptyAgentDefaults.welcomeMessage,
  );
  let [flag, setFlag] = React.useState(false);
  let [state8, setState8] = React.useState(
    showUserTags && !!character?.userTags?.length,
  );
  let [flag2, setFlag2] = React.useState(false);
  let [state9, setState9] = React.useState(
    character?.userTags?.map((item) => ({
      id: item,
    })) || emptyAgentDefaults.userTags,
  );
  let [tags, setTags] = React.useState(
    character?.categories?.map?.((item) => ({
      id: item,
      name: item,
    })) || emptyAgentDefaults.categories,
  );
  let [state10, setState10] = React.useState(
    character?.isExcludedForUserTags ||
      emptyAgentDefaults.isExcludedForUserTags,
  );
  let [state11, setState11] = React.useState(character?.defaultModel || null);
  let [enabled2, setEnabled2] = React.useState(
    character?.isEnforceDefaultModel ||
      emptyAgentDefaults.isEnforceDefaultModel,
  );
  let [state12, setState12] = React.useState(
    character?.assignedPlugins || emptyAgentDefaults.assignedPlugins,
  );
  let [enabled3, setEnabled3] = React.useState(
    character?.isEnforceAssignedPlugins ||
      emptyAgentDefaults.isEnforceAssignedPlugins,
  );
  let value3 = React.useMemo(() => {
    let set = new Set(
        (allPlugins || []).map((item) => item.uuid).filter(Boolean),
      ),
      set2 = new Set((allPlugins || []).map((item) => item.id).filter(Boolean));
    return Object.values(state12 || {}).filter(
      (item) =>
        !!item && (item.uuid ? !set.has(item.uuid) : !set2.has(item.id)),
    );
  }, [state12, allPlugins]);
  let value4 = React.useMemo(() => {
    let items = allPlugins || [];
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
  let [enabled4, setEnabled4] = React.useState(
    character?.isEnforceSpeechSettings ||
      emptyAgentDefaults.isEnforceSpeechSettings,
  );
  let [speechSettings, setSpeechSettings] = React.useState(
    character?.speechSettings || {
      ...DEFAULT_SPEECH_SETTINGS,
      speechSource: "elevenlabs",
    },
  );
  let [enabled5, setEnabled5] = React.useState(
    character?.isEnforceModelParameters ||
      emptyAgentDefaults.isEnforceModelParameters,
  );
  let [modelParameters, setModelParameters] = React.useReducer(
    (value, value5) => ({
      ...value,
      ...value5,
    }),
    {
      ...defaultModelParameters,
      ...character?.modelParameters,
    },
  );
  let [state13, setState13] = React.useState(
    character
      ? character.trainingDataAcessibility
      : emptyAgentDefaults.trainingDataAcessibility,
  );
  let [tags2, setTags2] = React.useState(
    character?.trainingDataTags?.map((item) => ({
      id: item,
      name: item,
    })) || emptyAgentDefaults.trainingDataTags,
  );
  let [state14, setState14] = React.useState(
    character?.pinned ?? emptyAgentDefaults.pinned,
  );
  let [enabled6, setEnabled6] = React.useState(!!character?.memoryEnabled);
  let [enabled7, setEnabled7] = React.useState(
    character?.temporaryChatByDefault ??
      emptyAgentDefaults.temporaryChatByDefault,
  );
  let [flag3, setFlag3] = React.useState(false);
  let [limits, setLimits] = React.useState(
    character?.appliedLimits || emptyAgentDefaults.appliedLimits,
  );
  let [flag4, setFlag4] = React.useState(false);
  let [modelToAutoFillCharacter, setModelToAutoFillCharacter] =
    useModelToAutoFillCharacter("gpt-5-mini");
  let value6 = React.useMemo(
    () =>
      availableModels.find(
        (availableModel) => availableModel.id === modelToAutoFillCharacter,
      )
        ? modelToAutoFillCharacter
        : availableModels[0]?.id,
    [availableModels, modelToAutoFillCharacter],
  );
  let inputRef = React.useRef(null);
  let textareaRef = React.useRef(null);
  let ref = React.useRef(null);
  let value7 = useChatRuntimeContext().userCanUse("fillContentWithAI");
  let value8 = showModelSection || character?.trainingFiles?.length > 0;
  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  let callback = () => ({
    title: state,
    pinned: state14,
    temporaryChatByDefault: enabled7,
    avatarURL: state2,
    description: state3,
    instruction: state4,
    overrideSystemInstruction: enabled,
    trainingExamples: state5.filter(
      (item) => !!(item.assistantText?.trim() && item.userText?.trim()),
    ),
    conversationStarters: state6.filter((item) => item.text),
    welcomeMessage: value2,
    userTags: state9.map((item) => item.id),
    categories: tags.map((tag) => tag.name),
    isExcludedForUserTags: state10,
    defaultModel: state11,
    isEnforceDefaultModel: enabled2,
    trainingDataAcessibility: state13,
    trainingDataTags: tags2.map((item) => item.name),
    isEnforceAssignedPlugins: enabled3,
    assignedPlugins: state12,
    isEnforceSpeechSettings: enabled4,
    speechSettings: enabled4 ? speechSettings : undefined,
    isEnforceModelParameters: enabled5,
    modelParameters: enabled5 ? modelParameters : undefined,
    dynamicContextEndpoints,
    trainingFiles: state7,
    appliedLimits: limits,
    memoryEnabled: enabled6,
  });
  const {
    amount,
    callback3,
    callback4,
    callback5,
    callback8,
    callback9,
    handleKeyDown,
    items2,
    mapped,
  } = useAgentEditorHandleKeyDownHandleKeyDown({
    _,
    allowSelectModelAutoFill,
    availableModels,
    callback,
    character,
    dynamicContextEndpoints,
    enabled2,
    flag,
    flag2,
    flag4,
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
    setValue2,
    state,
    state11,
    state2,
    state3,
    state4,
    state7,
    userCategories,
    value2,
    value6,
    value7,
  });
  return {
    _,
    amount,
    callback3,
    callback4,
    callback5,
    callback8,
    callback9,
    dynamicContextEndpoints,
    enabled,
    enabled2,
    enabled3,
    enabled4,
    enabled5,
    enabled6,
    enabled7,
    flag,
    flag2,
    flag3,
    flag4,
    handleKeyDown,
    inputRef,
    isMissing,
    items2,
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
    setValue2,
    speechSettings,
    state,
    state10,
    state11,
    state12,
    state13,
    state14,
    state2,
    state3,
    state4,
    state5,
    state6,
    state7,
    state8,
    state9,
    tags,
    tags2,
    textareaRef,
    value2,
    value3,
    value4,
    value8,
  };
}
