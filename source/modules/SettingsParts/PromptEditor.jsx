import { MinusIcon } from "../icons/MinusIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import {
  EMPTY_TAGS,
  EMPTY_USER_TAGS,
  PencilSparkleIcon,
  promptEditorExamples,
} from "../Settings.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import TextareaAutosize from "react-textarea-autosize";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { GreenStatusDot } from "../components/common/GreenStatusDot.jsx";
import { GrayStatusDot } from "../components/common/GrayStatusDot.jsx";
import { Field } from "../components/ui/Field.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import "../components/common/GrayCaptionBlock.jsx";
import { InlineCode } from "../components/common/InlineCode.jsx";
import { SpacedDisclosure } from "../components/common/SpacedDisclosure.jsx";
import { CaptionedHeading } from "../components/common/CaptionedHeading.jsx";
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
  const isMissing = !!promptItem;
  const [title, setTitle] = useState(promptItem?.title || "");
  const [description, setDescription] = useState(promptItem?.description || "");
  const [prompt, setPrompt] = useState(promptItem?.prompt || "");
  const [state, setState] = useState(error);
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
      setState(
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
      setState(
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
  const text = `{{${translate({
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
      <div
        data-element-id="prompt-editor-header"
        className={joinClassNames(
          editorHeaderClassName,
          "px-4 sm:px-6 bg-white dark:bg-[--main-dark-color] fixed @[640px]:sticky top-0 z-10 flex w-full items-center justify-between gap-2 @[640px]:gap-5 border-b dark:border-zinc-700 py-3",
        )}
      >
        <Column minZero truncate>
          <Row
            truncate
            minZero
            fullWidth
            gap="1"
            weight="medium"
            className="dark:text-white"
          >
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
                className="md:p-1 md:rounded-md"
                aria-label={translate({
                  id: "6Ki4Pv" /* Favorite */,
                })}
              >
                {favoritedAt ? (
                  <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
                )}
              </IconButton>
            ) : null}
          </Row>
          <InlineRow
            className="sm:mt-0 -mt-1"
            gap="1"
            scale="xs"
            extraClassName="text-gray-600 dark:text-gray-400"
          >
            {isMissing ? (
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
          </InlineRow>
        </Column>
        <Row gapX="2" justify="end" textAlign="center">
          {isMissing ? (
            <ThemedButton
              data-element-id="update-prompt-button"
              onClick={handleClick2}
              disabled={loading}
            >
              {loading && <LoadingSpinner />}
              <Text className="sm:block" hidden>
                <Trans id="IUwGEM" /* Save Changes */ />
              </Text>
              <Text block className="sm:hidden">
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
      </div>
      <Stack
        layout="grid"
        gap="8"
        pb="10"
        px="4"
        pxSm="6"
        className={joinClassNames(
          "@[640px]:pt-4 pt-24 @[640px]:grid-cols-2",
          editorContentClassName,
        )}
      >
        <Column gap="4">
          <Paragraph
            layout="row"
            gap="2"
            scale="sm"
            className="cursor-default"
            tone="captionGray"
            weight="semibold"
          >
            <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="YChMiU" /* Prompt Details */ />
          </Paragraph>
          <Stack space="2">
            <Stack data-element-id="add-new-prompt-title" weight="medium">
              <Trans id="MHrjPM" /* Title */ />
              <Text tone="error" scale="sm">
                *
              </Text>
            </Stack>
            <Field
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
              scale="roomy"
              rounded="md"
              layout="animated"
              className="block border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 focus:ring-blue-600 focus:border-blue-600 dark:bg-zinc-700 disabled:opacity-50"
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
            <TextareaAutosize
              data-element-id="add-new-prompt-description-input"
              type="text"
              placeholder={translate({
                id: "xVkdoR" /* E.g., A list of domain names based on topics */,
              })}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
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
                    field1Variable: text,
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
            <TextareaAutosize
              data-element-id="add-new-prompt-input"
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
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
          <Paragraph
            layout="row"
            gap="2"
            scale="sm"
            className="cursor-default"
            tone="captionGray"
            weight="semibold"
          >
            <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="Ykx85n" /* Settings & Tips */ />
          </Paragraph>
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
                <SelectField
                  data-element-id="prompt-library-form-visibility-select"
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="border border-gray-300 focus:ring-blue-600 focus:border-blue-600 dark:bg-zinc-700"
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
                </SelectField>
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
            <summary
              className={
                "cursor-default w-full rounded-md py-2 flex items-center gap-1 text-base font-medium [&[data-state=open]>svg]:rotate-90 transition-all"
              }
            >
              <ChevronRightIcon className="w-5 h-5 md:w-4 md:h-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:group-open:-rotate-90" />
              <Trans id="x4f8pZ" /* Tips */ />
            </summary>
            <div className="ps-5 pe-2">
              <Column gap="5">
                <Stack space="4">
                  {promptEditorExamples.map((promptEditorExample) => (
                    <details
                      className="group/details no-marker overflow-hidden"
                      key={promptEditorExample.id}
                    >
                      <summary className="rounded-lg transition-colors flex w-full items-center justify-between dark:bg-zinc-700 bg-gray-100 p-3 text-sm font-medium hover:bg-gray-200 cursor-default">
                        {i18n._(promptEditorExample.title)}
                        <PlusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:hidden block transition-all" />
                        <MinusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:block hidden transition-all" />
                      </summary>
                      <ul className="ps-7 pe-3 py-2 list-disc flex flex-col gap-y-2">
                        {promptEditorExample.content.map((item, index) => (
                          <li
                            className="text-sm dark:text-gray-200 text-gray-700 space-y-1.5"
                            key={index}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </Stack>
              </Column>
            </div>
          </SpacedDisclosure>
        </Column>
      </Stack>
    </ContainerBox>
  );
}
