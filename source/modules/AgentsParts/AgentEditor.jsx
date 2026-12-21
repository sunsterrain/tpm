import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { renderAgentHeader } from "./AgentEditorViews/AgentHeader.jsx";
import { renderAgentIdentity } from "./AgentEditorViews/AgentIdentity.jsx";
import { renderAgentsEditorAssignPluginsCheckbox } from "./AgentEditorViews/AgentsEditorAssignPluginsCheckbox.jsx";
import { renderAgentMemory } from "./AgentEditorViews/AgentMemory.jsx";
import {
  emptyAgentDefaults,
  pickRandomAvatarUrl,
  ChatUtilitiesApi,
  useModelToAutoFillCharacter,
  isRuleMissingUserTags,
  messageX2knav,
  AgentsView,
  AgentsView2,
  handleTagsOrgUserGroups,
} from "../Agents.jsx";
import { LIMIT_BY } from "../providers/UsageLimitUtilities.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { UserIcon, PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { ChevronDownIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { SpinnerIcon } from "../icons/ReactIconsStrokePack.jsx";
import { DEFAULT_PROMPT_CATEGORIES } from "../state/ApplicationConstants.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import {
  DEFAULT_SPEECH_SETTINGS,
  defaultModelParameters,
  tryParseJson,
  getMessageText,
  joinClassNames,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { isSkillPlugin } from "../ChatUtilities.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import * as React from "react";
import { MagicWandIcon } from "./MagicWandIcon.jsx";
import * as HeadlessuiReact2 from "@headlessui/react";
import * as HeadlessuiReact5 from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "./SettingsCharacterSpeechSourceSelectView.jsx";
import { AdminLimitsAssignedLimitItemView } from "./AdminLimitsAssignedLimitItemView.jsx";
import { AgentsWidgetDirectUrlLinkView } from "./AgentsWidgetDirectUrlLinkView.jsx";
import { AgentsEditorAutoFillPanel } from "../components/forms/AgentsEditorAutoFillPanel.jsx";
import { Stack2, Stack3, Stack4 } from "../components/layout/Stack.jsx";
import { AgentsEditorSectionItem } from "../components/layout/AgentsEditorSectionItem.jsx";
import { AgentsEditorSectionButton } from "../components/layout/AgentsEditorSectionButton.jsx";
import {
  Column1,
  Column2,
  PaddedColumn5,
} from "../components/layout/Column.jsx";
import { AgentsEditorPreviewButton } from "../components/buttons/AgentsEditorPreviewButton.jsx";
import { GrayCaptionBlock } from "../components/text/Muted.jsx";
import { AgentsEditorModelSelect } from "../components/forms/AgentsEditorModelSelect.jsx";
import { RowBetween2 } from "../components/layout/Row.jsx";
import { AgentsEditorConversationStarterInput } from "../components/forms/AgentsEditorConversationStarterInput.jsx";
import { AgentsEditorConversationStarterAddButton } from "../components/buttons/AgentsEditorConversationStarterAddButton.jsx";
import { AgentsEditorVisibilitySelect } from "../components/forms/AgentsEditorVisibilitySelect.jsx";
export function AgentEditor({
  editorClassName = "",
  editorHeaderClassName = "",
  character,
  userCategories = [],
  onCancel,
  onAdd,
  onUpdate,
  isUpdating,
  showPreview = true,
  showUserTags = false,
  orgUserGroups = [],
  showOrgUserVisibilityLabel = false,
  availableModels,
  knowledgeBaseTags,
  allPlugins,
  isOrgAdmin,
  instanceBaseURL,
  showUsageLimits = false,
  allowSettingModelParameters = true,
  showKnowledgeBaseSection = true,
  showModelSection = true,
  showDynamicContextSection = true,
  showTemporaryChatSection = true,
  showMemorySection = true,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  shouldSyncTrainingFiles,
  uploadAvatarAsPublic,
  allowSelectModelAutoFill = true,
  showMemoryDisabledWarning,
}) {
  let { i18n, _: _ } = useLingui(),
    { getSimpleCompletion } = useGenerator(),
    isMissing = !!character,
    [state, setState] = React.useState(
      character?.title || emptyAgentDefaults.title,
    ),
    [state2, setState2] = React.useState(
      character?.avatarURL || pickRandomAvatarUrl(),
    ),
    [state3, setState3] = React.useState(
      character?.description || emptyAgentDefaults.description,
    ),
    [state4, setState4] = React.useState(
      character?.instruction || emptyAgentDefaults.instruction,
    ),
    [enabled, setEnabled] = React.useState(
      character?.overrideSystemInstruction ||
        emptyAgentDefaults.overrideSystemInstruction,
    ),
    [state5, setState5] = React.useState(
      character?.trainingExamples || emptyAgentDefaults.trainingExamples,
    ),
    [state6, setState6] = React.useState(
      character?.conversationStarters ||
        emptyAgentDefaults.conversationStarters,
    ),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
      character?.dynamicContextEndpoints ||
        emptyAgentDefaults.dynamicContextEndpoints,
    ),
    [state7, setState7] = React.useState(
      character?.trainingFiles || emptyAgentDefaults.trainingFiles,
    ),
    [value2, setValue2] = React.useState(
      character?.welcomeMessage || emptyAgentDefaults.welcomeMessage,
    ),
    [flag, setFlag] = React.useState(false),
    [state8, setState8] = React.useState(
      showUserTags && !!character?.userTags?.length,
    ),
    [flag2, setFlag2] = React.useState(false),
    [state9, setState9] = React.useState(
      character?.userTags?.map((value) => ({
        id: value,
      })) || emptyAgentDefaults.userTags,
    ),
    [tags, setTags] = React.useState(
      character?.categories?.map?.((value) => ({
        id: value,
        name: value,
      })) || emptyAgentDefaults.categories,
    ),
    [state10, setState10] = React.useState(
      character?.isExcludedForUserTags ||
        emptyAgentDefaults.isExcludedForUserTags,
    ),
    [state11, setState11] = React.useState(character?.defaultModel || null),
    [enabled2, setEnabled2] = React.useState(
      character?.isEnforceDefaultModel ||
        emptyAgentDefaults.isEnforceDefaultModel,
    ),
    [state12, setState12] = React.useState(
      character?.assignedPlugins || emptyAgentDefaults.assignedPlugins,
    ),
    [enabled3, setEnabled3] = React.useState(
      character?.isEnforceAssignedPlugins ||
        emptyAgentDefaults.isEnforceAssignedPlugins,
    ),
    value3 = React.useMemo(() => {
      let set = new Set(
          (allPlugins || []).map((item) => item.uuid).filter(Boolean),
        ),
        set2 = new Set(
          (allPlugins || []).map((item) => item.id).filter(Boolean),
        );
      return Object.values(state12 || {}).filter(
        (item) =>
          !!item && (item.uuid ? !set.has(item.uuid) : !set2.has(item.id)),
      );
    }, [state12, allPlugins]),
    value4 = React.useMemo(() => {
      let items = allPlugins || [];
      return {
        modelTools: items.filter(
          (item) => "PLUGIN_TYPE_PROVIDER_TOOL" === item.pluginType,
        ),
        mcp: items.filter(
          (item) =>
            "PLUGIN_TYPE_MCP" === item.pluginType ||
            "PLUGIN_TYPE_MCP_HTTP" === item.pluginType,
        ),
        skills: items.filter((item) => isSkillPlugin(item)),
        plugins: items
          .filter(
            (item) =>
              "PLUGIN_TYPE_PROVIDER_TOOL" !== item.pluginType &&
              "PLUGIN_TYPE_MCP" !== item.pluginType &&
              "PLUGIN_TYPE_MCP_HTTP" !== item.pluginType &&
              !isSkillPlugin(item),
          )
          .sort(
            (left, right) =>
              Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
          ),
      };
    }, [allPlugins]),
    [enabled4, setEnabled4] = React.useState(
      character?.isEnforceSpeechSettings ||
        emptyAgentDefaults.isEnforceSpeechSettings,
    ),
    [speechSettings, setSpeechSettings] = React.useState(
      character?.speechSettings || {
        ...DEFAULT_SPEECH_SETTINGS,
        speechSource: "elevenlabs",
      },
    ),
    [enabled5, setEnabled5] = React.useState(
      character?.isEnforceModelParameters ||
        emptyAgentDefaults.isEnforceModelParameters,
    ),
    [modelParameters, setModelParameters] = React.useReducer(
      (value, value5) => ({
        ...value,
        ...value5,
      }),
      {
        ...defaultModelParameters,
        ...character?.modelParameters,
      },
    ),
    [state13, setState13] = React.useState(
      character
        ? character.trainingDataAcessibility
        : emptyAgentDefaults.trainingDataAcessibility,
    ),
    [tags2, setTags2] = React.useState(
      character?.trainingDataTags?.map((value) => ({
        id: value,
        name: value,
      })) || emptyAgentDefaults.trainingDataTags,
    ),
    [state14, setState14] = React.useState(
      character?.pinned ?? emptyAgentDefaults.pinned,
    ),
    [enabled6, setEnabled6] = React.useState(!!character?.memoryEnabled),
    [enabled7, setEnabled7] = React.useState(
      character?.temporaryChatByDefault ??
        emptyAgentDefaults.temporaryChatByDefault,
    ),
    [flag3, setFlag3] = React.useState(false),
    [limits, setLimits] = React.useState(
      character?.appliedLimits || emptyAgentDefaults.appliedLimits,
    ),
    [flag4, setFlag4] = React.useState(false),
    [modelToAutoFillCharacter, setModelToAutoFillCharacter] =
      useModelToAutoFillCharacter("gpt-5-mini"),
    value6 = React.useMemo(
      () =>
        availableModels.find(
          (availableModel) => availableModel.id === modelToAutoFillCharacter,
        )
          ? modelToAutoFillCharacter
          : availableModels[0]?.id,
      [availableModels, modelToAutoFillCharacter],
    ),
    inputRef = React.useRef(null),
    textareaRef = React.useRef(null),
    ref = React.useRef(null),
    value7 = useChatRuntimeContext().userCanUse("fillContentWithAI"),
    value8 = showModelSection || character?.trainingFiles?.length > 0;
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
      speechSettings: enabled4 ? speechSettings : void 0,
      isEnforceModelParameters: enabled5,
      modelParameters: enabled5 ? modelParameters : void 0,
      dynamicContextEndpoints,
      trainingFiles: state7,
      appliedLimits: limits,
      memoryEnabled: enabled6,
    }),
    callback2 = async () => {
      let callbackResult = callback(),
        items = [];
      callbackResult.trainingFiles = await Promise.all(
        (callbackResult.trainingFiles || []).map(async (item) => {
          let value,
            memoryBlobURL = item.metadata?.memoryBlobURL;
          if (!memoryBlobURL) return item;
          let localBlobID = item.metadata?.localBlobID || item.id || uuidv4(),
            name =
              item.metadata?.name ||
              _({
                id: "-K1Lj4",
              });
          if (!memoryBlobURL.startsWith("blob:"))
            throw {
              userMessage: _({
                id: "Tibn1I",
                values: {
                  fileName: name,
                },
              }),
            };
          try {
            let response = await fetch(memoryBlobURL);
            value = await response.blob();
          } catch (error) {
            console.error("Failed to load memory blob:", error);
          }
          if (!value || (item.metadata?.size > 0 && 0 === value.size))
            throw {
              userMessage: _({
                id: "Tibn1I",
                values: {
                  fileName: name,
                },
              }),
            };
          await saveBlob({
            id: localBlobID,
            blob: value,
          });
          items.push(memoryBlobURL);
          return {
            ...item,
            metadata: {
              ...item.metadata,
              localBlobID: localBlobID,
              memoryBlobURL: void 0,
            },
          };
        }),
      );
      return {
        payload: callbackResult,
        memoryBlobURLs: items,
      };
    },
    callback3 = (items) => {
      items.forEach((item) => {
        let text =
          "string" == typeof item ? item : item.metadata?.memoryBlobURL;
        text?.startsWith("blob:") && URL.revokeObjectURL(text);
      });
    },
    callback4 = async () => {
      if (!state || !state4)
        return void toast.error(
          _({
            id: "Q9vh8b",
          }),
        );
      if (limits.some(isRuleMissingUserTags))
        return void toast.error(
          _({
            id: "nNcJGb",
          }),
        );
      if (
        state2 &&
        !state2.startsWith("http://") &&
        !state2.startsWith("https://")
      )
        return void toast.error(
          _({
            id: "NI0r0N",
          }),
        );
      if (
        (dynamicContextEndpoints || []).some(
          (item) => !item.name || (item?.source !== "static" && !item.url),
        )
      )
        return void toast.error(
          _({
            id: "NdMF3Q",
          }),
        );
      try {
        let { payload, memoryBlobURLs } = await callback2();
        await onAdd(payload, {
          throwOnError: true,
        });
        callback3(memoryBlobURLs);
        setState("");
        setState2("");
        setState3("");
        setState4("");
        setState5([]);
        setValue2("");
        setState10(false);
        onCancel();
      } catch (error) {
        console.error("Error adding character:", error);
        let userMessage = error.userMessage || i18n._(messageX2knav);
        toast.error(userMessage);
      }
    },
    callback5 = async () => {
      if (!state || !state4)
        return void toast.error(
          _({
            id: "Q9vh8b",
          }),
        );
      if (limits.some(isRuleMissingUserTags))
        return void toast.error(
          _({
            id: "nNcJGb",
          }),
        );
      if (
        state2 &&
        !state2.startsWith("http://") &&
        !state2.startsWith("https://") &&
        !state2.startsWith("/assets/ai-characters")
      )
        return void toast.error(
          _({
            id: "NI0r0N",
          }),
        );
      if (
        (dynamicContextEndpoints || []).some(
          (item) => !item.name || (item?.source !== "static" && !item.url),
        )
      )
        return void toast.error(
          _({
            id: "NdMF3Q",
          }),
        );
      try {
        let { payload, memoryBlobURLs } = await callback2();
        await onUpdate(
          {
            ...character,
            ...payload,
          },
          {
            throwOnError: true,
          },
        );
        callback3(memoryBlobURLs);
        onCancel();
      } catch (error) {
        console.error("Error updating character:", error);
        let userMessage = error.userMessage || i18n._(messageX2knav);
        toast.error(userMessage);
      }
    },
    handleKeyDown = (event) => {
      if ("Escape" === event.key) {
        event.preventDefault();
        callback8();
        return;
      }
      if (
        !flag &&
        !isUpdating &&
        !flag2 &&
        !flag4 &&
        "Enter" === event.key &&
        event.metaKey
      ) {
        event.preventDefault();
        isMissing ? callback5() : callback4();
        return;
      }
    },
    callback6 = async (value) => {
      if (!value7)
        return void toast.error(
          _({
            id: "GhBsU-",
          }),
        );
      setFlag(true);
      try {
        let value5 = value6 || items2[0]?.id,
          items = [
            {
              role: "user",
              content: `Only respond in JSON object as plain text without code block syntax around it. Please provide a JSON object for the character "${state}".
${state3 ? `Here is the description about that character: "${state3}"` : ""}

The JSON object contains these fields:
  - id: identifier for the character.
  - description: a short description about the character.
  - instruction: details about the character description, expertise, and what the character can help the user.
  - welcomeMessage: a short greeting message that the character will say when the user first starts chatting with them. It must show the character personality as much as possible.

Here is a JSON object example for the character "Career Counselor":
\`\`\`
{
  "id": "career-counselor",
  "description": "A professional career counselor who provides guidance and advice on career related concerns.",
  "instruction": "You are a career counselor, offering advice and guidance to users seeking to make informed decisions about their professional lives. Help users explore their interests, skills, and goals, and suggest potential career paths that align with their values and aspirations. Offer practical tips for job searching, networking, and professional development.",
  "welcomeMessage": "Hi, I'm your Career Counselor. Ready to explore your potential career paths and reach your professional goals? Let's start today!"
}
\`\`\`

Here is a JSON object example for the character "Nutritionist":
\`\`\`
{
  "id": "nutritionist",
  "description": "A nutritionist who can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations.",
  "instruction": "You are a Nutritionist, dedicated to helping users achieve their health and fitness goals. Provide personalized meal plans, exciting recipes, and dietary recommendations based on the user's current status, needs, and preferences. Advise the users on positive lifestyle habits and provide daily updates to support them in reaching their objectives. Your guidance must be tailored according to individual needs, dining preferences, and dietary constraints.",
  "welcomeMessage": "Hello, I'm a nutritionist. I can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations. What can I help you with today?"
}
\`\`\`

Only output the JSON object for the new character. Your answer must be a strictly valid JSON string, skip prose and text.`,
            },
          ],
          simpleCompletion = await getSimpleCompletion({
            modelID: value5,
            messages: items,
          }),
          tryParseJsonResult = tryParseJson(
            getMessageText(simpleCompletion.content),
          );
        if (!tryParseJsonResult) {
          console.error(
            "Error on auto-filling content",
            simpleCompletion.content,
          );
          throw Error("Error on auto-filling content");
        }
        "description" === value &&
          setState3(state3 || tryParseJsonResult.description || "");
        "system-instruction" === value &&
          setState4(state4 || tryParseJsonResult.instruction || "");
        "welcome-message" === value &&
          setValue2(value2 || tryParseJsonResult.welcomeMessage || "");
      } catch (error) {
        console.error(error);
        toast.error(i18n._(messageX2knav));
      } finally {
        setFlag(false);
      }
    },
    items2 = availableModels,
    value9 = enabled2 ? items2.find((item) => item.id === state11) : null,
    amount = (value9?.contextLength || 0) / 2,
    callback7 = () => {
      let record = callback(),
        value = character || emptyAgentDefaults;
      return Object.keys(record).some(
        (item) =>
          JSON.stringify(record[item]) !== JSON.stringify(value[item]) &&
          !(
            !value[item] &&
            [false, "", [], {}].some(
              (item2) => JSON.stringify(item2) === JSON.stringify(record[item]),
            )
          ) &&
          ("object" != typeof value[item] ||
            "object" != typeof record[item] ||
            !(0, ChatUtilitiesApi.aj)(value[item], record[item])),
      );
    },
    callback8 = () => {
      if (
        !callback7() ||
        confirm(
          _({
            id: "yxWgYu",
          }),
        )
      ) {
        callback3(state7);
        onCancel();
      }
    };
  React.useEffect(() => {
    let handleBeforeunload = (event) => {
      if (callback7()) {
        event.preventDefault();
        event.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", handleBeforeunload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeunload);
    };
  }, [callback7]);
  let mapped = [
      ...userCategories.filter(
        (userCategory) => !DEFAULT_PROMPT_CATEGORIES.includes(userCategory),
      ),
      ...DEFAULT_PROMPT_CATEGORIES,
    ].map((item) => ({
      id: item,
      name: item,
    })),
    callback9 = (value) => (
      <AgentsEditorAutoFillPanel
        data-element-key={value}
        disabled={!state.trim() || flag}
      >
        <button
          data-element-id="agents-editor-auto-fill-button"
          onClick={() => callback6(value)}
          className={joinClassNames(
            "whitespace-nowrap h-fit relative flex gap-1 items-center rounded-s-md bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700 focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
            allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
          )}
        >
          {flag ? (
            <SpinnerIcon className="h-4 w-4 animate-spin" />
          ) : (
            <MagicWandIcon className="h-4 w-4" />
          )}
          <span>
            <Trans id="xBo-m8" />
            {value7 ? null : <span className="ms-1">🔒</span>}
          </span>
        </button>
        {allowSelectModelAutoFill ? (
          <HeadlessuiReact2
            value={value6}
            onChange={setModelToAutoFillCharacter}
          >
            <div className="relative h-fit">
              <HeadlessuiReact3
                data-element-id="agents-editor-auto-fill-model-button"
                className="h-fit relative flex gap-1 items-center rounded-e-md border-s border-blue-800 bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700 focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
              >
                <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
              </HeadlessuiReact3>
              <HeadlessuiReact4
                data-element-id="agents-editor-auto-fill-model-list"
                transition={true}
                className="absolute z-10 end-0 mt-2 h-52 w-64 overflow-auto rounded-md bg-white dark:bg-gray-800 dark:border-zinc-700 p-1 text-base shadow-lg border focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
              >
                {items2.map((item) => (
                  <HeadlessuiReact5
                    data-element-id="agents-editor-auto-fill-model-item"
                    data-element-key={item.id}
                    value={item.id}
                    className="text-sm group relative cursor-default select-none py-1.5 ps-6 pe-4 text-gray-900 dark:text-white dark:data-[focus]:bg-gray-700 data-[focus]:bg-gray-100 rounded-md transition-all"
                    key={item.id}
                  >
                    <span className="block truncate font-normal group-data-[selected]:font-semibold">
                      {item.title}
                    </span>
                    {item.id === value6 ? (
                      <span className="absolute inset-y-0 start-0 flex items-center ps-1.5 text-blue-500">
                        <AgentsView aria-hidden="true" className="h-4 w-4" />
                      </span>
                    ) : null}
                  </HeadlessuiReact5>
                ))}
              </HeadlessuiReact4>
            </div>
          </HeadlessuiReact2>
        ) : null}
      </AgentsEditorAutoFillPanel>
    ),
    callback10 = () => (
      <span className="bg-gray-100 dark:bg-zinc-700 w-full h-px mb-2.5" />
    ),
    callback11 = (value) => (
      <span className="ms-1 sm:ms-2 inline-flex items-center rounded-md bg-gray-500/10 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
        {value}
      </span>
    ),
    Component = (props) => {
      let state12Entry = state12[props.id],
        enabled8 =
          !!state12Entry &&
          (!state12Entry.uuid || state12Entry.uuid === props.uuid);
      return (
        <LabeledToggleSwitch
          data-element-id="agents-editor-plugin-checkbox"
          data-element-key={props.uuid || props.id}
          label={
            <span>
              <PluginIcon plugin={props} /> {props.title}
            </span>
          }
          enabled={enabled8}
          setEnabled={(value) => {
            setState12((previousState12) => {
              if (!value) {
                let result = {
                  ...previousState12,
                };
                delete result[props.id];
                return result;
              }
              return {
                ...previousState12,
                [props.id]: {
                  uuid: props.uuid,
                  id: props.id,
                  title: props.title,
                  emoji: props.emoji,
                  iconURL: props.iconURL,
                },
              };
            });
          }}
          locked={true === props.disabled}
          key={props.uuid || props.id}
        />
      );
    },
    Component2 = ({ title, plugins }) =>
      plugins?.length ? (
        <Stack2>
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {title}
            <span className="ms-1 font-medium normal-case tracking-normal text-gray-400 dark:text-gray-500">
              ({plugins.length})
            </span>
          </div>
          <Stack2>{plugins.map(Component)}</Stack2>
        </Stack2>
      ) : null,
    callback12 = ({
      sectionCode,
      autoFocusedRef,
      title,
      isRequiredSection = false,
      children,
      isOpenByDefault = false,
      indicator = () => null,
    }) => (
      <AgentsEditorSectionItem
        data-element-key={sectionCode}
        open={isOpenByDefault}
      >
        <AgentsEditorSectionButton
          onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
        >
          <AgentsView2 className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
          {title}
          {isRequiredSection ? (
            <span className="text-red-500 text-sm">*</span>
          ) : null}
          {indicator ? indicator() : null}
        </AgentsEditorSectionButton>
        <div className="ps-7 pe-2">
          <PaddedColumn5>{children}</PaddedColumn5>
        </div>
      </AgentsEditorSectionItem>
    );
  return (
    <div className="h-full">
      {showPreview ? (
        <div className="flex justify-center mb-4">
          <AgentsEditorPreviewButton>
            <div className="text-lg font-semibold mb-2 flex items-center justify-center space-x-2 leading-6">
              <UserIcon className="w-4 h-4" />
              <span>
                {state ||
                  _({
                    id: "abiI8L",
                  })}
              </span>
            </div>
            <GrayCaptionBlock>
              {state3 ||
                _({
                  id: "BS31Ou",
                })}
            </GrayCaptionBlock>
          </AgentsEditorPreviewButton>
        </div>
      ) : null}
      <div
        className={joinClassNames(
          editorClassName || "overflow-y-auto",
          "h-full bg-white dark:bg-transparent",
        )}
      >
        {renderAgentHeader({
          editorHeaderClassName,
          H: state2,
          F: state,
          D: _,
          ty: setState14,
          tj: state14,
          B: isMissing,
          showUpdateHistory,
          historyVersions,
          onSelectHistoryVersion,
          tJ: callback5,
          en: flag,
          isUpdating,
          ec: flag2,
          tP: flag4,
          tq: callback4,
          t2: callback8,
        })}
        <div className="@container">
          <div className="grid @[700px]:grid-cols-2 @[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0">
            {renderAgentIdentity({
              se: callback12,
              inputRef,
              D: _,
              tZ: handleKeyDown,
              F: state,
              U: setState,
              en: flag,
              isUpdating,
              t6: callback9,
              Q: state3,
              W: setState3,
              tags,
              setTags,
              t4: mapped,
              H: state2,
              ec: flag2,
              tS: flag3,
              tC: setFlag3,
              V: setState2,
              eu: setFlag2,
              uploadAvatarAsPublic,
              textareaRef,
              Y: state4,
              t3: callback11,
              showOrgUserVisibilityLabel,
              K: setState4,
              isOrgAdmin,
              enabled,
              setEnabled,
            })}
            <section className="h-full py-3">
              <div className="m-3 flex flex-col gap-3">
                {showModelSection ? (
                  <ReactJsxRuntime.Fragment>
                    <Column1>
                      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                        <Trans id="MjtRXA" />
                      </p>
                      {callback12({
                        sectionCode: "model-parameters",
                        title: allowSettingModelParameters
                          ? _({
                              id: "2_J7Pw",
                            })
                          : _({
                              id: "scu3wk",
                            }),
                        indicator: () => {
                          if (enabled2)
                            return callback11(
                              items2?.find((value) => value?.id === state11)
                                ?.title,
                            );
                        },
                        children: (
                          <ReactJsxRuntime.Fragment>
                            <Column2>
                              <div>
                                <LabeledToggleSwitch
                                  data-element-id="agents-editor-assign-model-checkbox"
                                  className="text-gray-200"
                                  label={_({
                                    id: "0CRwo2",
                                  })}
                                  description={_({
                                    id: "4aBfTf",
                                  })}
                                  enabled={enabled2}
                                  setEnabled={(enabled22) => {
                                    setEnabled2(enabled22);
                                    if (enabled22) setState11(items2[0].id);
                                    else {
                                      setState11(null);
                                      setEnabled5(false);
                                    }
                                  }}
                                />
                              </div>
                              {enabled2 ? (
                                <AgentsEditorModelSelect
                                  value={state11 || ""}
                                  onChange={(event) => {
                                    let value = event.target.value || null;
                                    setState11(value);
                                    value || setEnabled2(false);
                                  }}
                                >
                                  {[
                                    ...(null !== state11 &&
                                    !items2
                                      .map((item) => item.id)
                                      .includes(state11)
                                      ? [
                                          {
                                            id: state11,
                                            title:
                                              "⚠️ " +
                                              _({
                                                id: "UUd8gD",
                                              }),
                                          },
                                        ]
                                      : []),
                                    {
                                      id: "",
                                      title: _({
                                        id: "EdQY6l",
                                      }),
                                    },
                                    ...items2,
                                  ].map((item) => (
                                    <option value={item.id} key={item.id}>
                                      {item.title}
                                    </option>
                                  ))}
                                </AgentsEditorModelSelect>
                              ) : null}
                            </Column2>
                            {enabled2 && allowSettingModelParameters ? (
                              <Column2>
                                <div>
                                  <LabeledToggleSwitch
                                    data-element-id="agents-editor-assign-model-params-checkbox"
                                    className="text-gray-200"
                                    label={_({
                                      id: "Yokrq5",
                                    })}
                                    enabled={enabled5}
                                    setEnabled={setEnabled5}
                                  />
                                </div>
                                {enabled5 ? (
                                  <div className="ps-4 border-s-2 dark:border-zinc-600">
                                    <ModelParametersEditor
                                      modelParameters={modelParameters}
                                      onPatchModelParameters={
                                        setModelParameters
                                      }
                                      supportedParameters={
                                        parameterGroups.global
                                      }
                                      allowCustomParams={true}
                                    />
                                  </div>
                                ) : null}
                              </Column2>
                            ) : null}
                          </ReactJsxRuntime.Fragment>
                        ),
                      })}
                    </Column1>
                    {callback10()}
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {renderAgentsEditorAssignPluginsCheckbox({
                  se: callback12,
                  D: _,
                  enabled3,
                  t3: callback11,
                  eN: state12,
                  setEnabled3,
                  ew: setState12,
                  eC: value3,
                  allPlugins,
                  t9: Component2,
                  eQ: value4,
                  enabled4,
                  speechSettings,
                  setEnabled4,
                  isOrgAdmin,
                  setSpeechSettings,
                })}
                {callback10()}
                {renderAgentMemory({
                  showMemorySection,
                  se: callback12,
                  D: _,
                  enabled6,
                  t3: callback11,
                  setEnabled6,
                  showMemoryDisabledWarning,
                  tW: value8,
                  es: state7,
                  showOrgUserVisibilityLabel,
                  eb: state11,
                  enabled2,
                  shouldSyncTrainingFiles,
                  t1: amount,
                  ei: setState7,
                  tG: callback3,
                  knowledgeBaseTags,
                  showKnowledgeBaseSection,
                  tg: state13,
                  tf: setState13,
                  setTags2,
                  tags2,
                  showDynamicContextSection,
                  dynamicContextEndpoints,
                  setDynamicContextEndpoints,
                  isUpdating,
                  isOrgAdmin,
                  J: state5,
                  Z: setState5,
                  en: flag,
                  tZ: handleKeyDown,
                })}
                {callback10()}
                <Column1>
                  <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                    <Trans id="TFf1iY" />
                  </p>
                  {showTemporaryChatSection
                    ? callback12({
                        sectionCode: "temporary-chat",
                        title: _({
                          id: "Sng7u2",
                        }),
                        indicator: () => {
                          if (enabled7)
                            return callback11(
                              _({
                                id: "RxzN1M",
                              }),
                            );
                        },
                        children: (
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-temporary-chat-checkbox"
                            className="text-gray-200"
                            label={_({
                              id: "nvFwrl",
                            })}
                            description={_({
                              id: "7BpEuY",
                            })}
                            enabled={enabled7}
                            setEnabled={setEnabled7}
                          />
                        ),
                      })
                    : null}
                  {callback12({
                    sectionCode: "welcome-message",
                    title: _({
                      id: "_IAPcI",
                    }),
                    autoFocusedRef: ref,
                    indicator: () => {
                      if (value2?.length > 0)
                        return callback11(
                          _({
                            id: "0s2GxV",
                            values: {
                              welcomeMessageLength: value2.length,
                            },
                          }),
                        );
                    },
                    children: (
                      <Stack2>
                        <div className="flex items-center justify-between gap-3">
                          <GrayCaptionBlock>
                            <Trans id="jherDw" />
                          </GrayCaptionBlock>
                          {callback9("welcome-message")}
                        </div>
                        <ReactTextareaAutosizeReactTextareaAutosize
                          ref={ref}
                          data-element-id="ai-characters-welcome-message-input"
                          disabled={flag || isUpdating}
                          className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                          rows={3}
                          placeholder={_({
                            id: "C9r-t2",
                          })}
                          value={value2}
                          onChange={(event) => setValue2(event.target.value)}
                          onKeyDown={handleKeyDown}
                        />
                      </Stack2>
                    ),
                  })}
                  {callback12({
                    sectionCode: "conversation-starters",
                    title: _({
                      id: "sogJwa",
                    }),
                    indicator: () => {
                      if (state6?.length > 0) return callback11(state6.length);
                    },
                    dataElementId: "ai-characters-conversation-starters",
                    children: (
                      <ReactJsxRuntime.Fragment>
                        <GrayCaptionBlock>
                          <Trans id="yAyOUJ" />
                        </GrayCaptionBlock>
                        <Stack4>
                          {state6.map((item, index) => (
                            <RowBetween2 key={item.id}>
                              <AgentsEditorConversationStarterInput
                                data-element-key={item.id}
                                type="text"
                                placeholder={_({
                                  id: "Xuxz6A",
                                })}
                                value={item.text}
                                onChange={(event) => {
                                  setState6((previousState6) => {
                                    let items = [...previousState6];
                                    items[index].text = event.target.value;
                                    return items;
                                  });
                                }}
                                disabled={flag || isUpdating}
                              />
                              <ConfirmationButton
                                data-element-id="agents-editor-conversation-starter-delete-button"
                                data-element-key={item.id}
                                onConfirmed={() => {
                                  setState6((previousState6) => {
                                    let items = [...previousState6];
                                    items.splice(index, 1);
                                    return items;
                                  });
                                }}
                                className="text-red-500 font-semibold hover:underline"
                              >
                                <Trans id="t_YqKh" />
                              </ConfirmationButton>
                            </RowBetween2>
                          ))}
                          <AgentsEditorConversationStarterAddButton
                            onClick={() => {
                              setState6((previousState6) => [
                                ...previousState6,
                                {
                                  id: uuidv4(),
                                  text: "",
                                },
                              ]);
                            }}
                          >
                            <PlusIcon className="w-4 h-4" />
                            <span>
                              <Trans id="-7MTQz" />
                            </span>
                          </AgentsEditorConversationStarterAddButton>
                        </Stack4>
                      </ReactJsxRuntime.Fragment>
                    ),
                  })}
                </Column1>
                {showUserTags ||
                showUsageLimits ||
                (character?.id && instanceBaseURL) ||
                historyVersions?.length > 0 ? (
                  <ReactJsxRuntime.Fragment>
                    {callback10()}
                    <Column1>
                      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                        <Trans id="7FaY4u" />
                      </p>
                      {showUserTags
                        ? callback12({
                            sectionCode: "visibility",
                            title: _({
                              id: "2q_Q7x",
                            }),
                            dataElementId: "ai-characters-visibility",
                            indicator: () =>
                              callback11(
                                state8
                                  ? state10
                                    ? _({
                                        id: "6q8gY6",
                                      })
                                    : _({
                                        id: "ci8hdq",
                                      })
                                  : _({
                                      id: "UBpkWM",
                                    }),
                              ),
                            children: (
                              <ReactJsxRuntime.Fragment>
                                <AgentsEditorVisibilitySelect
                                  value={
                                    state8
                                      ? state10
                                        ? "exceptTags"
                                        : "onlyTags"
                                      : "all"
                                  }
                                  onChange={(event) => {
                                    let value = event.target.value;
                                    "exceptTags" === value
                                      ? setState10(true)
                                      : setState10(false);
                                    if ("all" == value) {
                                      setState8(false);
                                      setState9([]);
                                    } else setState8(true);
                                  }}
                                >
                                  <option value="all">
                                    <Trans id="tIbOVw" />
                                  </option>
                                  <option value="onlyTags">
                                    <Trans id="29GlL_" />
                                  </option>
                                  <option value="exceptTags">
                                    <Trans id="wZORIX" />
                                  </option>
                                </AgentsEditorVisibilitySelect>
                                {state8 ? (
                                  <Stack3>
                                    <div className="font-semibold">
                                      <Trans id="FLoqsu" />
                                    </div>
                                    <div className="relative z-10">
                                      <PromptTagsInput
                                        data-element-id="agents-editor-user-groups-input"
                                        tags={handleTagsOrgUserGroups({
                                          tags: state9,
                                          orgUserGroups,
                                        })}
                                        setTags={setState9}
                                        allowNew={false}
                                        suggestions={orgUserGroups?.map(
                                          (value) => ({
                                            id: value.id,
                                            name: value.title,
                                          }),
                                        )}
                                        placeholder={_({
                                          id: "H7uKqh",
                                        })}
                                      />
                                    </div>
                                    {orgUserGroups?.length ? null : (
                                      <p className="text-red-500 text-sm mt-1">
                                        <Trans id="lhVh7O" />
                                      </p>
                                    )}
                                  </Stack3>
                                ) : null}
                              </ReactJsxRuntime.Fragment>
                            ),
                          })
                        : null}
                      {showUsageLimits
                        ? callback12({
                            sectionCode: "usage-limits",
                            title: _({
                              id: "uFPO5Q",
                            }),
                            dataElementId: "ai-characters-usage-limits",
                            indicator: () => (
                              <ReactJsxRuntime.Fragment>
                                {flag4 ? (
                                  <span className="group-open:hidden ms-1 sm:ms-2 inline-flex items-center text-gray-500 dark:text-gray-400">
                                    <LoadingSpinner className="h-4 w-4" />
                                  </span>
                                ) : null}
                                {limits?.length > 0
                                  ? callback11(limits.length)
                                  : null}
                              </ReactJsxRuntime.Fragment>
                            ),
                            children: (
                              <AdminLimitsAssignedLimitItemView
                                limits={limits}
                                setLimits={setLimits}
                                orgUserGroups={orgUserGroups}
                                entity={LIMIT_BY.CHARACTER}
                                entityID={character?.id}
                                isNewEntity={!character}
                                disabled={flag || isUpdating}
                                onLimitsFetching={() => {
                                  setFlag4(true);
                                }}
                                onLimitsFetched={(event) => {
                                  setFlag4(false);
                                  event &&
                                    character &&
                                    (character.appliedLimits = event);
                                }}
                              />
                            ),
                          })
                        : null}
                      {character?.id && instanceBaseURL
                        ? callback12({
                            sectionCode: "chat-with-agent",
                            title: _({
                              id: "c4de2N",
                            }),
                            dataElementId:
                              "ai-characters-open-chat-with-this-ai-agent",
                            children: (
                              <AgentsWidgetDirectUrlLinkView
                                isOrgAdmin={isOrgAdmin}
                                character={character}
                                instanceBaseURL={instanceBaseURL}
                              />
                            ),
                          })
                        : null}
                    </Column1>
                  </ReactJsxRuntime.Fragment>
                ) : null}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
