import { TrashIcon } from "./icons/TrashIcon.jsx";
import { ConfirmationButton } from "./ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "./icons/EditPencilIcon.jsx";
import { CopyIcon } from "./icons/CopyIcon.jsx";
import { StarFilledIcon } from "./icons/StarFilledIcon.jsx";
import { TagIcon } from "./icons/TagIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { AddPromptButton } from "./SettingsViews/AddPromptButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"],
};
import "./ui/ThemedButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "./agents/PromptTagsInput.jsx";
import * as React from "react";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"],
};
import * as ReactTextareaAutosizePackage from "react-textarea-autosize";
const ReactTextareaAutosizeImport = {
  f: ReactTextareaAutosizePackage["default"],
};
import "./icons/ChevronRightIcon.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./icons/MinusIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/StarOutlineIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { joinClassNames } from "./ChatUtilities.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import { useSession } from "./Session.jsx";
import { useHostedUser } from "./account/HostedUserProvider.jsx";
import { OrganizationUsageMetricsHook } from "./account/OrganizationUsageMetricsHook.jsx";
import { SyncResponseParser } from "./state/SyncResponseParser.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/GridIcon.jsx";
import { SearchIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import "./icons/WarningTriangleIcon.jsx";
import BuiltInPromptCatalog from "./data/BuiltInPromptCatalog.jsx";
import "./state/ApplicationConstants.jsx";
import { LocalState } from "./LocalState.jsx";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import { AppDialog } from "./Dialog.jsx";
import "./ui/LabeledCheckbox.jsx";
import "./icons/ChecklistIcon.jsx";
import "./agents/BuiltInAgentRegistry.jsx";
import "./ui/InteractionHooks.jsx";
let SettingsApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var HeadlessuiReact = HeadlessuiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ReactHotToast = ReactHotToastImport;
var ReactTextareaAutosize = ReactTextareaAutosizeImport;
function PencilSparkleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M2.75,15.25s3.599-.568,4.546-1.515c.947-.947,7.327-7.327,7.327-7.327,.837-.837,.837-2.194,0-3.03-.837-.837-2.194-.837-3.03,0,0,0-6.38,6.38-7.327,7.327s-1.515,4.546-1.515,4.546h0Z" />
        <path
          d="M5.493,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M16.658,12.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="7.75"
          cy="1.75"
          r=".75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </SvgIcon>
  );
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let EMPTY_TAGS = [];
let EMPTY_USER_TAGS = [];
let text2 = "{local_date}";
let promptEditorExamples = [
  {
    id: "queue",
    title: {
      id: "XBxqtW",
    },
    content: [
      <span key="1">
        <LinguiReact.O
          id="PP85h2"
          components={{
            0: <Text tone="success" />,
          }}
        />
      </span>,
      <ReactJsxRuntime.Fragment>
        <LinguiReact.O id="frYjym" />
        <Text
          mt="2"
          className="border-s-2 ps-3"
          flex
          extraClassName="flex-col"
          italic
        >
          <span>
            <LinguiReact.O id="6cmFaV" />
          </span>
          ----
          <span>
            <LinguiReact.O id="Bl_oSd" />
          </span>
        </Text>
      </ReactJsxRuntime.Fragment>,
    ],
  },
  {
    id: "agents",
    title: {
      id: "BaiIe5",
    },
    content: [
      <ReactJsxRuntime.Fragment>
        <LinguiReact.O
          id="xZQmAy"
          components={{
            0: <Text tone="success" />,
          }}
        />
      </ReactJsxRuntime.Fragment>,
      <ReactJsxRuntime.Fragment>
        <LinguiReact.O id="frYjym" />
        <Text
          mt="2"
          className="border-s-2 ps-3"
          flex
          extraClassName="flex-col"
          italic
        >
          <LinguiReact.O id="nsvL1-" />
        </Text>
      </ReactJsxRuntime.Fragment>,
      <ReactJsxRuntime.Fragment>
        <LinguiReact.O id="pj8DgC" />
        <Text
          mt="2"
          className="border-s-2 ps-3"
          flex
          extraClassName="flex-col"
          italic
        >
          <span>
            <LinguiReact.O id="vDaD-J" />
          </span>
          ----
          <span>
            <LinguiReact.O id="Kl0972" />
          </span>
        </Text>
      </ReactJsxRuntime.Fragment>,
    ],
  },
  {
    id: "variables",
    title: {
      id: "y-RYZ1",
    },
    content: [
      <ReactJsxRuntime.Fragment>
        <span>
          <LinguiReact.O id="KNAO8j" />
        </span>
        <Text className="ps-3" block>
          <LinguiReact.O
            id="vA-O22"
            values={{
              CUSTOM_VARIABLE_SAMPLE: "{{variable name}}",
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text className="ps-3" block>
          <LinguiReact.O id="frYjym" />
          <Text
            mt="2"
            className="border-s-2 ps-3"
            flex
            extraClassName="flex-col"
            italic
          >
            <LinguiReact.O
              id="fy8YiF"
              values={{
                CUSTOM_VARIABLE_EXAMPLE: "{{your content}}",
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </Text>
        </Text>
      </ReactJsxRuntime.Fragment>,
      <ReactJsxRuntime.Fragment>
        <span>
          <LinguiReact.O id="LUtQ1M" />
        </span>
        <Text className="ps-3" block>
          <LinguiReact.O
            id="Zi1WCC"
            values={{
              LOCAL_DATE_VARIABLE: text2,
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text className="ps-3" block>
          <LinguiReact.O id="frYjym" />
          <Text
            mt="2"
            className="border-s-2 ps-3"
            flex
            extraClassName="flex-col"
            italic
          >
            <LinguiReact.O
              id="CWoc--"
              values={{
                LOCAL_DATE_VARIABLE: text2,
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </Text>
        </Text>
      </ReactJsxRuntime.Fragment>,
    ],
  },
];
import "./SettingsParts/PromptEditor.jsx";
function HexagonCircleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <circle
          cx="9"
          cy="9"
          fill="none"
          r="2.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <StrokePath d="M15.25,11.473V6.527c0-.713-.38-1.372-.997-1.73l-4.25-2.465c-.621-.36-1.386-.36-2.007,0L3.747,4.797c-.617,.358-.997,1.017-.997,1.73v4.946c0,.713,.38,1.372,.997,1.73l4.25,2.465c.621,.36,1.386,.36,2.007,0l4.25-2.465c.617-.358,.997-1.017,.997-1.73Z" />
      </g>
    </SvgIcon>
  );
}
function WidthHeightView3({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <rect
          height="5.5"
          width="12.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.75"
          y="2.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="11.75"
          y2="11.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="2.75"
          x2="15.25"
          y1="15.25"
          y2="15.25"
        />
      </g>
    </SvgIcon>
  );
}
let options = {
  en: BuiltInPromptCatalog,
};
let getLocalePromptStore = (value) => options[value] || options.en;
import "./SettingsParts/TagFilterMenuButtonView.jsx";
import { PromptStoreSelectAllCheckboxView } from "./SettingsParts/PromptStoreSelectAllCheckboxView.jsx";
function PromptStoreDialogView({ open, setOpen, onSelected }) {
  return (
    <AppDialog
      data-element-id="prompt-store-dialog"
      open={open}
      setOpen={setOpen}
      max3={true}
      showCloseButton={false}
      position="top"
    >
      <PromptStoreSelectAllCheckboxView
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
let promptLibraryEmptyActions = [
  {
    icon: WidthHeightView3,
    label: <LinguiReact.O id="0BhNkX" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: ChatbotIcon,
    label: <LinguiReact.O id="0vfjkE" />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: TagIcon,
    label: <LinguiReact.O id="V6NfNx" />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: StarFilledIcon,
    label: <LinguiReact.O id="1y5cY9" />,
    gradient: "from-amber-400 to-orange-500",
  },
];
import "./SettingsParts/PromptLibraryEmptyCreateButtonView.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { StrokePath } from "./components/ui/StrokePath.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
let useDeletedPromptIDs = LocalState("useDeletedPromptIDs");
let usePromptSettings = LocalState("usePromptSettings");
let usePromptLibrarySortBy = LocalState("usePromptLibrarySortBy");
let usePromptListLayout = LocalState("usePromptListLayout");
let helper = (items, text) =>
  text === ""
    ? items
    : items.filter(
        (item) =>
          item.prompt?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      );
function Settings({ usePrompt, orgPrompts, canUseCommunityPrompts }) {
  let { scheduleSync } = useSession(),
    callback = OrganizationUsageMetricsHook(),
    [items, callback2] = SyncResponseParser(null),
    [promptItem, setPromptItem] = React.useState(null),
    [value, setValue] = React.useState(""),
    [show, setShow] = React.useState(false),
    [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]),
    { user, loading } = useHostedUser(),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig,
    { i18n } = (0, LinguiReact.z)(),
    [promptLibrarySortBy, setPromptLibrarySortBy] =
      usePromptLibrarySortBy("title"),
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [promptListLayout, setPromptListLayout] = usePromptListLayout("grid"),
    [flag, setFlag] = React.useState(false),
    [items2, setItems2] = React.useState([]),
    [flag2, setFlag2] = React.useState(false),
    localePromptStore = getLocalePromptStore(i18n.locale);
  React.useEffect(() => {
    let setTimeoutResult = setTimeout(() => {
      setFlag2(true);
    }, 50);
    return () => clearTimeout(setTimeoutResult);
  }, []);
  let items3 = React.useMemo(
      () =>
        items
          ? [
              ...(orgPrompts || []).map((item) => ({
                ...item,
                isOrgPrompt: true,
                favoritedAt: promptSettings[item.id]?.favoritedAt,
                lastUsedAt: promptSettings[item.id]?.lastUsedAt,
              })),
              ...items,
            ]
          : [],
      [items, orgPrompts, promptSettings],
    ),
    helper2 = (value2) => {
      value2.isOrgPrompt
        ? setPromptSettings({
            ...promptSettings,
            [value2.id]: {
              ...(promptSettings[value2.id] || {}),
              favoritedAt: value2.favoritedAt ? undefined : new Date(),
            },
          })
        : callback2(
            items.map((item) => {
              item.id === value2.id &&
                (item.favoritedAt
                  ? delete item.favoritedAt
                  : (item.favoritedAt = new Date()));
              return item;
            }),
          );
    },
    value3 = React.useMemo(() => {
      let map = new Map();
      items3.forEach(({ tags }) => {
        tags &&
          tags.forEach((tag) => {
            map.has(tag.id) || map.set(tag.id, tag);
          });
      });
      return Array.from(map.values());
    }, [items3]),
    value4 = React.useMemo(
      () =>
        items2.length === 0
          ? items3
          : items3.filter((item) =>
              item.tags?.some((tag) =>
                items2.find((item2) => item2.id === tag.id),
              ),
            ),
      [items3, items2],
    ),
    value5 = React.useMemo(
      () => !!chatFeatures?.systemPromptsForOnlyMembers,
      [chatFeatures?.systemPromptsForOnlyMembers],
    ),
    callback3 = ({
      elementId,
      disabled,
      onClick,
      disabledContent,
      tooltipContent,
      icon: _Viewn,
      text,
      className,
      iconClassName,
    }) => (
      <button
        data-element-id={elementId}
        disabled={disabled}
        onClick={onClick}
        data-tooltip-content={disabled ? disabledContent : tooltipContent}
        {...(tooltipContent && {
          "data-tooltip-id": "global",
        })}
        className={joinClassNames(
          className,
          "text-gray-400 hover:text-black relative group/button font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none",
        )}
        aria-label={text || tooltipContent}
      >
        <_Viewn
          className={joinClassNames(
            iconClassName,
            "h-[18px] w-[18px] shrink-0 dark:group-hover/button:text-white transition-all group-disabled/button:text-gray-200 dark:group-disabled/button:text-gray-600 group-disabled/button:select-none",
          )}
        />
        {text ? (
          <span className="text-gray-600 dark:text-gray-200 group-hover/button:text-black dark:group-hover/button:text-white transition-all">
            {text}
          </span>
        ) : null}
      </button>
    ),
    Component = ({ prompt }) => (
      <button
        data-element-id="prompt-library-use-button"
        onClick={() => {
          prompt.isOrgPrompt
            ? setPromptSettings({
                ...promptSettings,
                [prompt.id]: {
                  ...(promptSettings[prompt.id] || {}),
                  lastUsedAt: Date.now(),
                },
              })
            : callback2(
                items.map((item) => {
                  item.id === prompt.id && (item.lastUsedAt = Date.now());
                  return item;
                }),
              );
          usePrompt(prompt);
          prompt.isOrgPrompt &&
            callback({
              promptID: prompt.id,
            });
        }}
        disabled={!prompt.prompt}
        style={{
          boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
        }}
        className="whitespace-nowrap ms-auto text-xs font-medium text-gray-600 hover:text-black px-2.5 py-1 bg-gray-100 hover:bg-gray-200 transition-all dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-600 dark:bg-gray-700 rounded-full focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none"
      >
        <LinguiReact.O id="v5uSXR" />
      </button>
    ),
    helper3 = ({ prompt }) =>
      callback3({
        elementId: "prompt-library-clone-button",
        icon: CopyIcon,
        tooltipContent: LinguiCore.f._({
          id: "9UQ730",
        }),
        onClick: () => {
          ((value2) => {
            let { title } = value2,
              options2 = {
                ...value2,
                id: "pr-" + uuidv4(),
                title: LinguiCore.f._({
                  id: "d3xB1J",
                  values: {
                    originalTitle: title,
                  },
                }),
                createdAt: new Date(),
                lastUsedAt: new Date(),
                syncedAt: null,
              };
            ReactHotToast.U.success(
              LinguiCore.f._({
                id: "-ZJAD0",
              }),
            );
            callback2([...items, options2]);
            scheduleSync();
          })(prompt);
        },
      }),
    helper4 = ({ prompt }) =>
      callback3({
        elementId: "prompt-library-edit-button",
        icon: EditPencilIcon,
        tooltipContent: LinguiCore.f._({
          id: "ePK91l",
        }),
        onClick: () => {
          setPromptItem(prompt);
        },
      }),
    Component2 = ({ prompt }) => (
      <ConfirmationButton
        data-element-id="prompt-library-delete-button"
        data-element-key={prompt.id}
        onConfirmed={() => {
          callback2(items.filter((item) => item.id !== prompt.id));
          setDeletedPromptIDs((previousDeletedPromptIDs) => [
            ...previousDeletedPromptIDs,
            prompt.id,
          ]);
        }}
        className="text-red-500 p-1.5 focus-visible:outline-red-500"
        confirmText={() => (
          <Text
            aria-label={LinguiCore.f._({
              id: "BTpdhg",
            })}
            data-tooltip-content={LinguiCore.f._({
              id: "BTpdhg",
            })}
            data-tooltip-id="global"
            padding="1.5"
            className="-m-1.5"
            scale="sm"
            weight="medium"
            block
            extraClassName="leading-4"
          >
            <LinguiReact.O id="Aqw8Kb" />
          </Text>
        )}
      >
        <span
          data-tooltip-id="global"
          data-tooltip-content={LinguiCore.f._({
            id: "cnGeoo",
          })}
          className="p-1.5 -m-1.5 block text-gray-400 hover:text-red-500 dark:hover:text-red-500"
        >
          <TrashIcon className="h-[18px] w-[18px]" />
        </span>
      </ConfirmationButton>
    ),
    Component3 = () => (
      <Stack position="relative" fullWidth>
        <input
          data-element-id="prompt-library-search-input"
          type="text"
          placeholder={LinguiCore.f._({
            id: "9Bfco2",
          })}
          className="sm:text-sm text-base w-full border border-gray-300 dark:border-gray-700 rounded-lg ps-9 pe-3 py-2 dark:bg-zinc-800"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && value !== "") {
              event.preventDefault();
              setValue("");
            }
          }}
        />
        <span className="flex items-center justify-center absolute self-center start-0 inset-y-0 text-gray-500 ps-3">
          <SearchIcon className="w-4 h-4 shrink-0" />
        </span>
      </Stack>
    );
  return (
    <AddPromptButton
      promptItem={promptItem}
      show={show}
      em={flag2}
      ef={items3}
      eN={Component3}
      setShow={setShow}
      canUseCommunityPrompts={canUseCommunityPrompts}
      eu={setFlag}
      v={value}
      eb={value3}
      eh={setItems2}
      ep={items2}
      promptLibrarySortBy={promptLibrarySortBy}
      setPromptLibrarySortBy={setPromptLibrarySortBy}
      setPromptListLayout={setPromptListLayout}
      promptListLayout={promptListLayout}
      ex={value5}
      user={user}
      er={helper}
      ev={value4}
      setPromptItem={setPromptItem}
      i18n={i18n}
      WidthHeightView2={HexagonCircleIcon}
      WidthHeightView3={WidthHeightView3}
      ek={callback3}
      ew={helper2}
      ej={helper3}
      eA={helper4}
      eM={Component2}
      eI={Component}
      m={callback2}
      scheduleSync={scheduleSync}
      h={items}
      PromptStoreDialogView={PromptStoreDialogView}
      ed={flag}
      ey={localePromptStore}
    />
  );
}
SettingsApi = {
  default: Settings,
};
export { SettingsApi };
export {
  LinguiReact,
  EMPTY_TAGS,
  EMPTY_USER_TAGS,
  ReactHotToast,
  ChatUtilitiesApi,
  LoadingSpinnerApi,
  PencilSparkleIcon,
  ReactTextareaAutosize,
  promptEditorExamples,
  HeadlessuiReact,
  LinguiCore,
  getLocalePromptStore,
  promptLibraryEmptyActions,
};
