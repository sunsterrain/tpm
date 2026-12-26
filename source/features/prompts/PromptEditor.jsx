import { PromptEditorTitleBar } from "./PromptEditorTitleBar.jsx";
import { PromptDetailsFields } from "./PromptDetailsFields.jsx";
import { PromptOrganizationFields } from "./PromptOrganizationFields.jsx";

import { EMPTY_TAGS, EMPTY_USER_TAGS } from "./promptsPageHelpers.ts";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";

import { PromptDetailsSection } from "./PromptFormElements.jsx";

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
}) {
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
    promptItem?.userTags?.map((userTag) => ({
      id: userTag,
      name:
        userGroupsByID[userTag]?.title ||
        translate({
          id: "cMI3m3" /* (Deleted Group) */,
        }),
    })) || EMPTY_USER_TAGS,
  );
  const [favoritedAt, setFavoritedAt] = useState(promptItem?.favoritedAt || "");
  const inputRef = useRef(null);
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
            userTags: draftTags.map((tag) => tag.id),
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
            userTags: draftTags.map((tag) => tag.id),
          }
        : {}),
    });
  };
  const handleKeyDown = (event) => {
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
        className={joinClassNames(
          "@[640px]:pt-4 pt-24 @[640px]:grid-cols-2",
          editorContentClassName,
        )}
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
