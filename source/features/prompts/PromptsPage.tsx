import type { ReactNode } from "react";
import { PromptLibrary } from "./PromptLibrary.tsx";
import { useLingui } from "@lingui/react";
import { i18n as sharedI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useOrganizationUsageMetrics } from "../account/useOrganizationUsageMetrics.ts";
import { useStoredUserPrompts } from "../../services/sync/SyncResponseParser.ts";
import { v4 as uuidv4 } from "uuid";
import {
  usePromptSettings,
  useDeletedPromptIDs,
  usePromptLibrarySortBy,
  usePromptListLayout,
} from "./promptPreferences.ts";
import { getLocalePromptStore } from "./promptsPageHelpers.ts";
import type { Prompt } from "../../shared/types";

interface PromptsPageProps {
  usePrompt?: (prompt: Prompt) => void;
  orgPrompts?: Prompt[];
  canUseCommunityPrompts?: boolean;
}

function PromptsPage({ usePrompt, orgPrompts, canUseCommunityPrompts }: PromptsPageProps) {
  const { scheduleSync } = useSession();
  const organizationUsageMetrics: any = useOrganizationUsageMetrics();
  const [userPrompts, setStoredUserPrompts] = useStoredUserPrompts(null) as readonly [
    any[] | null,
    (next: any) => Promise<void>,
  ];
  const [promptItem, setPromptItem] = useState<Prompt | null>(null);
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
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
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
  const toggleFavorite = (promptToToggle: any) => {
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
        userPrompts!.map((userPrompt) => {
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
    const tagsByID = new Map();
    allPrompts.forEach(({ tags }) => {
      if (tags) {
        tags.forEach((tag: any) => {
          if (!tagsByID.has(tag.id)) {
            tagsByID.set(tag.id, tag);
          }
        });
      }
    });
    return Array.from(tagsByID.values());
  }, [allPrompts]);
  const taggedPrompts = useMemo(
    () =>
      selectedTags.length === 0
        ? allPrompts
        : allPrompts.filter((item) =>
            item.tags?.some((tag: any) =>
              selectedTags.find((selectedTag: any) => selectedTag.id === tag.id),
            ),
          ),
    [allPrompts, selectedTags],
  );
  const hasSystemPromptsForOnlyMembers = useMemo(
    () => !!chatFeatures?.systemPromptsForOnlyMembers,
    [chatFeatures?.systemPromptsForOnlyMembers],
  );
  const applyPrompt = (prompt: Prompt) => {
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
        userPrompts!.map((userPrompt) => {
          if (userPrompt.id === prompt.id) {
            userPrompt.lastUsedAt = Date.now();
          }
          return userPrompt;
        }),
      );
    }
    usePrompt!(prompt);
    if (prompt.isOrgPrompt) {
      organizationUsageMetrics({
        promptID: prompt.id,
      });
    }
  };
  const duplicatePrompt = (promptToCopy: { title: ReactNode }) => {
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
    setStoredUserPrompts([...userPrompts!, copiedPrompt]);
    scheduleSync();
  };
  const deletePrompt = (prompt: Prompt) => {
    setStoredUserPrompts(userPrompts!.filter((userPrompt) => userPrompt.id !== prompt.id));
    setDeletedPromptIDs((previousDeletedPromptIDs: string[]) => [
      ...previousDeletedPromptIDs,
      prompt.id,
    ]);
  };
  return (
    <PromptLibrary
      promptItem={promptItem}
      isPromptEditorOpen={isPromptEditorOpen}
      showPrompts={showPrompts}
      allPrompts={allPrompts}
      setSearchText={setSearchText}
      setIsPromptEditorOpen={setIsPromptEditorOpen}
      canUseCommunityPrompts={canUseCommunityPrompts}
      openPromptStore={setIsPromptStoreDialogOpen}
      searchText={searchText}
      tagSuggestions={tagSuggestions}
      setSelectedTags={setSelectedTags}
      selectedTags={selectedTags}
      promptLibrarySortBy={promptLibrarySortBy}
      setPromptLibrarySortBy={setPromptLibrarySortBy}
      setPromptListLayout={setPromptListLayout}
      promptListLayout={promptListLayout}
      hasSystemPromptsForOnlyMembers={hasSystemPromptsForOnlyMembers}
      user={user}
      taggedPrompts={taggedPrompts}
      setPromptItem={setPromptItem}
      i18n={i18n}
      toggleFavorite={toggleFavorite}
      applyPrompt={applyPrompt}
      duplicatePrompt={duplicatePrompt}
      deletePrompt={deletePrompt}
      setUserPrompts={setStoredUserPrompts}
      scheduleSync={scheduleSync}
      userPrompts={userPrompts}
      isPromptStoreDialogOpen={isPromptStoreDialogOpen}
      localePromptStore={localePromptStore}
    />
  );
}

export const PromptsPageApi = {
  default: PromptsPage,
};
