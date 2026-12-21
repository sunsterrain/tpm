import { TrashIcon } from "./icons/TrashIcon.jsx";
import { ConfirmationButton } from "./ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "./icons/EditPencilIcon.jsx";
import { CopyIcon } from "./icons/CopyIcon.jsx";
import { StarFilledIcon } from "./icons/StarFilledIcon.jsx";
import { TagIcon } from "./icons/TagIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { renderAddPromptButton } from "./SettingsViews/AddPromptButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"]
};
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "./ui/ConfirmationButton.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "./ui/ThemedButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { PromptTagsInputApi as PromptTagsInputApiImport } from "./agents/PromptTagsInput.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import * as ReactTextareaAutosizePackage from "react-textarea-autosize";
const ReactTextareaAutosizeImport = {
  f: ReactTextareaAutosizePackage["default"]
};
import { ChevronRightIconApi as ChevronRightIconApiImport } from "./icons/ChevronRightIcon.jsx";
import { SettingsGearIconApi as SettingsGearIconApiImport } from "./icons/SettingsGearIcon.jsx";
import { MinusIconApi as MinusIconApiImport } from "./icons/MinusIcon.jsx";
import { ChatStorageSection13 as ChatStorageSection13Import } from "./ChatStorage.jsx";
import { StarOutlineIconApi as StarOutlineIconApiImport } from "./icons/StarOutlineIcon.jsx";
import { StarFilledIconApi as StarFilledIconApiImport } from "./icons/StarFilledIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { SessionApi as SessionApiImport } from "./Session.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./account/HostedUserProvider.jsx";
import { OrganizationUsageMetricsHookApi as OrganizationUsageMetricsHookApiImport } from "./account/OrganizationUsageMetricsHook.jsx";
import { SyncResponseParserSection1 as SyncResponseParserSection1Import } from "./state/SyncResponseParser.jsx";
import { ListLayoutIconApi as ListLayoutIconApiImport } from "./icons/ListLayoutIcon.jsx";
import { ChatbotIconApi as ChatbotIconApiImport } from "./icons/ChatbotIcon.jsx";
import { ChevronDownIconApi as ChevronDownIconApiImport } from "./icons/ChevronDownIcon.jsx";
import { CopyIconApi as CopyIconApiImport } from "./icons/CopyIcon.jsx";
import { GridIconApi as GridIconApiImport } from "./icons/GridIcon.jsx";
import { ClockSearchAndUtilityIconsSection1 as ClockSearchAndUtilityIconsSection1Import } from "./icons/ClockSearchAndUtilityIcons.jsx";
import { EditPencilIconApi as EditPencilIconApiImport } from "./icons/EditPencilIcon.jsx";
import { TagIconApi as TagIconApiImport } from "./icons/TagIcon.jsx";
import { TrashIconApi as TrashIconApiImport } from "./icons/TrashIcon.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "./icons/WarningTriangleIcon.jsx";
import { BuiltInPromptCatalogApi as BuiltInPromptCatalogApiImport } from "./data/BuiltInPromptCatalog.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "./state/ApplicationConstants.jsx";
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "./state/UuidUtilities.jsx";
import { DialogApi as DialogApiImport } from "./Dialog.jsx";
import { LabeledCheckboxApi as LabeledCheckboxApiImport } from "./ui/LabeledCheckbox.jsx";
import { ChecklistIconApi as ChecklistIconApiImport } from "./icons/ChecklistIcon.jsx";
import { BuiltInAgentRegistryApi as BuiltInAgentRegistryApiImport } from "./agents/BuiltInAgentRegistry.jsx";
import { InteractionHooksApi as InteractionHooksApiImport } from "./ui/InteractionHooks.jsx";
let SettingsApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var HeadlessuiReact = HeadlessuiReactImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var ThemedButtonApi = ThemedButtonApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var PromptTagsInputApi = PromptTagsInputApiImport;
var React = ReactImport;
var ReactHotToast = ReactHotToastImport;
var ReactTextareaAutosize = ReactTextareaAutosizeImport;
var ChevronRightIconApi = ChevronRightIconApiImport;
var SettingsGearIconApi = SettingsGearIconApiImport;
var MinusIconApi = MinusIconApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
      {<g fill={"currentColor"}>
          {[<path d={"M2.75,15.25s3.599-.568,4.546-1.515c.947-.947,7.327-7.327,7.327-7.327,.837-.837,.837-2.194,0-3.03-.837-.837-2.194-.837-3.03,0,0,0-6.38,6.38-7.327,7.327s-1.515,4.546-1.515,4.546h0Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M5.493,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />, <path d={"M16.658,12.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />, <circle cx={"7.75"} cy={"1.75"} r={".75"} fill={"currentColor"} data-stroke={"none"} stroke={"none"} />]}
        </g>}
    </svg>;
}
var ChatStorageSection13 = ChatStorageSection13Import;
var StarOutlineIconApi = StarOutlineIconApiImport;
var StarFilledIconApi = StarFilledIconApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let v = [];
let x = [];
let k = "{local_date}";
let I = [{
  id: "queue",
  title: {
    id: "XBxqtW"
  },
  content: [<span key={"1"}>
          {<LinguiReact.O id={"PP85h2"} components={{
      0: <span className={"text-green-600"} />
    }} />}
        </span>, <ReactJsxRuntime.Fragment>
          {[<LinguiReact.O id={"frYjym"} />, <span className={"mt-2 border-s-2 ps-3 flex flex-col italic"}>
              {[<span>{<LinguiReact.O id={"6cmFaV"} />}</span>, "----", <span>{<LinguiReact.O id={"Bl_oSd"} />}</span>]}
            </span>]}
        </ReactJsxRuntime.Fragment>]
}, {
  id: "agents",
  title: {
    id: "BaiIe5"
  },
  content: [<ReactJsxRuntime.Fragment>
          {<LinguiReact.O id={"xZQmAy"} components={{
      0: <span className={"text-green-600"} />
    }} />}
        </ReactJsxRuntime.Fragment>, <ReactJsxRuntime.Fragment>
          {[<LinguiReact.O id={"frYjym"} />, <span className={"mt-2 border-s-2 ps-3 flex flex-col italic"}>
              {<LinguiReact.O id={"nsvL1-"} />}
            </span>]}
        </ReactJsxRuntime.Fragment>, <ReactJsxRuntime.Fragment>
          {[<LinguiReact.O id={"pj8DgC"} />, <span className={"mt-2 border-s-2 ps-3 flex flex-col italic"}>
              {[<span>{<LinguiReact.O id={"vDaD-J"} />}</span>, "----", <span>{<LinguiReact.O id={"Kl0972"} />}</span>]}
            </span>]}
        </ReactJsxRuntime.Fragment>]
}, {
  id: "variables",
  title: {
    id: "y-RYZ1"
  },
  content: [<ReactJsxRuntime.Fragment>
          {[<span>{<LinguiReact.O id={"KNAO8j"} />}</span>, <span className={"ps-3 block"}>
              {<LinguiReact.O id={"vA-O22"} values={{
        CUSTOM_VARIABLE_SAMPLE: "{{variable name}}"
      }} components={{
        0: <span className={"text-green-600"} />
      }} />}
            </span>, <span className={"ps-3 block"}>
              {[<LinguiReact.O id={"frYjym"} />, <span className={"mt-2 border-s-2 ps-3 flex flex-col italic"}>
                  {<LinguiReact.O id={"fy8YiF"} values={{
          CUSTOM_VARIABLE_EXAMPLE: "{{your content}}"
        }} components={{
          0: <span className={"text-green-600"} />
        }} />}
                </span>]}
            </span>]}
        </ReactJsxRuntime.Fragment>, <ReactJsxRuntime.Fragment>
          {[<span>{<LinguiReact.O id={"LUtQ1M"} />}</span>, <span className={"ps-3 block"}>
              {<LinguiReact.O id={"Zi1WCC"} values={{
        LOCAL_DATE_VARIABLE: k
      }} components={{
        0: <span className={"text-green-600"} />
      }} />}
            </span>, <span className={"ps-3 block"}>
              {[<LinguiReact.O id={"frYjym"} />, <span className={"mt-2 border-s-2 ps-3 flex flex-col italic"}>
                  {<LinguiReact.O id={"CWoc--"} values={{
          LOCAL_DATE_VARIABLE: k
        }} components={{
          0: <span className={"text-green-600"} />
        }} />}
                </span>]}
            </span>]}
        </ReactJsxRuntime.Fragment>]
}];
import { PromptEditor } from "./SettingsParts/PromptEditor.jsx";
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var SessionApi = SessionApiImport;
var HostedUserProviderApi = HostedUserProviderApiImport;
var OrganizationUsageMetricsHookApi = OrganizationUsageMetricsHookApiImport;
var SyncResponseParserSection1 = SyncResponseParserSection1Import;
var ListLayoutIconApi = ListLayoutIconApiImport;
var ChatbotIconApi = ChatbotIconApiImport;
var ChevronDownIconApi = ChevronDownIconApiImport;
var CopyIconApi = CopyIconApiImport;
var GridIconApi = GridIconApiImport;
var ClockSearchAndUtilityIconsSection1 = ClockSearchAndUtilityIconsSection1Import;
function WidthHeightView2({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
      {<g fill={"currentColor"}>
          {[<circle cx={"9"} cy={"9"} fill={"none"} r={"2.25"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <path d={"M15.25,11.473V6.527c0-.713-.38-1.372-.997-1.73l-4.25-2.465c-.621-.36-1.386-.36-2.007,0L3.747,4.797c-.617,.358-.997,1.017-.997,1.73v4.946c0,.713,.38,1.372,.997,1.73l4.25,2.465c.621,.36,1.386,.36,2.007,0l4.25-2.465c.617-.358,.997-1.017,.997-1.73Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
        </g>}
    </svg>;
}
var EditPencilIconApi = EditPencilIconApiImport;
function WidthHeightView3({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
      {<g fill={"currentColor"}>
          {[<rect height={"5.5"} width={"12.5"} fill={"none"} rx={"1"} ry={"1"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x={"2.75"} y={"2.75"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"2.75"} x2={"15.25"} y1={"11.75"} y2={"11.75"} />, <line fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} x1={"2.75"} x2={"15.25"} y1={"15.25"} y2={"15.25"} />]}
        </g>}
    </svg>;
}
var TagIconApi = TagIconApiImport;
var TrashIconApi = TrashIconApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
let G = {
  en: BuiltInPromptCatalogApiImport.default
};
let H = e => G[e] || G.en;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var LocalStateApi = LocalStateApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var DialogApi = DialogApiImport;
var LabeledCheckboxApi = LabeledCheckboxApiImport;
var ChecklistIconApi = ChecklistIconApiImport;
var BuiltInAgentRegistryApi = BuiltInAgentRegistryApiImport;
var InteractionHooksApi = InteractionHooksApiImport;
import { TagFilterMenuButtonView } from "./SettingsParts/TagFilterMenuButtonView.jsx";
import { PromptStoreSelectAllCheckboxView } from "./SettingsParts/PromptStoreSelectAllCheckboxView.jsx";
function PromptStoreDialogView({
  open,
  setOpen,
  onSelected
}) {
  return <DialogApi.f data-element-id={"prompt-store-dialog"} open={open} setOpen={setOpen} max3={true} showCloseButton={false} position={"top"}>
      {<PromptStoreSelectAllCheckboxView onSelected={e => {
      onSelected(e), setOpen(false);
    }} />}
    </DialogApi.f>;
}
let et = [{
  icon: WidthHeightView3,
  label: <LinguiReact.O id={"0BhNkX"} />,
  gradient: "from-blue-500 to-indigo-600"
}, {
  icon: ChatbotIcon,
  label: <LinguiReact.O id={"0vfjkE"} />,
  gradient: "from-violet-500 to-purple-600"
}, {
  icon: TagIcon,
  label: <LinguiReact.O id={"V6NfNx"} />,
  gradient: "from-emerald-500 to-teal-600"
}, {
  icon: StarFilledIcon,
  label: <LinguiReact.O id={"1y5cY9"} />,
  gradient: "from-amber-400 to-orange-500"
}];
import { PromptLibraryEmptyCreateButtonView } from "./SettingsParts/PromptLibraryEmptyCreateButtonView.jsx";
let useDeletedPromptIDs = (0, LocalStateApi.f)("useDeletedPromptIDs");
let usePromptSettings = (0, LocalStateApi.f)("usePromptSettings");
let usePromptLibrarySortBy = (0, LocalStateApi.f)("usePromptLibrarySortBy");
let usePromptListLayout = (0, LocalStateApi.f)("usePromptListLayout");
let er = (e, t) => "" === t ? e : e.filter(e => e.prompt?.toLowerCase()?.includes(t.toLowerCase()) || e.description?.toLowerCase()?.includes(t.toLowerCase()) || e.title?.toLowerCase()?.includes(t.toLowerCase()));
SettingsApi = {
  default: function ({
    usePrompt,
    orgPrompts,
    canUseCommunityPrompts
  }) {
    let {
        scheduleSync
      } = (0, SessionApi.S)(),
      p = (0, OrganizationUsageMetricsHookApi.f)(),
      [h, m] = (0, SyncResponseParserSection1.f)(null),
      [promptItem, setPromptItem] = (0, React.useState)(null),
      [v, x] = (0, React.useState)(""),
      [show, setShow] = (0, React.useState)(false),
      [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]),
      {
        user,
        loading
      } = (0, HostedUserProviderApi.y)(),
      {
        chatFeatures
      } = (0, ChatRuntimeContextApi.s)().serverHostConfig,
      {
        i18n
      } = (0, LinguiReact.z)(),
      [promptLibrarySortBy, setPromptLibrarySortBy] = usePromptLibrarySortBy("title"),
      [promptSettings, setPromptSettings] = usePromptSettings({}),
      [promptListLayout, setPromptListLayout] = usePromptListLayout("grid"),
      [ed, eu] = (0, React.useState)(false),
      [ep, eh] = (0, React.useState)([]),
      [em, eg] = (0, React.useState)(false),
      ey = H(i18n.locale);
    (0, React.useEffect)(() => {
      let e = setTimeout(() => {
        eg(true);
      }, 50);
      return () => clearTimeout(e);
    }, []);
    let ef = (0, React.useMemo)(() => h ? [...(orgPrompts || []).map(e => ({
        ...e,
        isOrgPrompt: true,
        favoritedAt: promptSettings[e.id]?.favoritedAt,
        lastUsedAt: promptSettings[e.id]?.lastUsedAt
      })), ...h] : [], [h, orgPrompts, promptSettings]),
      ew = e => {
        e.isOrgPrompt ? setPromptSettings({
          ...promptSettings,
          [e.id]: {
            ...(promptSettings[e.id] || {}),
            favoritedAt: e.favoritedAt ? void 0 : new Date()
          }
        }) : m(h.map(t => (t.id === e.id && (t.favoritedAt ? delete t.favoritedAt : t.favoritedAt = new Date()), t)));
      },
      eb = (0, React.useMemo)(() => {
        let e = new Map();
        return ef.forEach(({
          tags
        }) => {
          tags && tags.forEach(t => {
            e.has(t.id) || e.set(t.id, t);
          });
        }), Array.from(e.values());
      }, [ef]),
      ev = (0, React.useMemo)(() => 0 === ep.length ? ef : ef.filter(e => e.tags?.some(e => ep.find(t => t.id === e.id))), [ef, ep]),
      ex = (0, React.useMemo)(() => !!chatFeatures?.systemPromptsForOnlyMembers, [chatFeatures?.systemPromptsForOnlyMembers]),
      ek = ({
        elementId,
        disabled,
        onClick,
        disabledContent,
        tooltipContent,
        icon: _Viewn,
        text,
        className,
        iconClassName
      }) => <button data-element-id={elementId} disabled={disabled} onClick={onClick} data-tooltip-content={disabled ? disabledContent : tooltipContent} {...tooltipContent && {
        "data-tooltip-id": "global"
      }} className={(0, ChatUtilitiesApi.joinClassNames)(className, "text-gray-400 hover:text-black relative group/button font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none")} aria-label={text || tooltipContent}>
          {[<_Viewn className={(0, ChatUtilitiesApi.joinClassNames)(iconClassName, "h-[18px] w-[18px] shrink-0 dark:group-hover/button:text-white transition-all group-disabled/button:text-gray-200 dark:group-disabled/button:text-gray-600 group-disabled/button:select-none")} />, text ? <span className={"text-gray-600 dark:text-gray-200 group-hover/button:text-black dark:group-hover/button:text-white transition-all"}>
                {text}
              </span> : null]}
        </button>,
      eI = ({
        prompt
      }) => <button data-element-id={"prompt-library-use-button"} onClick={() => {
        prompt.isOrgPrompt ? setPromptSettings({
          ...promptSettings,
          [prompt.id]: {
            ...(promptSettings[prompt.id] || {}),
            lastUsedAt: Date.now()
          }
        }) : m(h.map(e => (e.id === prompt.id && (e.lastUsedAt = Date.now()), e))), usePrompt(prompt), prompt.isOrgPrompt && p({
          promptID: prompt.id
        });
      }} disabled={!prompt.prompt} style={{
        boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px"
      }} className={"whitespace-nowrap ms-auto text-xs font-medium text-gray-600 hover:text-black px-2.5 py-1 bg-gray-100 hover:bg-gray-200 transition-all dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-600 dark:bg-gray-700 rounded-full focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none"}>
          {<LinguiReact.O id={"v5uSXR"} />}
        </button>,
      ej = ({
        prompt
      }) => ek({
        elementId: "prompt-library-clone-button",
        icon: CopyIcon,
        tooltipContent: LinguiCore.f._({
          id: "9UQ730"
        }),
        onClick: () => {
          (e => {
            let {
                title
              } = e,
              a = {
                ...e,
                id: "pr-" + (0, UuidUtilitiesApi.f)(),
                title: LinguiCore.f._({
                  id: "d3xB1J",
                  values: {
                    originalTitle: title
                  }
                }),
                createdAt: new Date(),
                lastUsedAt: new Date(),
                syncedAt: null
              };
            ReactHotToast.U.success(LinguiCore.f._({
              id: "-ZJAD0"
            })), m([...h, a]), scheduleSync();
          })(prompt);
        }
      }),
      eA = ({
        prompt
      }) => ek({
        elementId: "prompt-library-edit-button",
        icon: EditPencilIcon,
        tooltipContent: LinguiCore.f._({
          id: "ePK91l"
        }),
        onClick: () => {
          setPromptItem(prompt);
        }
      }),
      eM = ({
        prompt
      }) => <ConfirmationButton data-element-id={"prompt-library-delete-button"} data-element-key={prompt.id} onConfirmed={() => {
        m(h.filter(t => t.id !== prompt.id)), setDeletedPromptIDs(t => [...t, prompt.id]);
      }} className={"text-red-500 p-1.5 focus-visible:outline-red-500"} confirmText={() => <span aria-label={LinguiCore.f._({
        id: "BTpdhg"
      })} data-tooltip-content={LinguiCore.f._({
        id: "BTpdhg"
      })} data-tooltip-id={"global"} className={"p-1.5 -m-1.5 text-sm font-medium block leading-4"}>
              {<LinguiReact.O id={"Aqw8Kb"} />}
            </span>}>
          {<span data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "cnGeoo"
        })} className={"p-1.5 -m-1.5 block text-gray-400 hover:text-red-500 dark:hover:text-red-500"}>
              {<TrashIcon className={"h-[18px] w-[18px]"} />}
            </span>}
        </ConfirmationButton>,
      eN = () => <div className={"relative w-full"}>
          {[<input data-element-id={"prompt-library-search-input"} type={"text"} placeholder={LinguiCore.f._({
          id: "9Bfco2"
        })} className={"sm:text-sm text-base w-full border border-gray-300 dark:border-gray-700 rounded-lg ps-9 pe-3 py-2 dark:bg-zinc-800"} value={v} onChange={e => x(e.target.value)} onKeyDown={e => {
          "Escape" === e.key && "" !== v && (e.preventDefault(), x(""));
        }} />, <span className={"flex items-center justify-center absolute self-center start-0 inset-y-0 text-gray-500 ps-3"}>
              {<ClockSearchAndUtilityIconsSection1.f className={"w-4 h-4 shrink-0"} />}
            </span>]}
        </div>;
    return renderAddPromptButton({
      promptItem,
      show,
      LinguiReact,
      em,
      ef,
      eN,
      ThemedButtonApi,
      setShow,
      canUseCommunityPrompts,
      eu,
      ChatUtilitiesApi,
      v,
      HeadlessuiReact,
      TagIconApi,
      ChevronDownIconApi,
      eb,
      eh,
      ep,
      promptLibrarySortBy,
      setPromptLibrarySortBy,
      ListLayoutIconApi,
      GridIconApi,
      setPromptListLayout,
      promptListLayout,
      ex,
      user,
      WarningTriangleIconApi,
      er,
      ev,
      ApplicationConstantsApi,
      setPromptItem,
      i18n,
      WidthHeightView2,
      ChatbotIconApi,
      WidthHeightView3,
      ek,
      LinguiCore,
      StarFilledIconApi,
      StarOutlineIconApi,
      ew,
      ReactJsxRuntime,
      ej,
      eA,
      eM,
      eI,
      m,
      scheduleSync,
      UuidUtilitiesApi,
      h,
      PromptStoreDialogView,
      ed,
      ey,
      ReactHotToast
    });
  }
};
export { SettingsApi };
export { LinguiReact, v, x, ReactHotToast, ChatUtilitiesApi, StarFilledIconApi, StarOutlineIconApi, ThemedButtonApi, LoadingSpinnerApi, ChatStorageSection13, WidthHeightView, ReactTextareaAutosize, SettingsGearIconApi, PromptTagsInputApi, ChevronRightIconApi, I, MinusIconApi, HeadlessuiReact, ChevronDownIconApi, LinguiCore, H, InteractionHooksApi, BuiltInAgentRegistryApi, LabeledCheckboxApi, ChecklistIconApi, ClockSearchAndUtilityIconsSection1, et };
