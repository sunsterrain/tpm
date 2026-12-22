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
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { AmberNotice } from "../../components/common/AmberNotice.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../components/common/OrangeNote.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { OneTrainingExampleBlock } from "../../components/common/OneTrainingExampleBlock.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function AgentMemory({
  showMemorySection,
  se: se2,
  D: D10,
  enabled6,
  t3: callback,
  setEnabled6,
  showMemoryDisabledWarning,
  tW: tW2,
  es: es2,
  showOrgUserVisibilityLabel,
  eb: eb2,
  enabled2,
  shouldSyncTrainingFiles,
  t1: value,
  ei: ei2,
  tG: tG2,
  knowledgeBaseTags,
  showKnowledgeBaseSection,
  tg: tg2,
  tf: tf2,
  setTags2,
  tags2,
  showDynamicContextSection,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isUpdating,
  isOrgAdmin,
  J: J10,
  Z: Z10,
  en: en2,
  tZ: tZ2,
}) {
  return (
    <Stack layout="column" gap="1">
      <Text
        as="p"
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="Ev5qq2" />
      </Text>
      {showMemorySection
        ? se2({
            sectionCode: "memory",
            title: D10({
              id: "v8o-Rn",
            }),
            indicator: () => {
              if (enabled6)
                return callback(
                  D10({
                    id: "Z5HWHd",
                  }),
                );
            },
            children: (
              <Stack space="3">
                <LabeledToggleSwitch
                  data-element-id="agents-editor-memory-checkbox"
                  className="text-gray-200"
                  label={D10({
                    id: "E-mN6o",
                  })}
                  description={D10({
                    id: "wuBXUn",
                  })}
                  enabled={enabled6}
                  setEnabled={setEnabled6}
                />
                {showMemoryDisabledWarning ? (
                  <AmberNotice>
                    <Trans id="WPsZPS" />
                  </AmberNotice>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {tW2
        ? se2({
            sectionCode: "training-files",
            title: D10({
              id: "cy9hKy",
            }),
            indicator: () => {
              if (es2?.length > 0) return callback(es2.length);
            },
            children: (
              <div>
                <GrayCaptionBlock>
                  <Trans id="-H4f9W" />{" "}
                </GrayCaptionBlock>
                {showOrgUserVisibilityLabel ? (
                  <OrangeNote>
                    <Trans id="QOj7An" />
                  </OrangeNote>
                ) : null}
                {eb2 && enabled2 ? null : (
                  <Stack textSize="xs" className="text-red-500" my="2">
                    <Trans id="9MA8Qv" />
                  </Stack>
                )}
                <Stack layout="row" justify="between" textAlign="start" mt="2">
                  <TrainingDataFileUploader
                    forceUploadFile={shouldSyncTrainingFiles}
                    storeAsMemoryBlob={!shouldSyncTrainingFiles}
                    disabled={!eb2 || !enabled2}
                    onAttachmentsParsed={(event) => {
                      es2.reduce(
                        (accumulator, item) =>
                          accumulator + item.metadata?.estimatedTokens || 0,
                        0,
                      ) +
                        event.reduce(
                          (accumulator, item) =>
                            accumulator + item.metadata?.estimatedTokens || 0,
                          0,
                        ) >
                      value
                        ? toast.error(
                            D10({
                              id: "vhyRqG",
                            }),
                          )
                        : ei2((items) => [
                            ...items,
                            ...event.map((item) => ({
                              id: uuidv4(),
                              ...item,
                            })),
                          ]);
                    }}
                  />
                  {es2.length > 1 && (
                    <ConfirmationButton
                      data-element-id="agents-editor-training-files-clear-button"
                      className="text-red-500 font-semibold hover:underline"
                      onConfirmed={() => {
                        ei2([]);
                        tG2(es2);
                      }}
                    >
                      <Trans id="yYxB17" />
                    </ConfirmationButton>
                  )}
                </Stack>
                {es2.length > 0 ? (
                  <Stack
                    layout="row"
                    align="center"
                    justify="start"
                    gap="2"
                    wrapItems
                    mt="2"
                  >
                    {es2.map((item, index) => (
                      <AttachmentAndImageViewer
                        attachmentFile={item}
                        showDownload={true}
                        onRemove={() => {
                          ei2((items) =>
                            items.filter((item2, index2) => index2 !== index),
                          );
                          tG2([item]);
                        }}
                        key={item.id}
                      />
                    ))}
                  </Stack>
                ) : null}
              </div>
            ),
          })
        : null}
      {knowledgeBaseTags && showKnowledgeBaseSection
        ? se2({
            sectionCode: "knowledge-base-access",
            title: D10({
              id: "P0InwF",
            }),
            indicator: () =>
              callback(
                tg2 === "NONE"
                  ? D10({
                      id: "oPoLg-",
                    })
                  : tg2 === "WITH_TAGS"
                    ? D10({
                        id: "7M6lLY",
                      })
                    : tg2 === "ALL" || tg2 === undefined
                      ? D10({
                          id: "y24CQi",
                        })
                      : "?",
              ),
            children: (
              <Stack space="5">
                <Field
                  as="select"
                  data-element-id="agents-editor-training-data-access-select"
                  scale="selectLoose"
                  rounded="md"
                  layout="animated"
                  className="border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700"
                  value={tg2 === undefined ? "ALL" : tg2}
                  onChange={(event) => {
                    tf2(event.target.value);
                    event.target.value !==
                      TRAINING_DATA_ACCESSIBILITY.WITH_TAGS && setTags2([]);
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
                </Field>
                {tg2 === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <Stack space="3">
                    <Stack weight="semibold">
                      <Trans id="eS4XLX" />
                    </Stack>
                    <div>
                      <PromptTagsInput
                        data-element-id="agents-editor-training-data-tags-input"
                        tags={tags2}
                        setTags={(tags22) => {
                          setTags2(tags22);
                        }}
                        allowNew={false}
                        suggestions={knowledgeBaseTags?.data?.map((item) => ({
                          id: item,
                          name: item,
                        }))}
                        placeholder={
                          knowledgeBaseTags?.loading
                            ? D10({
                                id: "Z3FXyt",
                              })
                            : D10({
                                id: "eCy9ZM",
                              })
                        }
                      />
                      {knowledgeBaseTags?.error ? (
                        <Text as="p" tone="error" scale="sm" mt="1">
                          <Trans id="zDlgr8" />
                        </Text>
                      ) : knowledgeBaseTags?.data?.length ? null : (
                        <Text as="p" tone="error" scale="sm" mt="1">
                          <Trans id="Qb8eR8" />
                        </Text>
                      )}
                    </div>
                  </Stack>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {showDynamicContextSection
        ? se2({
            sectionCode: "dynamic-context",
            title: D10({
              id: "tonI3H",
            }),
            indicator: () => {
              if (dynamicContextEndpoints?.length > 0)
                return callback(dynamicContextEndpoints.length);
            },
            children: (
              <ReactJsxRuntime.Fragment>
                <div>
                  {showOrgUserVisibilityLabel ? (
                    <OrangeNote>
                      <Trans id="38yscL" />
                    </OrangeNote>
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
      {se2({
        sectionCode: "few-shot-prompting",
        title: D10({
          id: "ZFQJCK",
        }),
        indicator: () => {
          if (J10?.length > 0) return callback(J10.length);
        },
        children: (
          <ReactJsxRuntime.Fragment>
            <GrayCaptionBlock>
              <Trans id="o_o9PY" />
              {showOrgUserVisibilityLabel ? (
                <OrangeNote>
                  <Trans id="81-Izy" />
                </OrangeNote>
              ) : null}
            </GrayCaptionBlock>
            {J10.length > 0 ? (
              <div>
                <Stack space="4">
                  {J10.map((item, index) => (
                    <OneTrainingExampleBlock
                      data-element-key={item.id}
                      key={item.id}
                    >
                      <div>
                        <Stack
                          layout="row"
                          align="center"
                          justify="between"
                          gap="2"
                          mb="2"
                        >
                          <Stack weight="semibold" mb="1">
                            <Trans id="y9LVx0" />:
                          </Stack>
                          <ConfirmationButton
                            data-element-id="agents-editor-training-example-delete-button"
                            data-element-key={item.id}
                            onConfirmed={() => {
                              Z10((items) =>
                                items.filter(
                                  (item2, index2) => index2 !== index,
                                ),
                              );
                            }}
                            className="text-red-500 font-semibold hover:underline"
                          >
                            <Trans id="t_YqKh" />
                          </ConfirmationButton>
                        </Stack>
                        <Field
                          as="textarea"
                          data-element-id="agents-editor-training-example-user-textarea"
                          data-element-key={item.id}
                          disabled={en2 || isUpdating}
                          variant="raisedLight"
                          scale="roomy"
                          rounded="md"
                          layout="animated"
                          className="dark:border-gray-500 dark:focus:border-blue-500"
                          rows={3}
                          placeholder={D10({
                            id: "QOqjv5",
                          })}
                          onKeyDown={tZ2}
                          value={item.userText}
                          onChange={(event) => {
                            Z10((items) => {
                              let items2 = [...items];
                              items2[index].userText = event.target.value;
                              return items2;
                            });
                          }}
                        />
                      </div>
                      <div>
                        <Stack weight="semibold" my="2">
                          <Trans id="fyOcj3" />
                        </Stack>
                        <Field
                          as="textarea"
                          data-element-id="agents-editor-training-example-assistant-textarea"
                          data-element-key={item.id}
                          disabled={en2 || isUpdating}
                          variant="raisedLight"
                          scale="roomy"
                          rounded="md"
                          layout="animated"
                          className="dark:border-gray-600"
                          rows={3}
                          placeholder={D10({
                            id: "4rpXj6",
                          })}
                          onKeyDown={tZ2}
                          value={item.assistantText}
                          onChange={(event) => {
                            Z10((items) => {
                              let items2 = [...items];
                              items2[index].assistantText = event.target.value;
                              return items2;
                            });
                          }}
                        />
                      </div>
                    </OneTrainingExampleBlock>
                  ))}
                </Stack>
              </div>
            ) : null}
            <div>
              <Button
                data-element-id="ai-characters-add-training-examples"
                onClick={() => {
                  Z10((items) => [
                    ...items,
                    {
                      id: uuidv4(),
                      userText: "",
                      assistantText: "",
                    },
                  ]);
                }}
                variant="link"
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="N9WKcZ" />
                </span>
              </Button>
            </div>
          </ReactJsxRuntime.Fragment>
        ),
      })}
    </Stack>
  );
}
