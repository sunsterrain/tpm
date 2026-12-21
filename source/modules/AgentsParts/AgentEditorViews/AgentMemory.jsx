import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PlusIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../../ChatUtilities.jsx";
import { AttachmentAndImageViewer } from "../../chat/AttachmentAndImageViewer.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.jsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function renderAgentMemory({
  showMemorySection,
  se,
  D,
  enabled6,
  t3,
  setEnabled6,
  showMemoryDisabledWarning,
  tW,
  es,
  showOrgUserVisibilityLabel,
  eb,
  enabled2,
  shouldSyncTrainingFiles,
  t1,
  ei,
  tG,
  knowledgeBaseTags,
  showKnowledgeBaseSection,
  tg,
  tf,
  setTags2,
  tags2,
  showDynamicContextSection,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isUpdating,
  isOrgAdmin,
  J,
  Z,
  en,
  tZ,
}) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-2 text-sm cursor-default text-gray-500 font-semibold">
        <Trans id="Ev5qq2" />
      </p>
      {showMemorySection
        ? se({
            sectionCode: "memory",
            title: D({
              id: "v8o-Rn",
            }),
            indicator: () => {
              if (enabled6)
                return t3(
                  D({
                    id: "Z5HWHd",
                  }),
                );
            },
            children: (
              <div className="space-y-3">
                <LabeledToggleSwitch
                  data-element-id="agents-editor-memory-checkbox"
                  className="text-gray-200"
                  label={D({
                    id: "E-mN6o",
                  })}
                  description={D({
                    id: "wuBXUn",
                  })}
                  enabled={enabled6}
                  setEnabled={setEnabled6}
                />
                {showMemoryDisabledWarning ? (
                  <div className="rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400">
                    <Trans id="WPsZPS" />
                  </div>
                ) : null}
              </div>
            ),
          })
        : null}
      {tW
        ? se({
            sectionCode: "training-files",
            title: D({
              id: "cy9hKy",
            }),
            indicator: () => {
              if (es?.length > 0) return t3(es.length);
            },
            children: (
              <div>
                <div className="text-xs text-gray-500">
                  <Trans id="-H4f9W" />{" "}
                </div>
                {showOrgUserVisibilityLabel ? (
                  <div className="text-xs text-orange-500">
                    <Trans id="QOj7An" />
                  </div>
                ) : null}
                {eb && enabled2 ? null : (
                  <div className="text-xs text-red-500 my-2">
                    <Trans id="9MA8Qv" />
                  </div>
                )}
                <div className="flex justify-between text-start mt-2">
                  <TrainingDataFileUploader
                    forceUploadFile={shouldSyncTrainingFiles}
                    storeAsMemoryBlob={!shouldSyncTrainingFiles}
                    disabled={!eb || !enabled2}
                    onAttachmentsParsed={(e) => {
                      es.reduce(
                        (e, t) => e + t.metadata?.estimatedTokens || 0,
                        0,
                      ) +
                        e.reduce(
                          (e, t) => e + t.metadata?.estimatedTokens || 0,
                          0,
                        ) >
                      t1
                        ? toast.error(
                            D({
                              id: "vhyRqG",
                            }),
                          )
                        : ei((t) => [
                            ...t,
                            ...e.map((e) => ({
                              id: uuidv4(),
                              ...e,
                            })),
                          ]);
                    }}
                  />
                  {es.length > 1 && (
                    <ConfirmationButton
                      data-element-id="agents-editor-training-files-clear-button"
                      className="text-red-500 font-semibold hover:underline"
                      onConfirmed={() => {
                        ei([]);
                        tG(es);
                      }}
                    >
                      <Trans id="yYxB17" />
                    </ConfirmationButton>
                  )}
                </div>
                {es.length > 0 ? (
                  <div className="flex items-center justify-start gap-2 flex-wrap mt-2">
                    {es.map((e, t) => (
                      <AttachmentAndImageViewer
                        attachmentFile={e}
                        showDownload={true}
                        onRemove={() => {
                          ei((e) => e.filter((e, s) => s !== t));
                          tG([e]);
                        }}
                        key={e.id}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ),
          })
        : null}
      {knowledgeBaseTags && showKnowledgeBaseSection
        ? se({
            sectionCode: "knowledge-base-access",
            title: D({
              id: "P0InwF",
            }),
            indicator: () =>
              t3(
                "NONE" === tg
                  ? D({
                      id: "oPoLg-",
                    })
                  : "WITH_TAGS" === tg
                    ? D({
                        id: "7M6lLY",
                      })
                    : "ALL" === tg || void 0 === tg
                      ? D({
                          id: "y24CQi",
                        })
                      : "?",
              ),
            children: (
              <div className="space-y-5">
                <select
                  data-element-id="agents-editor-training-data-access-select"
                  className="w-full border border-gray-300 rounded-md py-2 ps-3 pe-10 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                  value={void 0 === tg ? "ALL" : tg}
                  onChange={(e) => {
                    tf(e.target.value);
                    e.target.value !== TRAINING_DATA_ACCESSIBILITY.WITH_TAGS &&
                      setTags2([]);
                  }}
                >
                  <option value={TRAINING_DATA_ACCESSIBILITY.NONE}>
                    <Trans id="F4BUzD" />
                  </option>
                  <option value={TRAINING_DATA_ACCESSIBILITY.ALL}>
                    <Trans id="u6njmO" />
                  </option>
                  <option value={TRAINING_DATA_ACCESSIBILITY.WITH_TAGS}>
                    <Trans id="TnJB0v" />
                  </option>
                </select>
                {tg === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <div className="space-y-3">
                    <div className="font-semibold">
                      <Trans id="eS4XLX" />
                    </div>
                    <div>
                      <PromptTagsInput
                        data-element-id="agents-editor-training-data-tags-input"
                        tags={tags2}
                        setTags={(e) => {
                          setTags2(e);
                        }}
                        allowNew={false}
                        suggestions={knowledgeBaseTags?.data?.map((e) => ({
                          id: e,
                          name: e,
                        }))}
                        placeholder={
                          knowledgeBaseTags?.loading
                            ? D({
                                id: "Z3FXyt",
                              })
                            : D({
                                id: "eCy9ZM",
                              })
                        }
                      />
                      {knowledgeBaseTags?.error ? (
                        <p className="text-red-500 text-sm mt-1">
                          <Trans id="zDlgr8" />
                        </p>
                      ) : knowledgeBaseTags?.data?.length ? null : (
                        <p className="text-red-500 text-sm mt-1">
                          <Trans id="Qb8eR8" />
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            ),
          })
        : null}
      {showDynamicContextSection
        ? se({
            sectionCode: "dynamic-context",
            title: D({
              id: "tonI3H",
            }),
            indicator: () => {
              if (dynamicContextEndpoints?.length > 0)
                return t3(dynamicContextEndpoints.length);
            },
            children: (
              <ReactJsxRuntime.Fragment>
                <div>
                  {showOrgUserVisibilityLabel ? (
                    <div className="text-xs text-orange-500">
                      <Trans id="38yscL" />
                    </div>
                  ) : null}
                </div>
                <DynamicContextEndpointEditor
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                />
              </ReactJsxRuntime.Fragment>
            ),
          })
        : null}
      {se({
        sectionCode: "few-shot-prompting",
        title: D({
          id: "ZFQJCK",
        }),
        indicator: () => {
          if (J?.length > 0) return t3(J.length);
        },
        children: (
          <ReactJsxRuntime.Fragment>
            <div className="text-xs text-gray-500">
              <Trans id="o_o9PY" />
              {showOrgUserVisibilityLabel ? (
                <div className="text-xs text-orange-500">
                  <Trans id="81-Izy" />
                </div>
              ) : null}
            </div>
            {J.length > 0 ? (
              <div>
                <div className="space-y-4">
                  {J.map((e, t) => (
                    <div
                      data-element-id="one-training-example-block"
                      data-element-key={e.id}
                      className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
                      key={e.id}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="font-semibold mb-1">
                            <Trans id="y9LVx0" />:
                          </div>
                          <ConfirmationButton
                            data-element-id="agents-editor-training-example-delete-button"
                            data-element-key={e.id}
                            onConfirmed={() => {
                              Z((e) => e.filter((e, s) => s !== t));
                            }}
                            className="text-red-500 font-semibold hover:underline"
                          >
                            <Trans id="t_YqKh" />
                          </ConfirmationButton>
                        </div>
                        <textarea
                          data-element-id="agents-editor-training-example-user-textarea"
                          data-element-key={e.id}
                          disabled={en || isUpdating}
                          className="w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                          rows={3}
                          placeholder={D({
                            id: "QOqjv5",
                          })}
                          onKeyDown={tZ}
                          value={e.userText}
                          onChange={(e) => {
                            Z((s) => {
                              let i = [...s];
                              i[t].userText = e.target.value;
                              return i;
                            });
                          }}
                        />
                      </div>
                      <div>
                        <div className="font-semibold my-2">
                          <Trans id="fyOcj3" />
                        </div>
                        <textarea
                          data-element-id="agents-editor-training-example-assistant-textarea"
                          data-element-key={e.id}
                          disabled={en || isUpdating}
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                          rows={3}
                          placeholder={D({
                            id: "4rpXj6",
                          })}
                          onKeyDown={tZ}
                          value={e.assistantText}
                          onChange={(e) => {
                            Z((s) => {
                              let i = [...s];
                              i[t].assistantText = e.target.value;
                              return i;
                            });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            <div>
              <button
                data-element-id="ai-characters-add-training-examples"
                onClick={() => {
                  Z((e) => [
                    ...e,
                    {
                      id: uuidv4(),
                      userText: "",
                      assistantText: "",
                    },
                  ]);
                }}
                className="text-blue-500 font-semibold flex items-center justify-center gap-1 hover:underline"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="N9WKcZ" />
                </span>
              </button>
            </div>
          </ReactJsxRuntime.Fragment>
        ),
      })}
    </div>
  );
}
