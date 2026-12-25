import { HexagonCircleIcon } from "../../shared/icons/HexagonCircleIcon.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { PromptLibrary } from "./PromptLibrary.jsx";
import { Trans, useLingui } from "@lingui/react";
import { i18n as sharedI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useSession } from "../../services/sync/Session.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useOrganizationUsageMetrics } from "../account/useOrganizationUsageMetrics.js";
import { useStoredUserPrompts } from "../../services/sync/SyncResponseParser.js";
import { SearchIcon } from "../../shared/icons/SearchIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { PromptStore } from "./PromptStore.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { DeleteConfirmText } from "../../shared/ui/text/DeleteConfirmText.jsx";
import { DeleteIconSlot } from "../../shared/ui/text/DeleteIconSlot.jsx";
import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.jsx";
import {
  PromptLibrarySearchInput,
  PromptSearchIconSlot,
  PromptUseLabel,
} from "./PromptsPageElements.jsx";
import {
  usePromptSettings,
  useDeletedPromptIDs,
  usePromptLibrarySortBy,
  usePromptListLayout,
} from "./promptPreferences.js";
import { PromptLibraryIcon } from "../../shared/icons/PromptLibraryIcon.jsx";
import { getLocalePromptStore } from "./promptsPageHelpers.js";

function PromptStoreDialogView({ open, setOpen, onSelected }) {
  return (
    <AppDialog
      data-element-id="prompt-store-dialog"
      open={open}
      setOpen={setOpen}
      size="7xl"
      showCloseButton={false}
      position="top"
    >
      <PromptStore
        onSelected={(event) => {
          onSelected(event);
          setOpen(false);
        }}
      />
    </AppDialog>
  );
}

const filterPrompts = (items, text) =>
  text === ""
    ? items
    : items.filter(
        (item) =>
          item.prompt?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.description?.toLowerCase()?.includes(text.toLowerCase()) ||
          item.title?.toLowerCase()?.includes(text.toLowerCase()),
      );

function PromptsPage({ usePrompt, orgPrompts, canUseCommunityPrompts }) {
  const { scheduleSync } = useSession();
  const organizationUsageMetrics = useOrganizationUsageMetrics();
  const [userPrompts, setStoredUserPrompts] = useStoredUserPrompts(null);
  const [promptItem, setPromptItem] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [isPromptEditorOpen, setIsPromptEditorOpen] = useState(false);
  const [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]);
  const { user, loading } = useHostedUser();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  const { i18n } = useLingui();
  const [promptLibrarySortBy, setPromptLibrarySortBy] = usePromptLibrarySortBy("title");
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [promptListLayout, setPromptListLayout] = usePromptListLayout("grid");
  const [isPromptStoreDialogOpen, setIsPromptStoreDialogOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showPrompts, setShowPrompts] = useState(false);
  const localePromptStore = getLocalePromptStore(i18n.locale);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setShowPrompts(true);
    }, 50);
    return () => clearTimeout(timeoutID);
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
        userPrompts.map((userPrompt) => {
          if (userPrompt.id === promptToToggle.id) {
            if (userPrompt.favoritedAt) {
              delete userPrompt.favoritedAt;
            } else {
              userPrompt.favoritedAt = new Date();
            }
          }
          return userPrompt;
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
            item.tags?.some((tag) => selectedTags.find((selectedTag) => selectedTag.id === tag.id)),
          ),
    [allPrompts, selectedTags],
  );
  const hasSystemPromptsForOnlyMembers = useMemo(
    () => !!chatFeatures?.systemPromptsForOnlyMembers,
    [chatFeatures?.systemPromptsForOnlyMembers],
  );
  const renderPromptActionButton = ({
    elementId,
    disabled,
    onClick,
    disabledContent,
    tooltipContent,
    icon: Icon,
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
      <Icon
        className={joinClassNames(
          iconClassName,
          "h-[18px] w-[18px] shrink-0 dark:group-hover/button:text-white transition-all group-disabled/button:text-gray-200 dark:group-disabled/button:text-gray-600 group-disabled/button:select-none",
        )}
      />
      {text ? <PromptUseLabel>{text}</PromptUseLabel> : null}
    </button>
  );
  const renderPromptActions = ({ prompt }) => (
    <GrayPillButton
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
            userPrompts.map((userPrompt) => {
              if (userPrompt.id === prompt.id) {
                userPrompt.lastUsedAt = Date.now();
              }
              return userPrompt;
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
    >
      <Trans id="v5uSXR" /* Use now */ />
    </GrayPillButton>
  );
  const getButton = ({ prompt }) =>
    renderPromptActionButton({
      elementId: "prompt-library-clone-button",
      icon: CopyIcon,
      tooltipContent: sharedI18n._({
        id: "9UQ730" /* Clone */,
      }),
      onClick: () => {
        const duplicatePrompt = (promptToCopy) => {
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
        };
        duplicatePrompt(prompt);
      },
    });
  const renderEditPromptButton = ({ prompt }) =>
    renderPromptActionButton({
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
        setStoredUserPrompts(userPrompts.filter((userPrompt) => userPrompt.id !== prompt.id));
        setDeletedPromptIDs((previousDeletedPromptIDs) => [...previousDeletedPromptIDs, prompt.id]);
      }}
      padding="iconLg"
      tone="error"
      outlineColor="red"
      confirmText={() => (
        <DeleteConfirmText
          aria-label={sharedI18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-content={sharedI18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-id="global"
        >
          <Trans id="Aqw8Kb" /* Sure? */ />
        </DeleteConfirmText>
      )}
    >
      <DeleteIconSlot
        data-tooltip-id="global"
        data-tooltip-content={sharedI18n._({
          id: "cnGeoo" /* Delete */,
        })}
      >
        <TrashIcon className="h-[18px] w-[18px]" />
      </DeleteIconSlot>
    </ConfirmationButton>
  );
  const renderSearchInput = () => (
    <Stack position="relative" fullWidth>
      <PromptLibrarySearchInput
        data-element-id="prompt-library-search-input"
        type="text"
        placeholder={sharedI18n._({
          id: "9Bfco2" /* Search your prompts */,
        })}
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && searchText !== "") {
            event.preventDefault();
            setSearchText("");
          }
        }}
      />
      <PromptSearchIconSlot>
        <SearchIcon className="w-4 h-4 shrink-0" />
      </PromptSearchIconSlot>
    </Stack>
  );
  return (
    <PromptLibrary
      promptItem={promptItem}
      isPromptEditorOpen={isPromptEditorOpen}
      showPrompts={showPrompts}
      allPrompts={allPrompts}
      renderSearchInput={renderSearchInput}
      setIsPromptEditorOpen={setIsPromptEditorOpen}
      canUseCommunityPrompts={canUseCommunityPrompts}
      openPromptStore={setIsPromptStoreDialogOpen}
      searchText={searchText}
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
      HexagonIcon={HexagonCircleIcon}
      LibraryIcon={PromptLibraryIcon}
      renderButton={renderPromptActionButton}
      toggleFavorite={toggleFavorite}
      getButton={getButton}
      renderEditPromptButton={renderEditPromptButton}
      renderConfirmationButton={renderConfirmationButton}
      renderPromptActions={renderPromptActions}
      setUserPrompts={setStoredUserPrompts}
      scheduleSync={scheduleSync}
      userPrompts={userPrompts}
      PromptStoreDialogView={PromptStoreDialogView}
      isPromptStoreDialogOpen={isPromptStoreDialogOpen}
      localePromptStore={localePromptStore}
    />
  );
}

export const PromptsPageApi = {
  default: PromptsPage,
};
