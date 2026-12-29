import type { Dispatch, SetStateAction } from "react";
import { PromptEditorTitleBar } from "./PromptEditorTitleBar.tsx";
import { PromptDetailsFields } from "./PromptDetailsFields.tsx";
import { PromptOrganizationFields } from "./PromptOrganizationFields.tsx";

import { EMPTY_TAGS, EMPTY_USER_TAGS } from "./promptsPageHelpers.ts";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";

import { PromptDetailsSection } from "./PromptFormElements.tsx";
import type { KeyboardEvent } from "react";

interface PromptEditorProps {
  promptItem: Record<string, any> | null | undefined;
  onAdd: (...args: any[]) => void;
  onUpdate: (changes: Record<string, any>) => void;
  onCancel: () => void;
  loading?: boolean;
  error?: any;
  tagSuggestions: { id: string; name: string }[];
  showUserGroups?: boolean;
  orgUserGroups?: any[];
  editorContentClassName?: string;
  editorHeaderClassName?: string | number | boolean;
  showFavoriteAction?: boolean;
  isPromptEditorOpen?: boolean;
  setIsPromptEditorOpen?: Dispatch<SetStateAction<boolean>>;
}

export function PromptEditor({
  promptItem,
  onAdd,
  onUpdate,
  onCancel,
  loading,
  error,
  tagSuggestions,
  showUserGroups = false,
  orgUserGroups = [],
  editorContentClassName,
  editorHeaderClassName,
  showFavoriteAction = true,
}: PromptEditorProps) {
  const { i18n, _: translate } = useLingui();
  const userGroupsByID = useMemo(
    () => Object.fromEntries(orgUserGroups.map((orgUserGroup) => [orgUserGroup.id, orgUserGroup])),
    [orgUserGroups],
  );
  const hasPromptItem = !!promptItem;
  const [title, setTitle] = useState(promptItem?.title || "");
  const [description, setDescription] = useState(promptItem?.description || "");
  const [prompt, setPrompt] = useState(promptItem?.prompt || "");
  const [errorMessage, setErrorMessage] = useState(error);
  const [tags, setTags] = useState(promptItem?.tags || EMPTY_TAGS);
  const [isLimitedToGroups, setIsLimitedToGroups] = useState(
    showUserGroups && !!(promptItem?.userTags?.length || EMPTY_USER_TAGS),
  );
  const [isExcludedForUserTags, setIsExcludedForUserTags] = useState(
    promptItem?.isExcludedForUserTags || false,
  );
  const [draftTags, setDraftTags] = useState(
    promptItem?.userTags?.map((userTag: any) => ({
      id: userTag,
      name:
        userGroupsByID[userTag]?.title ||
        translate({
          id: "cMI3m3" /* (Deleted Group) */,
        }),
    })) || EMPTY_USER_TAGS,
  );
  const [favoritedAt, setFavoritedAt] = useState(promptItem?.favoritedAt || "");
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);
  const submitPrompt = async () => {
    if (!title || !prompt) {
      setErrorMessage(
        translate({
          id: "oE9Wxh" /* Title and prompt cannot be empty! */,
        }),
      );
      toast.error(
        translate({
          id: "oE9Wxh" /* Title and prompt cannot be empty! */,
        }),
      );
      return;
    }
    await onAdd({
      title,
      description,
      prompt,
      tags,
      isExcludedForUserTags,
      favoritedAt,
      ...(showUserGroups
        ? {
            userTags: draftTags.map((tag: any) => tag.id),
          }
        : {}),
    });
    setTitle("");
    setDescription("");
    setPrompt("");
    setDraftTags([]);
    setIsExcludedForUserTags(false);
  };
  const savePrompt = async () => {
    if (!title || !prompt) {
      setErrorMessage(
        translate({
          id: "oE9Wxh" /* Title and prompt cannot be empty! */,
        }),
      );
      toast.error(
        translate({
          id: "oE9Wxh" /* Title and prompt cannot be empty! */,
        }),
      );
      return;
    }
    onUpdate({
      ...promptItem,
      title,
      description,
      prompt,
      tags,
      syncedAt: null,
      isExcludedForUserTags,
      favoritedAt,
      ...(showUserGroups
        ? {
            userTags: draftTags.map((tag: any) => tag.id),
          }
        : {}),
    });
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement> | KeyboardEvent<any>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onCancel?.();
      return;
    }
    if (event.key === "Enter" && event.metaKey) {
      event.preventDefault();
      savePrompt();
    }
  };
  const firstExampleVariable = `{{${translate({
    id: "099VRC" /* field 1 */,
  })}}}`;
  const secondExampleVariable = `{{${translate({
    id: "wWlkWH" /* field 2 */,
  })}}}`;
  const customExampleVariable = `{{${translate({
    id: "I8e-C7" /* or anything */,
  })}}}`;
  return (
    <ContainerBox>
      <PromptEditorTitleBar
        editorHeaderClassName={editorHeaderClassName}
        title={title}
        showFavoriteAction={showFavoriteAction}
        setFavoritedAt={setFavoritedAt}
        favoritedAt={favoritedAt}
        hasPromptItem={hasPromptItem}
        savePrompt={savePrompt}
        loading={loading}
        submitPrompt={submitPrompt}
        onCancel={onCancel}
      />
      <PromptDetailsSection
        pt="24"
        columnsAt640="2"
        className={joinClassNames("@[640px]:pt-4", editorContentClassName)}
      >
        <PromptDetailsFields
          inputRef={inputRef}
          title={title}
          setTitle={setTitle}
          handleKeyDown={handleKeyDown}
          loading={loading}
          description={description}
          setDescription={setDescription}
          firstExampleVariable={firstExampleVariable}
          secondExampleVariable={secondExampleVariable}
          customExampleVariable={customExampleVariable}
          prompt={prompt}
          setPrompt={setPrompt}
        />
        <PromptOrganizationFields
          tags={tags}
          setTags={setTags}
          tagSuggestions={tagSuggestions}
          showUserGroups={showUserGroups}
          isLimitedToGroups={isLimitedToGroups}
          isExcludedForUserTags={isExcludedForUserTags}
          setIsExcludedForUserTags={setIsExcludedForUserTags}
          setIsLimitedToGroups={setIsLimitedToGroups}
          setDraftTags={setDraftTags}
          draftTags={draftTags}
          orgUserGroups={orgUserGroups}
        />
      </PromptDetailsSection>
    </ContainerBox>
  );
}
