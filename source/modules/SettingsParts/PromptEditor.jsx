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
import { PromptLibraryFormFavoriteButton } from "../components/buttons/PromptLibraryFormFavoriteButton.jsx";
import { Column4, Column4Y } from "../components/layout/Column.jsx";
import { Stack2, Stack4 } from "../components/layout/Stack.jsx";
import { AddNewPromptTitle } from "../components/layout/AddNewPromptTitle.jsx";
import { AddNewPromptTitleInput } from "../components/forms/AddNewPromptTitleInput.jsx";
import { AddNewPromptDescription } from "../components/layout/AddNewPromptDescription.jsx";
import { GrayCaptionBlock } from "../components/text/Muted.jsx";
import { AddNewPromptTags } from "../components/layout/AddNewPromptTags.jsx";
import { PromptLibraryFormVisibilitySelect } from "../components/forms/PromptLibraryFormVisibilitySelect.jsx";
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
      promptItem?.userTags?.map((value) => ({
        id: value,
        name:
          value2[value]?.title ||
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
        <div className="flex flex-col min-w-0 truncate">
          <div className="truncate min-w-0 w-full flex items-center gap-1 font-medium dark:text-white">
            <div className="truncate">
              {value3 ||
                _10({
                  id: "_bH4kC",
                })}
            </div>
            {showFavoriteAction ? (
              <PromptLibraryFormFavoriteButton
                onClick={() => setState3(!state3)}
                aria-label={_10({
                  id: "6Ki4Pv",
                })}
              >
                {state3 ? (
                  <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
                )}
              </PromptLibraryFormFavoriteButton>
            ) : null}
          </div>
          <span className="sm:mt-0 -mt-1 flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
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
          </span>
        </div>
        <div className="flex items-center gap-x-2 justify-end text-center">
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
              <span className="block sm:hidden">
                <Trans id="tfDRzk" />
              </span>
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
        </div>
      </div>
      <div
        className={joinClassNames(
          editorContentClassName,
          "px-4 sm:px-6 @[640px]:pt-4 pt-24 grid @[640px]:grid-cols-2 gap-8 pb-10",
        )}
      >
        <Column4>
          <p className="flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold">
            <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="YChMiU" />
          </p>
          <Stack2>
            <AddNewPromptTitle>
              <Trans id="MHrjPM" />
              <span className="text-red-500 text-sm">*</span>
            </AddNewPromptTitle>
            <AddNewPromptTitleInput
              ref={inputRef}
              type="text"
              placeholder={_10({
                id: "3jrgtI",
              })}
              value={value3}
              onChange={(event) => setValue3(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
          </Stack2>
          <Stack2>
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
          </Stack2>
          <Stack2>
            <div>
              <AddNewPromptDescription>
                <Trans id="W9uQXX" />
                <span className="text-red-500 text-sm">*</span>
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
          </Stack2>
        </Column4>
        <Column4Y>
          <p className="flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold">
            <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="Ykx85n" />
          </p>
          <Column4>
            <Stack2>
              <AddNewPromptTags>
                <Trans id="OYHzN1" />
              </AddNewPromptTags>
              <PromptTagsInput
                data-element-id="prompt-library-form-tags-input"
                tags={tags}
                setTags={setTags}
                allowNew={true}
                suggestions={tagSuggestions}
              />
            </Stack2>
            {showUserGroups && (
              <Stack2>
                <div className="font-medium">
                  <Trans id="2q_Q7x" />
                </div>
                <PromptLibraryFormVisibilitySelect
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
                </PromptLibraryFormVisibilitySelect>
              </Stack2>
            )}
            {_ && (
              <Stack2>
                <div className="font-medium">
                  <Trans id="FLoqsu" />
                </div>
                <div>
                  <PromptTagsInput
                    data-element-id="prompt-library-form-user-groups-input"
                    tags={tags2}
                    setTags={setTags2}
                    allowNew={false}
                    suggestions={orgUserGroups?.map((value) => ({
                      id: value.id,
                      name: value.title,
                    }))}
                    placeholder={_10({
                      id: "H7uKqh",
                    })}
                  />
                </div>
              </Stack2>
            )}
          </Column4>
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
              <div className="flex flex-col gap-5">
                <Stack4>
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
                </Stack4>
              </div>
            </div>
          </details>
        </Column4Y>
      </div>
    </div>
  );
}
