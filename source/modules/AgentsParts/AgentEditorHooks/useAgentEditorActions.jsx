import { prepareTrainingFiles } from "../AgentEditorHandlers/prepareTrainingFiles.jsx";
import { saveAgent } from "../AgentEditorHandlers/saveAgent.jsx";
import { toast } from "react-hot-toast";
import {
  isRuleMissingUserTags,
  messageX2knav,
  emptyAgentDefaults,
} from "../../Agents.jsx";
import { generateAgentFields } from "../AgentEditorHandlers/generateAgentFields.jsx";
import { useEffect } from "react";
import { DEFAULT_PROMPT_CATEGORIES } from "../../state/ApplicationConstants.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { isDeepEqual } from "../../ChatUtilities.jsx";
import { SpinnerIcon } from "../../icons/ReactIconsStrokePack.jsx";
import { MagicWandIcon } from "../MagicWandIcon.jsx";
import { Trans } from "@lingui/react";
import * as HeadlessuiReact2 from "@headlessui/react";
import { AgentsEditorAutoFillModelButton } from "../AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function useAgentEditorActions({
  _,
  allowSelectModelAutoFill,
  availableModels,
  callback: getAgentData,
  character,
  dynamicContextEndpoints,
  enabled2: enabled,
  agentEditorStateFlag,
  agentEditorStateFlag2,
  agentEditorStateFlag3,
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
  value7: canFillWithAI,
}) {
  const getTrainingFiles = () =>
    prepareTrainingFiles({
      _,
      callback: getAgentData,
    });
  const handleForEach = (items) => {
    items.forEach((item) => {
      const text =
        typeof item == "string" ? item : item.metadata?.memoryBlobURL;
      if (text?.startsWith("blob:")) {
        URL.revokeObjectURL(text);
      }
    });
  };
  const handleSaveAgent = () =>
    saveAgent({
      _,
      getTrainingFiles,
      handleForEach,
      dynamicContextEndpoints,
      i18n,
      limits,
      onAdd,
      onCancel,
      setState,
      setState10,
      setState2,
      setState3,
      setState4,
      setState5,
      setValue2: setValue,
      state,
      avatarURL,
      instruction,
    });
  const handleUpdate = async () => {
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
      await onUpdate(
        {
          ...character,
          ...payload,
        },
        {
          throwOnError: true,
        },
      );
      handleForEach(memoryBlobURLs);
      onCancel();
    } catch (error) {
      console.error("Error updating character:", error);
      const userMessage = error.userMessage || i18n._(messageX2knav);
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
      !agentEditorStateFlag &&
      !isUpdating &&
      !agentEditorStateFlag2 &&
      !agentEditorStateFlag3 &&
      event.key === "Enter" &&
      event.metaKey
    ) {
      event.preventDefault();
      if (isMissing) {
        handleUpdate();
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
        availableModels: availableModels2,
        setFlag,
        setState3,
        setState4,
        setValue2: setValue,
        state,
        agentEditorState,
        instruction,
        welcomeMessage,
        getModelToAutoFillCharacter,
        value7: canFillWithAI,
      },
      fieldName,
    );
  const availableModels2 = availableModels;
  const model = enabled
    ? availableModels2.find((model) => model.id === defaultModel)
    : null;
  const amount = (model?.contextLength || 0) / 2;
  const hasUnsavedChanges = () => {
    const agentData = getAgentData();
    const character2 = character || emptyAgentDefaults;
    return Object.keys(agentData).some(
      (item) =>
        JSON.stringify(agentData[item]) !== JSON.stringify(character2[item]) &&
        !(
          !character2[item] &&
          [false, "", [], {}].some(
            (emptyValue) =>
              JSON.stringify(emptyValue) === JSON.stringify(agentData[item]),
          )
        ) &&
        (typeof character2[item] != "object" ||
          typeof agentData[item] != "object" ||
          !isDeepEqual(character2[item], agentData[item])),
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
      handleForEach(trainingFiles);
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
  const mapped = [
    ...userCategories.filter(
      (userCategory) => !DEFAULT_PROMPT_CATEGORIES.includes(userCategory),
    ),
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
      disabled={!state.trim() || agentEditorStateFlag}
    >
      <Button
        data-element-id="agents-editor-auto-fill-button"
        onClick={() => getAgentFields(fieldName)}
        variant="primaryFlat"
        weight="medium"
        layout="row"
        gap="1"
        scale="xs"
        padding="mini"
        wrap="nowrap"
        position="relative"
        className={joinClassNames(
          "h-fit rounded-s-md focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
          allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
        )}
      >
        {agentEditorStateFlag ? (
          <SpinnerIcon className="h-4 w-4 animate-spin" />
        ) : (
          <MagicWandIcon className="h-4 w-4" />
        )}
        <span>
          <Trans id="xBo-m8" /* Auto fill */ />
          {canFillWithAI ? null : <span className="ms-1">🔒</span>}
        </span>
      </Button>
      {allowSelectModelAutoFill ? (
        <HeadlessuiReact2
          value={getModelToAutoFillCharacter}
          onChange={setModelToAutoFillCharacter}
        >
          <AgentsEditorAutoFillModelButton
            availableModels={availableModels2}
            modelID={getModelToAutoFillCharacter}
          />
        </HeadlessuiReact2>
      ) : null}
    </fieldset>
  );
  return {
    amount,
    handleForEach,
    handleSaveAgent,
    handleUpdate,
    callback8: closeIfConfirmed,
    renderFieldset,
    handleKeyDown,
    agentEditorActionsItems: availableModels2,
    mapped,
  };
}
