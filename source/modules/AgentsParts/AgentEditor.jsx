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
  tL,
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
  let { i18n, _: D } = useLingui(),
    { getSimpleCompletion } = useGenerator(),
    B = !!character,
    [F, U] = React.useState(character?.title || emptyAgentDefaults.title),
    [H, V] = React.useState(character?.avatarURL || pickRandomAvatarUrl()),
    [Q, W] = React.useState(
      character?.description || emptyAgentDefaults.description,
    ),
    [Y, K] = React.useState(
      character?.instruction || emptyAgentDefaults.instruction,
    ),
    [enabled, setEnabled] = React.useState(
      character?.overrideSystemInstruction ||
        emptyAgentDefaults.overrideSystemInstruction,
    ),
    [J, Z] = React.useState(
      character?.trainingExamples || emptyAgentDefaults.trainingExamples,
    ),
    [$, X] = React.useState(
      character?.conversationStarters ||
        emptyAgentDefaults.conversationStarters,
    ),
    [dynamicContextEndpoints, setDynamicContextEndpoints] = React.useState(
      character?.dynamicContextEndpoints ||
        emptyAgentDefaults.dynamicContextEndpoints,
    ),
    [es, ei] = React.useState(
      character?.trainingFiles || emptyAgentDefaults.trainingFiles,
    ),
    [ea, el] = React.useState(
      character?.welcomeMessage || emptyAgentDefaults.welcomeMessage,
    ),
    [en, er] = React.useState(false),
    [ed, eo] = React.useState(showUserTags && !!character?.userTags?.length),
    [ec, eu] = React.useState(false),
    [em, ex] = React.useState(
      character?.userTags?.map((e) => ({
        id: e,
      })) || emptyAgentDefaults.userTags,
    ),
    [tags, setTags] = React.useState(
      character?.categories?.map?.((e) => ({
        id: e,
        name: e,
      })) || emptyAgentDefaults.categories,
    ),
    [eg, ef] = React.useState(
      character?.isExcludedForUserTags ||
        emptyAgentDefaults.isExcludedForUserTags,
    ),
    [eb, ev] = React.useState(character?.defaultModel || null),
    [enabled2, setEnabled2] = React.useState(
      character?.isEnforceDefaultModel ||
        emptyAgentDefaults.isEnforceDefaultModel,
    ),
    [eN, ew] = React.useState(
      character?.assignedPlugins || emptyAgentDefaults.assignedPlugins,
    ),
    [enabled3, setEnabled3] = React.useState(
      character?.isEnforceAssignedPlugins ||
        emptyAgentDefaults.isEnforceAssignedPlugins,
    ),
    eC = React.useMemo(() => {
      let e = new Set((allPlugins || []).map((e) => e.uuid).filter(Boolean)),
        t = new Set((allPlugins || []).map((e) => e.id).filter(Boolean));
      return Object.values(eN || {}).filter(
        (s) => !!s && (s.uuid ? !e.has(s.uuid) : !t.has(s.id)),
      );
    }, [eN, allPlugins]),
    eQ = React.useMemo(() => {
      let e = allPlugins || [];
      return {
        modelTools: e.filter(
          (e) => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType,
        ),
        mcp: e.filter(
          (e) =>
            "PLUGIN_TYPE_MCP" === e.pluginType ||
            "PLUGIN_TYPE_MCP_HTTP" === e.pluginType,
        ),
        skills: e.filter((e) => isSkillPlugin(e)),
        plugins: e
          .filter(
            (e) =>
              "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType &&
              "PLUGIN_TYPE_MCP" !== e.pluginType &&
              "PLUGIN_TYPE_MCP_HTTP" !== e.pluginType &&
              !isSkillPlugin(e),
          )
          .sort(
            (e, t) => Number(!!t.internalPlugin) - Number(!!e.internalPlugin),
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
      (e, t) => ({
        ...e,
        ...t,
      }),
      {
        ...defaultModelParameters,
        ...character?.modelParameters,
      },
    ),
    [tg, tf] = React.useState(
      character
        ? character.trainingDataAcessibility
        : emptyAgentDefaults.trainingDataAcessibility,
    ),
    [tags2, setTags2] = React.useState(
      character?.trainingDataTags?.map((e) => ({
        id: e,
        name: e,
      })) || emptyAgentDefaults.trainingDataTags,
    ),
    [tj, ty] = React.useState(character?.pinned ?? emptyAgentDefaults.pinned),
    [enabled6, setEnabled6] = React.useState(!!character?.memoryEnabled),
    [enabled7, setEnabled7] = React.useState(
      character?.temporaryChatByDefault ??
        emptyAgentDefaults.temporaryChatByDefault,
    ),
    [tS, tC] = React.useState(false),
    [limits, setLimits] = React.useState(
      character?.appliedLimits || emptyAgentDefaults.appliedLimits,
    ),
    [tP, tD] = React.useState(false),
    [modelToAutoFillCharacter, setModelToAutoFillCharacter] =
      useModelToAutoFillCharacter("gpt-5-mini"),
    tF = React.useMemo(
      () =>
        availableModels.find((e) => e.id === modelToAutoFillCharacter)
          ? modelToAutoFillCharacter
          : availableModels[0]?.id,
      [availableModels, modelToAutoFillCharacter],
    ),
    inputRef = React.useRef(null),
    textareaRef = React.useRef(null),
    tV = React.useRef(null),
    tQ = useChatRuntimeContext().userCanUse("fillContentWithAI"),
    tW = showModelSection || character?.trainingFiles?.length > 0;
  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  let tY = () => ({
      title: F,
      pinned: tj,
      temporaryChatByDefault: enabled7,
      avatarURL: H,
      description: Q,
      instruction: Y,
      overrideSystemInstruction: enabled,
      trainingExamples: J.filter(
        (e) => !!(e.assistantText?.trim() && e.userText?.trim()),
      ),
      conversationStarters: $.filter((e) => e.text),
      welcomeMessage: ea,
      userTags: em.map((e) => e.id),
      categories: tags.map((e) => e.name),
      isExcludedForUserTags: eg,
      defaultModel: eb,
      isEnforceDefaultModel: enabled2,
      trainingDataAcessibility: tg,
      trainingDataTags: tags2.map((e) => e.name),
      isEnforceAssignedPlugins: enabled3,
      assignedPlugins: eN,
      isEnforceSpeechSettings: enabled4,
      speechSettings: enabled4 ? speechSettings : void 0,
      isEnforceModelParameters: enabled5,
      modelParameters: enabled5 ? modelParameters : void 0,
      dynamicContextEndpoints,
      trainingFiles: es,
      appliedLimits: limits,
      memoryEnabled: enabled6,
    }),
    tK = async () => {
      let e = tY(),
        t = [];
      e.trainingFiles = await Promise.all(
        (e.trainingFiles || []).map(async (e) => {
          let s,
            i = e.metadata?.memoryBlobURL;
          if (!i) return e;
          let a = e.metadata?.localBlobID || e.id || uuidv4(),
            l =
              e.metadata?.name ||
              D({
                id: "-K1Lj4",
              });
          if (!i.startsWith("blob:"))
            throw {
              userMessage: D({
                id: "Tibn1I",
                values: {
                  fileName: l,
                },
              }),
            };
          try {
            let e = await fetch(i);
            s = await e.blob();
          } catch (error) {
            console.error("Failed to load memory blob:", error);
          }
          if (!s || (e.metadata?.size > 0 && 0 === s.size))
            throw {
              userMessage: D({
                id: "Tibn1I",
                values: {
                  fileName: l,
                },
              }),
            };
          await saveBlob({
            id: a,
            blob: s,
          });
          t.push(i);
          return {
            ...e,
            metadata: {
              ...e.metadata,
              localBlobID: a,
              memoryBlobURL: void 0,
            },
          };
        }),
      );
      return {
        payload: e,
        memoryBlobURLs: t,
      };
    },
    tG = (e) => {
      e.forEach((e) => {
        let t = "string" == typeof e ? e : e.metadata?.memoryBlobURL;
        t?.startsWith("blob:") && URL.revokeObjectURL(t);
      });
    },
    tq = async () => {
      if (!F || !Y)
        return void toast.error(
          D({
            id: "Q9vh8b",
          }),
        );
      if (limits.some(isRuleMissingUserTags))
        return void toast.error(
          D({
            id: "nNcJGb",
          }),
        );
      if (H && !H.startsWith("http://") && !H.startsWith("https://"))
        return void toast.error(
          D({
            id: "NI0r0N",
          }),
        );
      if (
        (dynamicContextEndpoints || []).some(
          (e) => !e.name || (e?.source !== "static" && !e.url),
        )
      )
        return void toast.error(
          D({
            id: "NdMF3Q",
          }),
        );
      try {
        let { payload, memoryBlobURLs } = await tK();
        await onAdd(payload, {
          throwOnError: true,
        });
        tG(memoryBlobURLs);
        U("");
        V("");
        W("");
        K("");
        Z([]);
        el("");
        ef(false);
        onCancel();
      } catch (error) {
        console.error("Error adding character:", error);
        let e = error.userMessage || i18n._(tL);
        toast.error(e);
      }
    },
    tJ = async () => {
      if (!F || !Y)
        return void toast.error(
          D({
            id: "Q9vh8b",
          }),
        );
      if (limits.some(isRuleMissingUserTags))
        return void toast.error(
          D({
            id: "nNcJGb",
          }),
        );
      if (
        H &&
        !H.startsWith("http://") &&
        !H.startsWith("https://") &&
        !H.startsWith("/assets/ai-characters")
      )
        return void toast.error(
          D({
            id: "NI0r0N",
          }),
        );
      if (
        (dynamicContextEndpoints || []).some(
          (e) => !e.name || (e?.source !== "static" && !e.url),
        )
      )
        return void toast.error(
          D({
            id: "NdMF3Q",
          }),
        );
      try {
        let { payload, memoryBlobURLs } = await tK();
        await onUpdate(
          {
            ...character,
            ...payload,
          },
          {
            throwOnError: true,
          },
        );
        tG(memoryBlobURLs);
        onCancel();
      } catch (error) {
        console.error("Error updating character:", error);
        let e = error.userMessage || i18n._(tL);
        toast.error(e);
      }
    },
    tZ = (e) => {
      if ("Escape" === e.key) {
        e.preventDefault();
        t2();
        return;
      }
      if (!en && !isUpdating && !ec && !tP && "Enter" === e.key && e.metaKey) {
        e.preventDefault();
        B ? tJ() : tq();
        return;
      }
    },
    t$ = async (e) => {
      if (!tQ)
        return void toast.error(
          D({
            id: "GhBsU-",
          }),
        );
      er(true);
      try {
        let t = tF || tX[0]?.id,
          s = [
            {
              role: "user",
              content: `Only respond in JSON object as plain text without code block syntax around it. Please provide a JSON object for the character "${F}".
${Q ? `Here is the description about that character: "${Q}"` : ""}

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
          i = await getSimpleCompletion({
            modelID: t,
            messages: s,
          }),
          a = tryParseJson(getMessageText(i.content));
        if (!a) {
          console.error("Error on auto-filling content", i.content);
          throw Error("Error on auto-filling content");
        }
        "description" === e && W(Q || a.description || "");
        "system-instruction" === e && K(Y || a.instruction || "");
        "welcome-message" === e && el(ea || a.welcomeMessage || "");
      } catch (error) {
        console.error(error);
        toast.error(i18n._(tL));
      } finally {
        er(false);
      }
    },
    tX = availableModels,
    t0 = enabled2 ? tX.find((e) => e.id === eb) : null,
    t1 = (t0?.contextLength || 0) / 2,
    t5 = () => {
      let e = tY(),
        t = character || emptyAgentDefaults;
      return Object.keys(e).some(
        (s) =>
          JSON.stringify(e[s]) !== JSON.stringify(t[s]) &&
          !(
            !t[s] &&
            [false, "", [], {}].some(
              (t) => JSON.stringify(t) === JSON.stringify(e[s]),
            )
          ) &&
          ("object" != typeof t[s] ||
            "object" != typeof e[s] ||
            !(0, ChatUtilitiesApi.aj)(t[s], e[s])),
      );
    },
    t2 = () => {
      if (
        !t5() ||
        confirm(
          D({
            id: "yxWgYu",
          }),
        )
      ) {
        tG(es);
        onCancel();
      }
    };
  React.useEffect(() => {
    let e = (e) => {
      if (t5()) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", e);
    return () => {
      window.removeEventListener("beforeunload", e);
    };
  }, [t5]);
  let t4 = [
      ...userCategories.filter((e) => !DEFAULT_PROMPT_CATEGORIES.includes(e)),
      ...DEFAULT_PROMPT_CATEGORIES,
    ].map((e) => ({
      id: e,
      name: e,
    })),
    t6 = (e) => (
      <fieldset
        data-element-id="agents-editor-auto-fill-panel"
        data-element-key={e}
        className="inline-flex items-center rounded-lg disabled:opacity-50"
        disabled={!F.trim() || en}
      >
        <button
          data-element-id="agents-editor-auto-fill-button"
          onClick={() => t$(e)}
          className={joinClassNames(
            "whitespace-nowrap h-fit relative flex gap-1 items-center rounded-s-md bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700 focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900",
            allowSelectModelAutoFill ? "rounded-e-none" : "rounded-e-md",
          )}
        >
          {en ? (
            <SpinnerIcon className="h-4 w-4 animate-spin" />
          ) : (
            <MagicWandIcon className="h-4 w-4" />
          )}
          <span>
            <Trans id="xBo-m8" />
            {tQ ? null : <span className="ms-1">🔒</span>}
          </span>
        </button>
        {allowSelectModelAutoFill ? (
          <HeadlessuiReact2 value={tF} onChange={setModelToAutoFillCharacter}>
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
                {tX.map((e) => (
                  <HeadlessuiReact5
                    data-element-id="agents-editor-auto-fill-model-item"
                    data-element-key={e.id}
                    value={e.id}
                    className="text-sm group relative cursor-default select-none py-1.5 ps-6 pe-4 text-gray-900 dark:text-white dark:data-[focus]:bg-gray-700 data-[focus]:bg-gray-100 rounded-md transition-all"
                    key={e.id}
                  >
                    <span className="block truncate font-normal group-data-[selected]:font-semibold">
                      {e.title}
                    </span>
                    {e.id === tF ? (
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
      </fieldset>
    ),
    t7 = () => (
      <span className="bg-gray-100 dark:bg-zinc-700 w-full h-px mb-2.5" />
    ),
    t3 = (e) => (
      <span className="ms-1 sm:ms-2 inline-flex items-center rounded-md bg-gray-500/10 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
        {e}
      </span>
    ),
    t8 = (e) => {
      let t = eN[e.id],
        s = !!t && (!t.uuid || t.uuid === e.uuid);
      return (
        <LabeledToggleSwitch
          data-element-id="agents-editor-plugin-checkbox"
          data-element-key={e.uuid || e.id}
          label={
            <span>
              <PluginIcon plugin={e} /> {e.title}
            </span>
          }
          enabled={s}
          setEnabled={(t) => {
            ew((s) => {
              if (!t) {
                let t = {
                  ...s,
                };
                delete t[e.id];
                return t;
              }
              return {
                ...s,
                [e.id]: {
                  uuid: e.uuid,
                  id: e.id,
                  title: e.title,
                  emoji: e.emoji,
                  iconURL: e.iconURL,
                },
              };
            });
          }}
          locked={true === e.disabled}
          key={e.uuid || e.id}
        />
      );
    },
    t9 = ({ title, plugins }) =>
      plugins?.length ? (
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {title}
            <span className="ms-1 font-medium normal-case tracking-normal text-gray-400 dark:text-gray-500">
              ({plugins.length})
            </span>
          </div>
          <div className="space-y-2">{plugins.map(t8)}</div>
        </div>
      ) : null,
    se = ({
      sectionCode,
      autoFocusedRef,
      title,
      isRequiredSection = false,
      children,
      isOpenByDefault = false,
      indicator = () => null,
    }) => (
      <details
        data-element-id="agents-editor-section-item"
        data-element-key={sectionCode}
        open={isOpenByDefault}
        className="group no-marker space-y-2"
      >
        <summary
          data-element-id="agents-editor-section-button"
          onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
          className={
            "cursor-default w-full hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-2 py-2 flex items-center gap-1 text-base font-bold [&[data-state=open]>svg]:rotate-90 transition-all"
          }
        >
          <AgentsView2 className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
          {title}
          {isRequiredSection ? (
            <span className="text-red-500 text-sm">*</span>
          ) : null}
          {indicator ? indicator() : null}
        </summary>
        <div className="ps-7 pe-2">
          <div className="pb-5 flex flex-col gap-5">{children}</div>
        </div>
      </details>
    );
  return (
    <div className="h-full">
      {showPreview ? (
        <div className="flex justify-center mb-4">
          <button
            data-element-id="agents-editor-preview-button"
            className="w-full border border-gray-200 rounded-xl overflow-hidden shadow-sm p-4 text-start flex items-start justify-start flex-col dark:border-gray-600"
          >
            <div className="text-lg font-semibold mb-2 flex items-center justify-center space-x-2 leading-6">
              <UserIcon className="w-4 h-4" />
              <span>
                {F ||
                  D({
                    id: "abiI8L",
                  })}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              {Q ||
                D({
                  id: "BS31Ou",
                })}
            </div>
          </button>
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
          H,
          F,
          D,
          ty,
          tj,
          B,
          showUpdateHistory,
          historyVersions,
          onSelectHistoryVersion,
          tJ,
          en,
          isUpdating,
          ec,
          tP,
          tq,
          t2,
        })}
        <div className="@container">
          <div className="grid @[700px]:grid-cols-2 @[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0">
            {renderAgentIdentity({
              se,
              inputRef,
              D,
              tZ,
              F,
              U,
              en,
              isUpdating,
              t6,
              Q,
              W,
              tags,
              setTags,
              t4,
              H,
              ec,
              tS,
              tC,
              V,
              eu,
              uploadAvatarAsPublic,
              textareaRef,
              Y,
              t3,
              showOrgUserVisibilityLabel,
              K,
              isOrgAdmin,
              enabled,
              setEnabled,
            })}
            <section className="h-full py-3">
              <div className="m-3 flex flex-col gap-3">
                {showModelSection ? (
                  <ReactJsxRuntime.Fragment>
                    <div className="flex flex-col gap-1">
                      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                        <Trans id="MjtRXA" />
                      </p>
                      {se({
                        sectionCode: "model-parameters",
                        title: allowSettingModelParameters
                          ? D({
                              id: "2_J7Pw",
                            })
                          : D({
                              id: "scu3wk",
                            }),
                        indicator: () => {
                          if (enabled2)
                            return t3(tX?.find((e) => e?.id === eb)?.title);
                        },
                        children: (
                          <ReactJsxRuntime.Fragment>
                            <div className="flex flex-col gap-2">
                              <div>
                                <LabeledToggleSwitch
                                  data-element-id="agents-editor-assign-model-checkbox"
                                  className="text-gray-200"
                                  label={D({
                                    id: "0CRwo2",
                                  })}
                                  description={D({
                                    id: "4aBfTf",
                                  })}
                                  enabled={enabled2}
                                  setEnabled={(e) => {
                                    setEnabled2(e);
                                    if (e) ev(tX[0].id);
                                    else {
                                      ev(null);
                                      setEnabled5(false);
                                    }
                                  }}
                                />
                              </div>
                              {enabled2 ? (
                                <select
                                  data-element-id="agents-editor-model-select"
                                  className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
                                  value={eb || ""}
                                  onChange={(e) => {
                                    let t = e.target.value || null;
                                    ev(t);
                                    t || setEnabled2(false);
                                  }}
                                >
                                  {[
                                    ...(null !== eb &&
                                    !tX.map((e) => e.id).includes(eb)
                                      ? [
                                          {
                                            id: eb,
                                            title:
                                              "⚠️ " +
                                              D({
                                                id: "UUd8gD",
                                              }),
                                          },
                                        ]
                                      : []),
                                    {
                                      id: "",
                                      title: D({
                                        id: "EdQY6l",
                                      }),
                                    },
                                    ...tX,
                                  ].map((e) => (
                                    <option value={e.id} key={e.id}>
                                      {e.title}
                                    </option>
                                  ))}
                                </select>
                              ) : null}
                            </div>
                            {enabled2 && allowSettingModelParameters ? (
                              <div className="flex flex-col gap-2">
                                <div>
                                  <LabeledToggleSwitch
                                    data-element-id="agents-editor-assign-model-params-checkbox"
                                    className="text-gray-200"
                                    label={D({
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
                              </div>
                            ) : null}
                          </ReactJsxRuntime.Fragment>
                        ),
                      })}
                    </div>
                    {t7()}
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {renderAgentsEditorAssignPluginsCheckbox({
                  se,
                  D,
                  enabled3,
                  t3,
                  eN,
                  setEnabled3,
                  ew,
                  eC,
                  allPlugins,
                  t9,
                  eQ,
                  enabled4,
                  speechSettings,
                  setEnabled4,
                  isOrgAdmin,
                  setSpeechSettings,
                })}
                {t7()}
                {renderAgentMemory({
                  showMemorySection,
                  se,
                  D,
                  enabled6,
                  t3,
                  setEnabled6,
                  showMemoryDisabledWarning,
                  tW,
                  es,
                  showOrgUserVisibilityLabel,
                  eb,
                  enabled2,
                  shouldSyncTrainingFiles,
                  t1,
                  ei,
                  tG,
                  knowledgeBaseTags,
                  showKnowledgeBaseSection,
                  tg,
                  tf,
                  setTags2,
                  tags2,
                  showDynamicContextSection,
                  dynamicContextEndpoints,
                  setDynamicContextEndpoints,
                  isUpdating,
                  isOrgAdmin,
                  J,
                  Z,
                  en,
                  tZ,
                })}
                {t7()}
                <div className="flex flex-col gap-1">
                  <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                    <Trans id="TFf1iY" />
                  </p>
                  {showTemporaryChatSection
                    ? se({
                        sectionCode: "temporary-chat",
                        title: D({
                          id: "Sng7u2",
                        }),
                        indicator: () => {
                          if (enabled7)
                            return t3(
                              D({
                                id: "RxzN1M",
                              }),
                            );
                        },
                        children: (
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-temporary-chat-checkbox"
                            className="text-gray-200"
                            label={D({
                              id: "nvFwrl",
                            })}
                            description={D({
                              id: "7BpEuY",
                            })}
                            enabled={enabled7}
                            setEnabled={setEnabled7}
                          />
                        ),
                      })
                    : null}
                  {se({
                    sectionCode: "welcome-message",
                    title: D({
                      id: "_IAPcI",
                    }),
                    autoFocusedRef: tV,
                    indicator: () => {
                      if (ea?.length > 0)
                        return t3(
                          D({
                            id: "0s2GxV",
                            values: {
                              welcomeMessageLength: ea.length,
                            },
                          }),
                        );
                    },
                    children: (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-xs text-gray-500">
                            <Trans id="jherDw" />
                          </div>
                          {t6("welcome-message")}
                        </div>
                        <ReactTextareaAutosizeReactTextareaAutosize
                          ref={tV}
                          data-element-id="ai-characters-welcome-message-input"
                          disabled={en || isUpdating}
                          className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                          rows={3}
                          placeholder={D({
                            id: "C9r-t2",
                          })}
                          value={ea}
                          onChange={(e) => el(e.target.value)}
                          onKeyDown={tZ}
                        />
                      </div>
                    ),
                  })}
                  {se({
                    sectionCode: "conversation-starters",
                    title: D({
                      id: "sogJwa",
                    }),
                    indicator: () => {
                      if ($?.length > 0) return t3($.length);
                    },
                    dataElementId: "ai-characters-conversation-starters",
                    children: (
                      <ReactJsxRuntime.Fragment>
                        <div className="text-xs text-gray-500">
                          <Trans id="yAyOUJ" />
                        </div>
                        <div className="space-y-4">
                          {$.map((e, t) => (
                            <div
                              className="flex items-center justify-between gap-2"
                              key={e.id}
                            >
                              <input
                                data-element-id="agents-editor-conversation-starter-input"
                                data-element-key={e.id}
                                type="text"
                                placeholder={D({
                                  id: "Xuxz6A",
                                })}
                                className="w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                                value={e.text}
                                onChange={(e) => {
                                  X((s) => {
                                    let i = [...s];
                                    i[t].text = e.target.value;
                                    return i;
                                  });
                                }}
                                disabled={en || isUpdating}
                              />
                              <ConfirmationButton
                                data-element-id="agents-editor-conversation-starter-delete-button"
                                data-element-key={e.id}
                                onConfirmed={() => {
                                  X((e) => {
                                    let s = [...e];
                                    s.splice(t, 1);
                                    return s;
                                  });
                                }}
                                className="text-red-500 font-semibold hover:underline"
                              >
                                <Trans id="t_YqKh" />
                              </ConfirmationButton>
                            </div>
                          ))}
                          <button
                            data-element-id="agents-editor-conversation-starter-add-button"
                            onClick={() => {
                              X((e) => [
                                ...e,
                                {
                                  id: uuidv4(),
                                  text: "",
                                },
                              ]);
                            }}
                            className="text-blue-500 font-semibold flex items-center justify-center gap-1 hover:underline"
                          >
                            <PlusIcon className="w-4 h-4" />
                            <span>
                              <Trans id="-7MTQz" />
                            </span>
                          </button>
                        </div>
                      </ReactJsxRuntime.Fragment>
                    ),
                  })}
                </div>
                {showUserTags ||
                showUsageLimits ||
                (character?.id && instanceBaseURL) ||
                historyVersions?.length > 0 ? (
                  <ReactJsxRuntime.Fragment>
                    {t7()}
                    <div className="flex flex-col gap-1">
                      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
                        <Trans id="7FaY4u" />
                      </p>
                      {showUserTags
                        ? se({
                            sectionCode: "visibility",
                            title: D({
                              id: "2q_Q7x",
                            }),
                            dataElementId: "ai-characters-visibility",
                            indicator: () =>
                              t3(
                                ed
                                  ? eg
                                    ? D({
                                        id: "6q8gY6",
                                      })
                                    : D({
                                        id: "ci8hdq",
                                      })
                                  : D({
                                      id: "UBpkWM",
                                    }),
                              ),
                            children: (
                              <ReactJsxRuntime.Fragment>
                                <select
                                  data-element-id="agents-editor-visibility-select"
                                  className="w-full border border-gray-300 rounded-md shadow-sm py-2 ps-3 pe-10 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                                  value={
                                    ed
                                      ? eg
                                        ? "exceptTags"
                                        : "onlyTags"
                                      : "all"
                                  }
                                  onChange={(e) => {
                                    let value = e.target.value;
                                    "exceptTags" === value
                                      ? ef(true)
                                      : ef(false);
                                    if ("all" == value) {
                                      eo(false);
                                      ex([]);
                                    } else eo(true);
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
                                </select>
                                {ed ? (
                                  <div className="space-y-3">
                                    <div className="font-semibold">
                                      <Trans id="FLoqsu" />
                                    </div>
                                    <div className="relative z-10">
                                      <PromptTagsInput
                                        data-element-id="agents-editor-user-groups-input"
                                        tags={handleTagsOrgUserGroups({
                                          tags: em,
                                          orgUserGroups,
                                        })}
                                        setTags={ex}
                                        allowNew={false}
                                        suggestions={orgUserGroups?.map(
                                          (e) => ({
                                            id: e.id,
                                            name: e.title,
                                          }),
                                        )}
                                        placeholder={D({
                                          id: "H7uKqh",
                                        })}
                                      />
                                    </div>
                                    {orgUserGroups?.length ? null : (
                                      <p className="text-red-500 text-sm mt-1">
                                        <Trans id="lhVh7O" />
                                      </p>
                                    )}
                                  </div>
                                ) : null}
                              </ReactJsxRuntime.Fragment>
                            ),
                          })
                        : null}
                      {showUsageLimits
                        ? se({
                            sectionCode: "usage-limits",
                            title: D({
                              id: "uFPO5Q",
                            }),
                            dataElementId: "ai-characters-usage-limits",
                            indicator: () => (
                              <ReactJsxRuntime.Fragment>
                                {tP ? (
                                  <span className="group-open:hidden ms-1 sm:ms-2 inline-flex items-center text-gray-500 dark:text-gray-400">
                                    <LoadingSpinner className="h-4 w-4" />
                                  </span>
                                ) : null}
                                {limits?.length > 0 ? t3(limits.length) : null}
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
                                disabled={en || isUpdating}
                                onLimitsFetching={() => {
                                  tD(true);
                                }}
                                onLimitsFetched={(e) => {
                                  tD(false);
                                  e &&
                                    character &&
                                    (character.appliedLimits = e);
                                }}
                              />
                            ),
                          })
                        : null}
                      {character?.id && instanceBaseURL
                        ? se({
                            sectionCode: "chat-with-agent",
                            title: D({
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
                    </div>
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
