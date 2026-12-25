import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { promptEditorExamples } from "./promptLibraryExamples.jsx";
import { EMPTY_TAGS, EMPTY_USER_TAGS } from "./settingsHelpers.js";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { PlusIcon } from "../../services/storage/ChatStorage.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { GreenStatusDot } from "../../shared/ui/common/GreenStatusDot.jsx";
import { GrayStatusDot } from "../../shared/ui/common/GrayStatusDot.jsx";
import { InlineCode } from "../../shared/ui/common/InlineCode.jsx";
import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.jsx";
import { CaptionedHeading } from "../../shared/ui/common/CaptionedHeading.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { PromptGroupCaption } from "../../shared/ui/text/PromptGroupCaption.jsx";
import { PromptTextArea } from "../../shared/ui/fields/PromptTextArea.jsx";
import {
  AddNewPromptTitle,
  InUseRow,
  PromptDetailsChevron,
  PromptDetailsSection,
  PromptEditorHeader,
  PromptExampleCloseIcon,
  PromptExampleList,
  PromptExampleOpenIcon,
  PromptExampleSummary,
  PromptLibraryFormVisibilitySelect,
  PromptSettingsIcon,
  PromptStarredIcon,
  PromptTitleRow,
  PromptUnstarredIcon,
  TipsSummary,
} from "./PromptFormElements.jsx";
import { PromptEditIcon } from "./PromptEditorElements.jsx";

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
    () =>
      Object.fromEntries(
        orgUserGroups.map((orgUserGroup) => [orgUserGroup.id, orgUserGroup]),
      ),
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
  const [tags2, setTags2] = useState(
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
  const handleClick = async () => {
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
            userTags: tags2.map((tag) => tag.id),
          }
        : {}),
    });
    setTitle("");
    setDescription("");
    setPrompt("");
    setTags2([]);
    setIsExcludedForUserTags(false);
  };
  const handleClick2 = async () => {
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
            userTags: tags2.map((tag) => tag.id),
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
      handleClick2();
    }
  };
  const field1Variable = `{{${translate({
    id: "099VRC" /* field 1 */,
  })}}}`;
  const field2Variable = `{{${translate({
    id: "wWlkWH" /* field 2 */,
  })}}}`;
  const otherVariable = `{{${translate({
    id: "I8e-C7" /* or anything */,
  })}}}`;
  return (
    <ContainerBox>
      <PromptEditorHeader
        data-element-id="prompt-editor-header"
        className={joinClassNames(
          "@[640px]:sticky @[640px]:gap-5 dark:border-zinc-700",
          editorHeaderClassName,
        )}
      >
        <Column minZero truncate>
          <PromptTitleRow>
            <Stack truncate>
              {title ||
                translate({
                  id: "_bH4kC" /* My Prompt */,
                })}
            </Stack>
            {showFavoriteAction ? (
              <IconButton
                data-element-id="prompt-library-form-favorite-button"
                onClick={() => setFavoritedAt(!favoritedAt)}
                variant="menu"
                rounded="lg"
                compactFrom="medium"
                aria-label={translate({
                  id: "6Ki4Pv" /* Favorite */,
                })}
              >
                {favoritedAt ? <PromptStarredIcon /> : <PromptUnstarredIcon />}
              </IconButton>
            ) : null}
          </PromptTitleRow>
          <InUseRow>
            {hasPromptItem ? (
              <>
                <GreenStatusDot />
                <Trans id="Opr5hc" /* In-use */ />
              </>
            ) : (
              <>
                <GrayStatusDot />
                <Trans id="eneWvv" /* Draft */ />
              </>
            )}
          </InUseRow>
        </Column>
        <Row gapX="2" justify="end" textAlign="center">
          {hasPromptItem ? (
            <ThemedButton
              data-element-id="update-prompt-button"
              onClick={handleClick2}
              disabled={loading}
            >
              {loading && <LoadingSpinner />}
              <Text from="small" hidden>
                <Trans id="IUwGEM" /* Save Changes */ />
              </Text>
              <Text block from="onlyPhone">
                <Trans id="tfDRzk" /* Save */ />
              </Text>
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="add-new-prompt-button"
              disabled={loading}
              onClick={handleClick}
            >
              {loading ? <LoadingSpinner /> : <PlusIcon className="w-4 h-4" />}
              <span>
                <Trans id="OawP82" /* Add prompt */ />
              </span>
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="prompt-library-form-cancel-button"
            onClick={onCancel}
            disabled={loading}
            theme="transparent"
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
        </Row>
      </PromptEditorHeader>
      <PromptDetailsSection
        className={joinClassNames(
          "@[640px]:pt-4 pt-24 @[640px]:grid-cols-2",
          editorContentClassName,
        )}
      >
        <Column gap="4">
          <PromptGroupCaption>
            <PromptEditIcon />
            <Trans id="YChMiU" /* Prompt Details */ />
          </PromptGroupCaption>
          <Stack space="2">
            <Stack data-element-id="add-new-prompt-title" weight="medium">
              <Trans id="MHrjPM" /* Title */ />
              <Text tone="error" scale="sm">
                *
              </Text>
            </Stack>
            <AddNewPromptTitle
              data-element-id="add-new-prompt-title-input"
              ref={inputRef}
              type="text"
              placeholder={translate({
                id: "3jrgtI" /* Prompt Title (e.g., 'Domain Names Inspirations') */,
              })}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
          </Stack>
          <Stack space="2">
            <CaptionedHeading
              data-element-id="add-new-prompt-description"
              title={<Trans id="Nu4oKW" /* Description */ />}
              caption={
                <Trans
                  id="CfuxA4" /* Describe what the prompt does for the user. */
                />
              }
            />
            <PromptTextArea
              data-element-id="add-new-prompt-description-input"
              type="text"
              placeholder={translate({
                id: "xVkdoR" /* E.g., A list of domain names based on topics */,
              })}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
          </Stack>
          <Stack space="2">
            <CaptionedHeading
              data-element-id="add-new-prompt-description"
              title={
                <>
                  <Trans id="W9uQXX" /* Prompt */ />
                  <Text tone="error" scale="sm">
                    *
                  </Text>
                </>
              }
              caption={
                <Trans
                  id="nskWen"
                  /* Use <0>{field1Variable}</0> <1>{field2Variable}</1> <2>{otherVariable}</2> to indicate the... */ values={{
                    field1Variable,
                    field2Variable,
                    otherVariable,
                  }}
                  components={{
                    0: <InlineCode />,
                    1: <InlineCode />,
                    2: <InlineCode />,
                  }}
                />
              }
            />
            <PromptTextArea
              data-element-id="add-new-prompt-input"
              minRows={14}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder={translate({
                id: "ZMHXQC" /* Enter your prompt here... */,
              })}
            />
          </Stack>
        </Column>
        <Column gapY="4">
          <PromptGroupCaption>
            <PromptSettingsIcon />
            <Trans id="Ykx85n" /* Settings & Tips */ />
          </PromptGroupCaption>
          <Column gap="4">
            <Stack space="2">
              <Stack data-element-id="add-new-prompt-tags" weight="medium">
                <Trans id="OYHzN1" /* Tags */ />
              </Stack>
              <PromptTagsInput
                data-element-id="prompt-library-form-tags-input"
                tags={tags}
                setTags={setTags}
                allowNew={true}
                suggestions={tagSuggestions}
              />
            </Stack>
            {showUserGroups && (
              <Stack space="2">
                <Stack weight="medium">
                  <Trans id="2q_Q7x" /* Visibility */ />
                </Stack>
                <PromptLibraryFormVisibilitySelect
                  data-element-id="prompt-library-form-visibility-select"
                  value={
                    isLimitedToGroups
                      ? isExcludedForUserTags
                        ? "exceptTags"
                        : "onlyTags"
                      : "all"
                  }
                  onChange={(event) => {
                    const inputValue = event.target.value;
                    if (inputValue === "exceptTags") {
                      setIsExcludedForUserTags(true);
                    } else {
                      setIsExcludedForUserTags(false);
                    }
                    if (inputValue == "all") {
                      setIsLimitedToGroups(false);
                      setTags2([]);
                    } else setIsLimitedToGroups(true);
                  }}
                >
                  <option value="all">
                    {translate({
                      id: "tIbOVw" /* Visible to all users */,
                    })}
                  </option>
                  <option value="onlyTags">
                    {translate({
                      id: "29GlL_" /* Visible only to users in specific groups */,
                    })}
                  </option>
                  <option value="exceptTags">
                    {translate({
                      id: "wZORIX" /* Visible to all users except users from specific groups */,
                    })}
                  </option>
                </PromptLibraryFormVisibilitySelect>
              </Stack>
            )}
            {isLimitedToGroups && (
              <Stack space="2">
                <Stack weight="medium">
                  <Trans id="FLoqsu" /* User Groups */ />
                </Stack>
                <div>
                  <PromptTagsInput
                    data-element-id="prompt-library-form-user-groups-input"
                    tags={tags2}
                    setTags={setTags2}
                    allowNew={false}
                    suggestions={orgUserGroups?.map((orgUserGroup) => ({
                      id: orgUserGroup.id,
                      name: orgUserGroup.title,
                    }))}
                    placeholder={translate({
                      id: "H7uKqh" /* Select groups */,
                    })}
                  />
                </div>
              </Stack>
            )}
          </Column>
          <SpacedDisclosure open={true}>
            <TipsSummary>
              <PromptDetailsChevron />
              <Trans id="x4f8pZ" /* Tips */ />
            </TipsSummary>
            <Box ps="5" pe="2">
              <Column gap="5">
                <Stack space="4">
                  {promptEditorExamples.map((promptEditorExample) => (
                    <details
                      className="group/details no-marker overflow-hidden"
                      key={promptEditorExample.id}
                    >
                      <PromptExampleSummary>
                        {i18n._(promptEditorExample.title)}
                        <PromptExampleOpenIcon />
                        <PromptExampleCloseIcon />
                      </PromptExampleSummary>
                      <PromptExampleList>
                        {promptEditorExample.content.map((item, index) => (
                          <li
                            className="text-sm dark:text-gray-200 text-gray-700 space-y-1.5"
                            key={index}
                          >
                            {item}
                          </li>
                        ))}
                      </PromptExampleList>
                    </details>
                  ))}
                </Stack>
              </Column>
            </Box>
          </SpacedDisclosure>
        </Column>
      </PromptDetailsSection>
    </ContainerBox>
  );
}
