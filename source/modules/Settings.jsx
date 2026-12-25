import { TrashIcon } from "./icons/TrashIcon.jsx";
import { ConfirmationButton } from "./ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "./icons/EditPencilIcon.jsx";
import { CopyIcon } from "./icons/CopyIcon.jsx";
import { StarFilledIcon } from "./icons/StarFilledIcon.jsx";
import { TagIcon } from "./icons/TagIcon.jsx";
import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { AddPromptButton } from "./SettingsViews/AddPromptButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { i18n as sharedI18n } from "@lingui/core";
import "@headlessui/react";
import "./ui/ThemedButton.jsx";
import "./icons/LoadingSpinner.jsx";
import "./agents/PromptTagsInput.jsx";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import "react-textarea-autosize";
import "./icons/ChevronRightIcon.jsx";
import "./icons/SettingsGearIcon.jsx";
import "./icons/MinusIcon.jsx";
import "./ChatStorage.jsx";
import "./icons/StarOutlineIcon.jsx";
import { joinClassNames } from "./ui/joinClassNames.jsx";
import "./ChatUtilities.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import { useSession } from "./Session.jsx";
import { useHostedUser } from "./account/HostedUserProvider.jsx";
import { useOrganizationUsageMetrics } from "./account/OrganizationUsageMetricsHook.jsx";
import { useStoredUserPrompts } from "./state/SyncResponseParser.jsx";
import "./icons/ListLayoutIcon.jsx";
import "./icons/ChevronDownIcon.jsx";
import "./icons/GridIcon.jsx";
import { SearchIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import "./icons/WarningTriangleIcon.jsx";
import BuiltInPromptCatalog from "./data/BuiltInPromptCatalog.jsx";
import "./state/ApplicationConstants.jsx";
import { createPersistedState } from "./LocalState.jsx";
import { v4 as uuidv4 } from "uuid";
import { AppDialog } from "./Dialog.jsx";
import "./ui/LabeledCheckbox.jsx";
import "./icons/ChecklistIcon.jsx";
import "./agents/BuiltInAgentRegistry.jsx";
import "./ui/InteractionHooks.jsx";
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
const EMPTY_TAGS = [];
const EMPTY_USER_TAGS = [];
const LOCAL_DATE_VARIABLE = "{local_date}";
const promptEditorExamples = [
  {
    id: "queue",
    title: {
      id: "XBxqtW" /* How to Use Queue for Prompt Chaining */,
    },
    content: [
      <span key="1">
        <Trans
          id="PP85h2"
          /* Use <0>----</0> (four dashes) to separate different sections of a queue */ components={{
            0: <Text tone="success" />,
          }}
        />
      </span>,
      <>
        <Trans id="frYjym" /* Example: */ />
        <Text
          mt="2"
          ps="3"
          sideLine="startThick"
          flex
          extraClassName="flex-col"
          italic
        >
          <span>
            <Trans id="6cmFaV" /* Task 1: Complete the report */ />
          </span>
          ----
          <span>
            <Trans id="Bl_oSd" /* Task 2: Schedule a meeting */ />
          </span>
        </Text>
      </>,
    ],
  },
  {
    id: "agents",
    title: {
      id: "BaiIe5" /* How to Mention AI Agents */,
    },
    content: [
      <>
        <Trans
          id="xZQmAy"
          /* Use <0>@[Agent Name]</0> to add a specific AI agent into the conversation */ components={{
            0: <Text tone="success" />,
          }}
        />
      </>,
      <>
        <Trans id="frYjym" /* Example: */ />
        <Text
          mt="2"
          ps="3"
          sideLine="startThick"
          flex
          extraClassName="flex-col"
          italic
        >
          <Trans
            id="nsvL1-" /* Hey @[Marketing Expert], can you help create a business plan for this quarter? */
          />
        </Text>
      </>,
      <>
        <Trans
          id="pj8DgC" /* You can mention multiple agents using queue syntax: */
        />
        <Text
          mt="2"
          ps="3"
          sideLine="startThick"
          flex
          extraClassName="flex-col"
          italic
        >
          <span>
            <Trans
              id="vDaD-J" /* @[Research Analyst], what is the recent data on smartphone sales? */
            />
          </span>
          ----
          <span>
            <Trans
              id="Kl0972" /* @[Marketing Expert], based on the data, propose a marketing strategy. */
            />
          </span>
        </Text>
      </>,
    ],
  },
  {
    id: "variables",
    title: {
      id: "y-RYZ1" /* Template Variables */,
    },
    content: [
      <>
        <span>
          <Trans id="KNAO8j" /* Your custom variables: */ />
        </span>
        <Text ps="3" block>
          <Trans
            id="vA-O22"
            /* Use <0>{CUSTOM_VARIABLE_SAMPLE}</0> for dynamic content in templates */ values={{
              CUSTOM_VARIABLE_SAMPLE: "{{variable name}}",
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text ps="3" block>
          <Trans id="frYjym" /* Example: */ />
          <Text
            mt="2"
            ps="3"
            sideLine="startThick"
            flex
            extraClassName="flex-col"
            italic
          >
            <Trans
              id="fy8YiF"
              /* I want you to act as an English pronunciation assistant. My first sentence is: <0>{CUSTOM_... */ values={{
                CUSTOM_VARIABLE_EXAMPLE: "{{your content}}",
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </Text>
        </Text>
      </>,
      <>
        <span>
          <Trans id="LUtQ1M" /* System variables: */ />
        </span>
        <Text ps="3" block>
          <Trans
            id="Zi1WCC"
            /* Use the exact variable <0>{LOCAL_DATE_VARIABLE}</0> to allow the AI to retrieve the curren... */ values={{
              LOCAL_DATE_VARIABLE,
            }}
            components={{
              0: <Text tone="success" />,
            }}
          />
        </Text>
        <Text ps="3" block>
          <Trans id="frYjym" /* Example: */ />
          <Text
            mt="2"
            ps="3"
            sideLine="startThick"
            flex
            extraClassName="flex-col"
            italic
          >
            <Trans
              id="CWoc--"
              /* Get all my meetings this week from Google Calendar. Today's date is: <0>{LOCAL_DATE_VARIAB... */ values={{
                LOCAL_DATE_VARIABLE,
              }}
              components={{
                0: <Text tone="success" />,
              }}
            />
          </Text>
        </Text>
      </>,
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
function WidthHeightView({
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
const options = {
  en: BuiltInPromptCatalog,
};
const getLocalePromptStore = (locale) => options[locale] || options.en;
import "./SettingsParts/TagFilterMenuButton.jsx";
import { PromptStoreSelectAllCheckbox } from "./SettingsParts/PromptStoreSelectAllCheckbox.jsx";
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
      <PromptStoreSelectAllCheckbox
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}
const promptLibraryEmptyActions = [
  {
    icon: WidthHeightView,
    label: <Trans id="0BhNkX" /* Reusable Prompts */ />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: ChatbotIcon,
    label: <Trans id="0vfjkE" /* Variables Support */ />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: TagIcon,
    label: <Trans id="V6NfNx" /* Organize with Tags */ />,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: StarFilledIcon,
    label: <Trans id="1y5cY9" /* Quick Favorites */ />,
    gradient: "from-amber-400 to-orange-500",
  },
];
import "./SettingsParts/PromptLibraryEmptyCreateButton.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { StrokePath } from "./components/ui/StrokePath.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
import { Button } from "./components/ui/Button.jsx";
import { Field } from "./components/ui/Field.jsx";
const useDeletedPromptIDs = createPersistedState("useDeletedPromptIDs");
const usePromptSettings = createPersistedState("usePromptSettings");
const usePromptLibrarySortBy = createPersistedState("usePromptLibrarySortBy");
const usePromptListLayout = createPersistedState("usePromptListLayout");
const filterPrompts = (items, text) =>
  text === ""
    ? items
    : items.filter(
        (item) =>
          item.prompt?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      );
function Settings({ usePrompt, orgPrompts, canUseCommunityPrompts }) {
  const { scheduleSync } = useSession();
  const organizationUsageMetrics = useOrganizationUsageMetrics();
  const [userPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const [promptItem, setPromptItem] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [show, setShow] = useState(false);
  const [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const { i18n } = useLingui();
  const [promptLibrarySortBy, setPromptLibrarySortBy] =
    usePromptLibrarySortBy("title");
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [promptListLayout, setPromptListLayout] = usePromptListLayout("grid");
  const [isPromptStoreDialogOpen, setIsPromptStoreDialogOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showPrompts, setShowPrompts] = useState(false);
  const localePromptStore = getLocalePromptStore(i18n.locale);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setShowPrompts(true);
    }, 50);
    return () => clearTimeout(setTimeoutResult);
  }, []);
  const allPrompts = useMemo(
    () =>
      userPrompts
        ? [
            ...(orgPrompts || []).map((orgPrompt) => ({
              ...orgPrompt,
              isOrgPrompt: true,
              favoritedAt: promptSettings[orgPrompt.id]?.favoritedAt,
              lastUsedAt: promptSettings[orgPrompt.id]?.lastUsedAt,
            })),
            ...userPrompts,
          ]
        : [],
    [userPrompts, orgPrompts, promptSettings],
  );
  const toggleFavorite = (promptToToggle) => {
    if (promptToToggle.isOrgPrompt) {
      setPromptSettings({
        ...promptSettings,
        [promptToToggle.id]: {
          ...(promptSettings[promptToToggle.id] || {}),
          favoritedAt: promptToToggle.favoritedAt ? undefined : new Date(),
        },
      });
    } else {
      setStoredUserPrompts(
        userPrompts.map((item) => {
          if (item.id === promptToToggle.id) {
            if (item.favoritedAt) {
              delete item.favoritedAt;
            } else {
              item.favoritedAt = new Date();
            }
          }
          return item;
        }),
      );
    }
  };
  const tagSuggestions = useMemo(() => {
    const map = new Map();
    allPrompts.forEach(({ tags }) => {
      if (tags) {
        tags.forEach((tag) => {
          if (!map.has(tag.id)) {
            map.set(tag.id, tag);
          }
        });
      }
    });
    return Array.from(map.values());
  }, [allPrompts]);
  const taggedPrompts = useMemo(
    () =>
      selectedTags.length === 0
        ? allPrompts
        : allPrompts.filter((item) =>
            item.tags?.some((tag) =>
              selectedTags.find((selectedTag) => selectedTag.id === tag.id),
            ),
          ),
    [allPrompts, selectedTags],
  );
  const hasSystemPromptsForOnlyMembers = useMemo(
    () => !!chatFeatures?.systemPromptsForOnlyMembers,
    [chatFeatures?.systemPromptsForOnlyMembers],
  );
  const renderButton = ({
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
        <Text
          tone="grayQuiet"
          transition="all"
          className="group-hover/button:text-black dark:group-hover/button:text-white"
        >
          {text}
        </Text>
      ) : null}
    </button>
  );
  const Component = ({ prompt }) => (
    <Button
      data-element-id="prompt-library-use-button"
      onClick={() => {
        if (prompt.isOrgPrompt) {
          setPromptSettings({
            ...promptSettings,
            [prompt.id]: {
              ...(promptSettings[prompt.id] || {}),
              lastUsedAt: Date.now(),
            },
          });
        } else {
          setStoredUserPrompts(
            userPrompts.map((item) => {
              if (item.id === prompt.id) {
                item.lastUsedAt = Date.now();
              }
              return item;
            }),
          );
        }
        usePrompt(prompt);
        if (prompt.isOrgPrompt) {
          organizationUsageMetrics({
            promptID: prompt.id,
          });
        }
      }}
      disabled={!prompt.prompt}
      style={{
        boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
      }}
      padding="tight"
      tone="grayQuiet"
      fill="grayDim"
      hoverFill="grayStrong"
      hoverTone="black"
      rounded="full"
      weight="medium"
      transition="all"
      scale="xs"
      wrap="nowrap"
      outlineOffset
      blockedWhenDisabled
      ms="auto"
      outlineColor="blueBright"
      disabledTone="pale"
      className="disabled:select-none"
    >
      <Trans id="v5uSXR" /* Use now */ />
    </Button>
  );
  const getButton = ({ prompt }) =>
    renderButton({
      elementId: "prompt-library-clone-button",
      icon: CopyIcon,
      tooltipContent: sharedI18n._({
        id: "9UQ730" /* Clone */,
      }),
      onClick: () => {
        ((promptToCopy) => {
          const { title } = promptToCopy;
          const copiedPrompt = {
            ...promptToCopy,
            id: "pr-" + uuidv4(),
            title: sharedI18n._({
              id: "d3xB1J" /* {originalTitle} (New Copy) */,
              values: {
                originalTitle: title,
              },
            }),
            createdAt: new Date(),
            lastUsedAt: new Date(),
            syncedAt: null,
          };
          toast.success(
            sharedI18n._({
              id: "-ZJAD0" /* Prompt cloned successfully */,
            }),
          );
          setStoredUserPrompts([...userPrompts, copiedPrompt]);
          scheduleSync();
        })(prompt);
      },
    });
  const getButton2 = ({ prompt }) =>
    renderButton({
      elementId: "prompt-library-edit-button",
      icon: EditPencilIcon,
      tooltipContent: sharedI18n._({
        id: "ePK91l" /* Edit */,
      }),
      onClick: () => {
        setPromptItem(prompt);
      },
    });
  const renderConfirmationButton = ({ prompt }) => (
    <ConfirmationButton
      data-element-id="prompt-library-delete-button"
      data-element-key={prompt.id}
      onConfirmed={() => {
        setStoredUserPrompts(
          userPrompts.filter((item) => item.id !== prompt.id),
        );
        setDeletedPromptIDs((previousDeletedPromptIDs) => [
          ...previousDeletedPromptIDs,
          prompt.id,
        ]);
      }}
      padding="iconLg"
      tone="error"
      outlineColor="red"
      confirmText={() => (
        <Text
          aria-label={sharedI18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-content={sharedI18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-id="global"
          padding="1.5"
          pull="1.5"
          scale="sm"
          weight="medium"
          block
          extraClassName="leading-4"
        >
          <Trans id="Aqw8Kb" /* Sure? */ />
        </Text>
      )}
    >
      <Text
        data-tooltip-id="global"
        data-tooltip-content={sharedI18n._({
          id: "cnGeoo" /* Delete */,
        })}
        tone="grayFaint"
        block
        padding="1.5"
        pull="1.5"
        className="hover:text-red-500 dark:hover:text-red-500"
      >
        <TrashIcon className="h-[18px] w-[18px]" />
      </Text>
    </ConfirmationButton>
  );
  const renderStack = () => (
    <Stack position="relative" fullWidth>
      <Field
        data-element-id="prompt-library-search-input"
        type="text"
        placeholder={sharedI18n._({
          id: "9Bfco2" /* Search your prompts */,
        })}
        text="fine"
        rounded="lg"
        padding="y2"
        fullWidth
        ps="9"
        pe="3"
        fill="zincDeepDark"
        lineColor="gray300"
        bordered
        className="dark:border-gray-700"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && searchText !== "") {
            event.preventDefault();
            setSearchText("");
          }
        }}
      />
      <Text
        layout="row"
        tone="captionGray"
        position="absolute"
        edges="row"
        ps="3"
        insetTo="start"
        justify="center"
        className="self-center"
      >
        <SearchIcon className="w-4 h-4 shrink-0" />
      </Text>
    </Stack>
  );
  return (
    <AddPromptButton
      promptItem={promptItem}
      show={show}
      showPrompts={showPrompts}
      allPrompts={allPrompts}
      renderStack={renderStack}
      setShow={setShow}
      canUseCommunityPrompts={canUseCommunityPrompts}
      setFlag={setIsPromptStoreDialogOpen}
      value={searchText}
      tagSuggestions={tagSuggestions}
      setItems={setSelectedTags}
      selectedTags={selectedTags}
      promptLibrarySortBy={promptLibrarySortBy}
      setPromptLibrarySortBy={setPromptLibrarySortBy}
      setPromptListLayout={setPromptListLayout}
      promptListLayout={promptListLayout}
      hasSystemPromptsForOnlyMembers={hasSystemPromptsForOnlyMembers}
      user={user}
      filterPrompts={filterPrompts}
      taggedPrompts={taggedPrompts}
      setPromptItem={setPromptItem}
      i18n={i18n}
      WidthHeightView2={HexagonCircleIcon}
      WidthHeightView3={WidthHeightView}
      renderButton={renderButton}
      ew2={toggleFavorite}
      getButton={getButton}
      getButton2={getButton2}
      renderConfirmationButton={renderConfirmationButton}
      eI={Component}
      setUserPrompts={setStoredUserPrompts}
      scheduleSync={scheduleSync}
      userPrompts={userPrompts}
      PromptStoreDialogView={PromptStoreDialogView}
      isPromptStoreDialogOpen={isPromptStoreDialogOpen}
      localePromptStore={localePromptStore}
    />
  );
}
const SettingsApi = {
  default: Settings,
};
export { SettingsApi };
export {
  EMPTY_TAGS,
  EMPTY_USER_TAGS,
  PencilSparkleIcon,
  promptEditorExamples,
  getLocalePromptStore,
  promptLibraryEmptyActions,
};
