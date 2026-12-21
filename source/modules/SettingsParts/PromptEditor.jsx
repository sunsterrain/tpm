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
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Field } from "../components/ui/Field.jsx";
import { AddNewPromptDescription } from "../components/common/AddNewPromptDescription.jsx";
import { GrayCaptionBlock } from "../components/common/GrayCaptionBlock.jsx";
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
  let { i18n, _: _10 } = useLingui(),
    value2 = React.useMemo(
      () =>
        Object.fromEntries(
          orgUserGroups.map((orgUserGroup) => [orgUserGroup.id, orgUserGroup]),
        ),
      [orgUserGroups],
    ),
    isMissing = !!promptItem,
    [value3, setValue3] = React.useState(promptItem?.title || ""),
    [value4, setValue4] = React.useState(promptItem?.description || ""),
    [value5, setValue5] = React.useState(promptItem?.prompt || ""),
    [state, setState] = React.useState(error),
    [tags, setTags] = React.useState(promptItem?.tags || EMPTY_TAGS),
    [_, callback] = React.useState(
      showUserGroups && !!(promptItem?.userTags?.length || EMPTY_USER_TAGS),
    ),
    [state2, setState2] = React.useState(
      promptItem?.isExcludedForUserTags || false,
    ),
    [tags2, setTags2] = React.useState(
      promptItem?.userTags?.map((item) => ({
        id: item,
        name:
          value2[item]?.title ||
          _10({
            id: "cMI3m3",
          }),
      })) || EMPTY_USER_TAGS,
    ),
    [state3, setState3] = React.useState(promptItem?.favoritedAt || ""),
    inputRef = React.useRef(null);
  React.useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);
  let handleClick = async () => {
      if (!value3 || !value5) {
        setState(
          _10({
            id: "oE9Wxh",
          }),
        );
        toast.error(
          _10({
            id: "oE9Wxh",
          }),
        );
        return;
      }
      await onAdd({
        title: value3,
        description: value4,
        prompt: value5,
        tags,
        isExcludedForUserTags: state2,
        favoritedAt: state3,
        ...(showUserGroups
          ? {
              userTags: tags2.map((item) => item.id),
            }
          : {}),
      });
      setValue3("");
      setValue4("");
      setValue5("");
      setTags2([]);
      setState2(false);
    },
    handleClick2 = async () => {
      if (!value3 || !value5) {
        setState(
          _10({
            id: "oE9Wxh",
          }),
        );
        toast.error(
          _10({
            id: "oE9Wxh",
          }),
        );
        return;
      }
      onUpdate({
        ...promptItem,
        title: value3,
        description: value4,
        prompt: value5,
        tags,
        syncedAt: null,
        isExcludedForUserTags: state2,
        favoritedAt: state3,
        ...(showUserGroups
          ? {
              userTags: tags2.map((item) => item.id),
            }
          : {}),
      });
    },
    handleKeyDown = (event) => {
      if ("Escape" === event.key) {
        event.preventDefault();
        onCancel?.();
        return;
      }
      if ("Enter" === event.key && event.metaKey) {
        event.preventDefault();
        handleClick2();
        return;
      }
    },
    text = `{{${_10({
      id: "099VRC",
    })}}}`,
    text2 = `{{${_10({
      id: "wWlkWH",
    })}}}`,
    text3 = `{{${_10({
      id: "I8e-C7",
    })}}}`;
  return (
    <div className="@container">
      <div
        data-element-id="prompt-editor-header"
        className={joinClassNames(
          editorHeaderClassName,
          "px-4 sm:px-6 bg-white dark:bg-[--main-dark-color] fixed @[640px]:sticky top-0 z-10 flex w-full items-center justify-between gap-2 @[640px]:gap-5 border-b dark:border-zinc-700 py-3",
        )}
      >
        <Stack layout="column" minZero className="truncate">
          <Stack
            layout="row"
            align="center"
            gap="1"
            fullWidth
            minZero
            className="truncate font-medium dark:text-white"
          >
            <div className="truncate">
              {value3 ||
                _10({
                  id: "_bH4kC",
                })}
            </div>
            {showFavoriteAction ? (
              <Button
                data-element-id="prompt-library-form-favorite-button"
                onClick={() => setState3(!state3)}
                variant="menu"
                rounded="lg"
                padding="iconMd"
                className="md:p-1 md:rounded-md"
                aria-label={_10({
                  id: "6Ki4Pv",
                })}
              >
                {state3 ? (
                  <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
                )}
              </Button>
            ) : null}
          </Stack>
          <Text
            as="span"
            scale="xs"
            layout="row"
            gap="1"
            className="sm:mt-0 -mt-1 text-gray-600 dark:text-gray-400"
          >
            {isMissing ? (
              <ReactJsxRuntime.Fragment>
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <Trans id="Opr5hc" />
              </ReactJsxRuntime.Fragment>
            ) : (
              <ReactJsxRuntime.Fragment>
                <span className="h-2 w-2 rounded-full bg-gray-400" />
                <Trans id="eneWvv" />
              </ReactJsxRuntime.Fragment>
            )}
          </Text>
        </Stack>
        <Stack
          layout="row"
          align="center"
          justify="end"
          textAlign="center"
          className="gap-x-2"
        >
          {isMissing ? (
            <ThemedButton
              data-element-id="update-prompt-button"
              onClick={handleClick2}
              disabled={loading}
            >
              {loading && <LoadingSpinner />}
              <span className="sm:block hidden">
                <Trans id="IUwGEM" />
              </span>
              <Text as="span" block className="sm:hidden">
                <Trans id="tfDRzk" />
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
                <Trans id="OawP82" />
              </span>
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="prompt-library-form-cancel-button"
            onClick={onCancel}
            disabled={loading}
            theme="transparent"
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
        </Stack>
      </div>
      <div
        className={joinClassNames(
          editorContentClassName,
          "px-4 sm:px-6 @[640px]:pt-4 pt-24 grid @[640px]:grid-cols-2 gap-8 pb-10",
        )}
      >
        <Stack layout="column" gap="4">
          <Text
            as="p"
            tone="captionGray"
            scale="sm"
            weight="semibold"
            layout="row"
            gap="2"
            className="cursor-default"
          >
            <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="YChMiU" />
          </Text>
          <Stack space="2">
            <div data-element-id="add-new-prompt-title" className="font-medium">
              <Trans id="MHrjPM" />
              <Text as="span" tone="error" scale="sm">
                *
              </Text>
            </div>
            <Field
              as="input"
              data-element-id="add-new-prompt-title-input"
              ref={inputRef}
              type="text"
              placeholder={_10({
                id: "3jrgtI",
              })}
              value={value3}
              onChange={(event) => setValue3(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              scale="roomy"
              rounded="md"
              layout="animated"
              className="block border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 focus:ring-blue-600 focus:border-blue-600 dark:bg-zinc-700 disabled:opacity-50"
            />
          </Stack>
          <Stack space="2">
            <div>
              <AddNewPromptDescription>
                <Trans id="Nu4oKW" />
              </AddNewPromptDescription>
              <GrayCaptionBlock>
                <Trans id="CfuxA4" />
              </GrayCaptionBlock>
            </div>
            <ReactTextareaAutosizeReactTextareaAutosize
              data-element-id="add-new-prompt-description-input"
              type="text"
              placeholder={_10({
                id: "xVkdoR",
              })}
              value={value4}
              onChange={(event) => setValue4(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
            />
          </Stack>
          <Stack space="2">
            <div>
              <AddNewPromptDescription>
                <Trans id="W9uQXX" />
                <Text as="span" tone="error" scale="sm">
                  *
                </Text>
              </AddNewPromptDescription>
              <GrayCaptionBlock>
                <Trans
                  id="nskWen"
                  values={{
                    field1Variable: text,
                    field2Variable: text2,
                    otherVariable: text3,
                  }}
                  components={{
                    0: (
                      <code className="text-xs bg-gray-200 dark:bg-zinc-900 text-gray-700 dark:text-gray-200" />
                    ),
                    1: (
                      <code className="text-xs bg-gray-200 dark:bg-zinc-900 text-gray-700 dark:text-gray-200" />
                    ),
                    2: (
                      <code className="text-xs bg-gray-200 dark:bg-zinc-900 text-gray-700 dark:text-gray-200" />
                    ),
                  }}
                />
              </GrayCaptionBlock>
            </div>
            <ReactTextareaAutosizeReactTextareaAutosize
              data-element-id="add-new-prompt-input"
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
              minRows={14}
              value={value5}
              onChange={(event) => setValue5(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder={_10({
                id: "ZMHXQC",
              })}
            />
          </Stack>
        </Stack>
        <Stack layout="column" className="gap-y-4">
          <Text
            as="p"
            tone="captionGray"
            scale="sm"
            weight="semibold"
            layout="row"
            gap="2"
            className="cursor-default"
          >
            <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="Ykx85n" />
          </Text>
          <Stack layout="column" gap="4">
            <Stack space="2">
              <div
                data-element-id="add-new-prompt-tags"
                className="font-medium"
              >
                <Trans id="OYHzN1" />
              </div>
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
                <div className="font-medium">
                  <Trans id="2q_Q7x" />
                </div>
                <Field
                  as="select"
                  data-element-id="prompt-library-form-visibility-select"
                  scale="roomy"
                  rounded="md"
                  layout="animated"
                  className="border border-gray-300 focus:ring-blue-600 focus:border-blue-600 dark:bg-zinc-700"
                  value={_ ? (state2 ? "exceptTags" : "onlyTags") : "all"}
                  onChange={(event) => {
                    let value = event.target.value;
                    "exceptTags" === value ? setState2(true) : setState2(false);
                    if ("all" == value) {
                      callback(false);
                      setTags2([]);
                    } else callback(true);
                  }}
                >
                  <option value="all">
                    {_10({
                      id: "tIbOVw",
                    })}
                  </option>
                  <option value="onlyTags">
                    {_10({
                      id: "29GlL_",
                    })}
                  </option>
                  <option value="exceptTags">
                    {_10({
                      id: "wZORIX",
                    })}
                  </option>
                </Field>
              </Stack>
            )}
            {_ && (
              <Stack space="2">
                <div className="font-medium">
                  <Trans id="FLoqsu" />
                </div>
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
                    placeholder={_10({
                      id: "H7uKqh",
                    })}
                  />
                </div>
              </Stack>
            )}
          </Stack>
          <details open={true} className="group no-marker space-y-2">
            <summary
              className={
                "cursor-default w-full rounded-md py-2 flex items-center gap-1 text-base font-medium [&[data-state=open]>svg]:rotate-90 transition-all"
              }
            >
              <ChevronRightIcon className="w-5 h-5 md:w-4 md:h-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:group-open:-rotate-90" />
              <Trans id="x4f8pZ" />
            </summary>
            <div className="ps-5 pe-2">
              <Stack layout="column" className="gap-5">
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
              </Stack>
            </div>
          </details>
        </Stack>
      </div>
    </div>
  );
}
