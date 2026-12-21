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
  let { i18n, _: Y } = useLingui(),
    P = React.useMemo(
      () => Object.fromEntries(orgUserGroups.map((e) => [e.id, e])),
      [orgUserGroups],
    ),
    E = !!promptItem,
    [O, L] = React.useState(promptItem?.title || ""),
    [z, W] = React.useState(promptItem?.description || ""),
    [F, B] = React.useState(promptItem?.prompt || ""),
    [G, H] = React.useState(error),
    [tags, setTags] = React.useState(promptItem?.tags || EMPTY_TAGS),
    [_, K] = React.useState(
      showUserGroups && !!(promptItem?.userTags?.length || EMPTY_USER_TAGS),
    ),
    [V, J] = React.useState(promptItem?.isExcludedForUserTags || false),
    [tags2, setTags2] = React.useState(
      promptItem?.userTags?.map((e) => ({
        id: e,
        name:
          P[e]?.title ||
          Y({
            id: "cMI3m3",
          }),
      })) || EMPTY_USER_TAGS,
    ),
    [Z, $] = React.useState(promptItem?.favoritedAt || ""),
    inputRef = React.useRef(null);
  React.useEffect(() => {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, []);
  let et = async () => {
      if (!O || !F) {
        H(
          Y({
            id: "oE9Wxh",
          }),
        );
        toast.error(
          Y({
            id: "oE9Wxh",
          }),
        );
        return;
      }
      await onAdd({
        title: O,
        description: z,
        prompt: F,
        tags,
        isExcludedForUserTags: V,
        favoritedAt: Z,
        ...(showUserGroups
          ? {
              userTags: tags2.map((e) => e.id),
            }
          : {}),
      });
      L("");
      W("");
      B("");
      setTags2([]);
      J(false);
    },
    ea = async () => {
      if (!O || !F) {
        H(
          Y({
            id: "oE9Wxh",
          }),
        );
        toast.error(
          Y({
            id: "oE9Wxh",
          }),
        );
        return;
      }
      onUpdate({
        ...promptItem,
        title: O,
        description: z,
        prompt: F,
        tags,
        syncedAt: null,
        isExcludedForUserTags: V,
        favoritedAt: Z,
        ...(showUserGroups
          ? {
              userTags: tags2.map((e) => e.id),
            }
          : {}),
      });
    },
    ei = (e) => {
      if ("Escape" === e.key) {
        e.preventDefault();
        onCancel?.();
        return;
      }
      if ("Enter" === e.key && e.metaKey) {
        e.preventDefault();
        ea();
        return;
      }
    },
    eo = `{{${Y({
      id: "099VRC",
    })}}}`,
    es = `{{${Y({
      id: "wWlkWH",
    })}}}`,
    en = `{{${Y({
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
              {O ||
                Y({
                  id: "_bH4kC",
                })}
            </div>
            {showFavoriteAction ? (
              <button
                data-element-id="prompt-library-form-favorite-button"
                onClick={() => $(!Z)}
                className="p-2 md:p-1 rounded-lg md:rounded-md dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25"
                aria-label={Y({
                  id: "6Ki4Pv",
                })}
              >
                {Z ? (
                  <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" />
                ) : (
                  <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
                )}
              </button>
            ) : null}
          </div>
          <span className="sm:mt-0 -mt-1 flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
            {E ? (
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
          {E ? (
            <ThemedButton
              data-element-id="update-prompt-button"
              onClick={ea}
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
              onClick={et}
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
        <div className="flex flex-col gap-4">
          <p className="flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold">
            <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="YChMiU" />
          </p>
          <div className="space-y-2">
            <div data-element-id="add-new-prompt-title" className="font-medium">
              <Trans id="MHrjPM" />
              <span className="text-red-500 text-sm">*</span>
            </div>
            <input
              data-element-id="add-new-prompt-title-input"
              ref={inputRef}
              type="text"
              placeholder={Y({
                id: "3jrgtI",
              })}
              value={O}
              onChange={(e) => L(e.target.value)}
              onKeyDown={ei}
              disabled={loading}
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
            />
          </div>
          <div className="space-y-2">
            <div>
              <div
                data-element-id="add-new-prompt-description"
                className="font-medium"
              >
                <Trans id="Nu4oKW" />
              </div>
              <div className="text-xs text-gray-500">
                <Trans id="CfuxA4" />
              </div>
            </div>
            <ReactTextareaAutosizeReactTextareaAutosize
              data-element-id="add-new-prompt-description-input"
              type="text"
              placeholder={Y({
                id: "xVkdoR",
              })}
              value={z}
              onChange={(e) => W(e.target.value)}
              onKeyDown={ei}
              disabled={loading}
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
            />
          </div>
          <div className="space-y-2">
            <div>
              <div
                data-element-id="add-new-prompt-description"
                className="font-medium"
              >
                <Trans id="W9uQXX" />
                <span className="text-red-500 text-sm">*</span>
              </div>
              <div className="text-xs text-gray-500">
                <Trans
                  id="nskWen"
                  values={{
                    field1Variable: eo,
                    field2Variable: es,
                    otherVariable: en,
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
              </div>
            </div>
            <ReactTextareaAutosizeReactTextareaAutosize
              data-element-id="add-new-prompt-input"
              className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-600 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700 disabled:opacity-50"
              minRows={14}
              value={F}
              onChange={(e) => B(e.target.value)}
              onKeyDown={ei}
              disabled={loading}
              placeholder={Y({
                id: "ZMHXQC",
              })}
            />
          </div>
        </div>
        <div className="flex flex-col gap-y-4">
          <p className="flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold">
            <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" />
            <Trans id="Ykx85n" />
          </p>
          <div className="flex flex-col gap-4">
            <div className="space-y-2">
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
            </div>
            {showUserGroups && (
              <div className="space-y-2">
                <div className="font-medium">
                  <Trans id="2q_Q7x" />
                </div>
                <select
                  data-element-id="prompt-library-form-visibility-select"
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-600 focus:border-blue-600 transition duration-150 ease-in-out dark:bg-zinc-700"
                  value={_ ? (V ? "exceptTags" : "onlyTags") : "all"}
                  onChange={(e) => {
                    let value = e.target.value;
                    "exceptTags" === value ? J(true) : J(false);
                    if ("all" == value) {
                      K(false);
                      setTags2([]);
                    } else K(true);
                  }}
                >
                  <option value="all">
                    {Y({
                      id: "tIbOVw",
                    })}
                  </option>
                  <option value="onlyTags">
                    {Y({
                      id: "29GlL_",
                    })}
                  </option>
                  <option value="exceptTags">
                    {Y({
                      id: "wZORIX",
                    })}
                  </option>
                </select>
              </div>
            )}
            {_ && (
              <div className="space-y-2">
                <div className="font-medium">
                  <Trans id="FLoqsu" />
                </div>
                <div>
                  <PromptTagsInput
                    data-element-id="prompt-library-form-user-groups-input"
                    tags={tags2}
                    setTags={setTags2}
                    allowNew={false}
                    suggestions={orgUserGroups?.map((e) => ({
                      id: e.id,
                      name: e.title,
                    }))}
                    placeholder={Y({
                      id: "H7uKqh",
                    })}
                  />
                </div>
              </div>
            )}
          </div>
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
                <div className="space-y-4">
                  {promptEditorExamples.map((e) => (
                    <details
                      className="group/details no-marker overflow-hidden"
                      key={e.id}
                    >
                      <summary className="rounded-lg transition-colors flex w-full items-center justify-between dark:bg-zinc-700 bg-gray-100 p-3 text-sm font-medium hover:bg-gray-200 cursor-default">
                        {i18n._(e.title)}
                        <PlusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:hidden block transition-all" />
                        <MinusIcon className="w-5 h-5 md:w-4 md:h-4 group-open/details:block hidden transition-all" />
                      </summary>
                      <ul className="ps-7 pe-3 py-2 list-disc flex flex-col gap-y-2">
                        {e.content.map((e, a) => (
                          <li
                            className="text-sm dark:text-gray-200 text-gray-700 space-y-1.5"
                            key={a}
                          >
                            {e}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
