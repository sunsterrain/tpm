import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { PlusIcon } from "../../../shared/icons/ReactIconsLargeSolidPack.js";
import { DynamicContextEndpointEditor } from "../DynamicContextEndpointEditor.jsx";
import { PromptTagsInput } from "../PromptTagsInput.jsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../../knowledge/knowledgeSources.js";
import { AttachmentAndImageViewer } from "../../attachments/AttachmentAndImageViewer.jsx";
import { v4 as uuidv4 } from "uuid";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.jsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.jsx";
import { AmberNotice } from "../../../shared/ui/common/AmberNotice.jsx";
import { GrayCaptionBlock } from "../../../shared/ui/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../../shared/ui/common/OrangeNote.jsx";
import { OneTrainingExampleBlock } from "../../../shared/ui/common/OneTrainingExampleBlock.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";
import { AttachmentChipRow } from "../../../shared/ui/layout/AttachmentChipRow.jsx";
import { FormGroupCaption } from "../../../shared/ui/text/FormGroupCaption.jsx";
import {
  AgentsEditorTrainingDataAccessSelect,
  AgentsEditorTrainingExampleAssistantText,
  AgentsEditorTrainingExampleUserText,
} from "./AgentMemoryElements.jsx";

export function AgentMemory({
  showMemorySection,
  agentEditorRenderers,
  _,
  memoryEnabled,
  renderSpan,
  setMemoryEnabled,
  showMemoryDisabledWarning,
  agentEditorStateValue,
  trainingFiles,
  showOrgUserVisibilityLabel,
  defaultModel,
  isEnforceDefaultModel,
  shouldSyncTrainingFiles,
  amount,
  setState,
  tG: addTrainingFiles,
  knowledgeBaseTags,
  showKnowledgeBaseSection,
  trainingDataAcessibility,
  setTrainingDataAcessibility,
  setTags,
  tags,
  showDynamicContextSection,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isUpdating,
  isOrgAdmin,
  trainingExamples,
  setTrainingExamples,
  agentEditorStateFlag,
  handleTextAreaFieldKeyDown,
}) {
  return (
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="Ev5qq2" /* Knowledge */ />
      </FormGroupCaption>
      {showMemorySection
        ? agentEditorRenderers({
            sectionCode: "memory",
            title: _({
              id: "v8o-Rn" /* Memory */,
            }),
            indicator: () => {
              if (memoryEnabled)
                return renderSpan(
                  _({
                    id: "Z5HWHd" /* On */,
                  }),
                );
            },
            children: (
              <Stack space="3">
                <LabeledToggleSwitch
                  data-element-id="agents-editor-memory-checkbox"
                  className="text-gray-200"
                  label={_({
                    id: "E-mN6o" /* Use memory for this agent */,
                  })}
                  description={_({
                    id: "wuBXUn" /* Allow this agent to use its own private memories. */,
                  })}
                  enabled={memoryEnabled}
                  setEnabled={setMemoryEnabled}
                />
                {showMemoryDisabledWarning ? (
                  <AmberNotice>
                    <Trans
                      id="WPsZPS" /* Agent scoped memory is not enabled. Go to Memory > Settings and enable it to use this feat... */
                    />
                  </AmberNotice>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {agentEditorStateValue
        ? agentEditorRenderers({
            sectionCode: "training-files",
            title: _({
              id: "cy9hKy" /* Training files */,
            }),
            indicator: () => {
              if (trainingFiles?.length > 0)
                return renderSpan(trainingFiles.length);
            },
            children: (
              <div>
                <GrayCaptionBlock>
                  <Trans
                    id="-H4f9W" /* Upload documents to help the AI agent understand your domain knowledge better. The documen... */
                  />{" "}
                </GrayCaptionBlock>
                {showOrgUserVisibilityLabel ? (
                  <OrangeNote>
                    <Trans
                      id="QOj7An" /* Your users will not see the training files you uploaded. */
                    />
                  </OrangeNote>
                ) : null}
                {defaultModel && isEnforceDefaultModel ? null : (
                  <Stack textSize="xs" tone="error" my="2">
                    <Trans
                      id="9MA8Qv" /* To add training files, you must assign a model for this AI agent first. */
                    />
                  </Stack>
                )}
                <SplitRow textAlign="start" mt="2" align="none">
                  <TrainingDataFileUploader
                    forceUploadFile={shouldSyncTrainingFiles}
                    storeAsMemoryBlob={!shouldSyncTrainingFiles}
                    disabled={!defaultModel || !isEnforceDefaultModel}
                    onAttachmentsParsed={(event) => {
                      if (
                        trainingFiles.reduce(
                          (accumulator, item) =>
                            accumulator + item.metadata?.estimatedTokens || 0,
                          0,
                        ) +
                          event.reduce(
                            (accumulator, item) =>
                              accumulator + item.metadata?.estimatedTokens || 0,
                            0,
                          ) >
                        amount
                      ) {
                        toast.error(
                          _({
                            id: "vhyRqG" /* The total length of your training files is too big for the selected model. Please remove s... */,
                          }),
                        );
                      } else {
                        setState((items) => [
                          ...items,
                          ...event.map((item) => ({
                            id: uuidv4(),
                            ...item,
                          })),
                        ]);
                      }
                    }}
                  />
                  {trainingFiles.length > 1 && (
                    <ConfirmationButton
                      data-element-id="agents-editor-training-files-clear-button"
                      weight="semibold"
                      tone="error"
                      underlineOnHover
                      onConfirmed={() => {
                        setState([]);
                        addTrainingFiles(trainingFiles);
                      }}
                    >
                      <Trans id="yYxB17" /* Clear all */ />
                    </ConfirmationButton>
                  )}
                </SplitRow>
                {trainingFiles.length > 0 ? (
                  <AttachmentChipRow>
                    {trainingFiles.map((attachmentFile, index) => (
                      <AttachmentAndImageViewer
                        attachmentFile={attachmentFile}
                        showDownload={true}
                        onRemove={() => {
                          setState((items) =>
                            items.filter(
                              (file, fileIndex) => fileIndex !== index,
                            ),
                          );
                          addTrainingFiles([attachmentFile]);
                        }}
                        key={attachmentFile.id}
                      />
                    ))}
                  </AttachmentChipRow>
                ) : null}
              </div>
            ),
          })
        : null}
      {knowledgeBaseTags && showKnowledgeBaseSection
        ? agentEditorRenderers({
            sectionCode: "knowledge-base-access",
            title: _({
              id: "P0InwF" /* Knowledge base access */,
            }),
            indicator: () =>
              renderSpan(
                trainingDataAcessibility === "NONE"
                  ? _({
                      id: "oPoLg-" /* No access */,
                    })
                  : trainingDataAcessibility === "WITH_TAGS"
                    ? _({
                        id: "7M6lLY" /* Access with tags */,
                      })
                    : trainingDataAcessibility === "ALL" ||
                        trainingDataAcessibility === undefined
                      ? _({
                          id: "y24CQi" /* Access all data */,
                        })
                      : "?",
              ),
            children: (
              <Stack space="5">
                <AgentsEditorTrainingDataAccessSelect
                  data-element-id="agents-editor-training-data-access-select"
                  value={
                    trainingDataAcessibility === undefined
                      ? "ALL"
                      : trainingDataAcessibility
                  }
                  onChange={(event) => {
                    setTrainingDataAcessibility(event.target.value);
                    if (
                      event.target.value !==
                      TRAINING_DATA_ACCESSIBILITY.WITH_TAGS
                    ) {
                      setTags([]);
                    }
                  }}
                >
                  <option value={TRAINING_DATA_ACCESSIBILITY.NONE}>
                    <Trans
                      id="F4BUzD" /* NOT allow to access to any data in knowledge base */
                    />
                  </option>
                  <option value={TRAINING_DATA_ACCESSIBILITY.ALL}>
                    <Trans
                      id="u6njmO" /* Allow access to all data in knowledge base */
                    />
                  </option>
                  <option value={TRAINING_DATA_ACCESSIBILITY.WITH_TAGS}>
                    <Trans
                      id="TnJB0v" /* Only allow access to some knowledge base data based on tags */
                    />
                  </option>
                </AgentsEditorTrainingDataAccessSelect>
                {trainingDataAcessibility ===
                TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <Stack space="3">
                    <Stack weight="semibold">
                      <Trans id="eS4XLX" /* Training Data Tags */ />
                    </Stack>
                    <div>
                      <PromptTagsInput
                        data-element-id="agents-editor-training-data-tags-input"
                        tags={tags}
                        setTags={(tags) => {
                          setTags(tags);
                        }}
                        allowNew={false}
                        suggestions={knowledgeBaseTags?.data?.map((item) => ({
                          id: item,
                          name: item,
                        }))}
                        placeholder={
                          knowledgeBaseTags?.loading
                            ? _({
                                id: "Z3FXyt" /* Loading... */,
                              })
                            : _({
                                id: "eCy9ZM" /* Please select tags */,
                              })
                        }
                      />
                      {knowledgeBaseTags?.error ? (
                        <ErrorMessage mt="1">
                          <Trans
                            id="zDlgr8" /* Error while getting tags. Please try to reload the app or contact support */
                          />
                        </ErrorMessage>
                      ) : knowledgeBaseTags?.data?.length ? null : (
                        <ErrorMessage mt="1">
                          <Trans
                            id="Qb8eR8" /* No tags found. Please go to Knowledge Base page to set up tags. */
                          />
                        </ErrorMessage>
                      )}
                    </div>
                  </Stack>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {showDynamicContextSection
        ? agentEditorRenderers({
            sectionCode: "dynamic-context",
            title: _({
              id: "tonI3H" /* Dynamic context */,
            }),
            indicator: () => {
              if (dynamicContextEndpoints?.length > 0)
                return renderSpan(dynamicContextEndpoints.length);
            },
            children: (
              <>
                <div>
                  {showOrgUserVisibilityLabel ? (
                    <OrangeNote>
                      <Trans
                        id="38yscL" /* Your users will not see the endpoints and the content of the Dynamic Context. */
                      />
                    </OrangeNote>
                  ) : null}
                </div>
                <DynamicContextEndpointEditor
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                />
              </>
            ),
          })
        : null}
      {agentEditorRenderers({
        sectionCode: "few-shot-prompting",
        title: _({
          id: "ZFQJCK" /* Few-shot prompting */,
        }),
        indicator: () => {
          if (trainingExamples?.length > 0)
            return renderSpan(trainingExamples.length);
        },
        children: (
          <>
            <GrayCaptionBlock>
              <Trans
                id="o_o9PY" /* Few-shot prompting is a technique to help the AI agent learn how to respond to users in a... */
              />
              {showOrgUserVisibilityLabel ? (
                <OrangeNote>
                  <Trans
                    id="81-Izy" /* Your users will not see these prompts */
                  />
                </OrangeNote>
              ) : null}
            </GrayCaptionBlock>
            {trainingExamples.length > 0 ? (
              <div>
                <Stack space="4">
                  {trainingExamples.map((trainingExample, index) => (
                    <OneTrainingExampleBlock
                      data-element-key={trainingExample.id}
                      key={trainingExample.id}
                    >
                      <div>
                        <SplitRow gap="2" mb="2">
                          <Stack weight="semibold" mb="1">
                            <Trans id="y9LVx0" /* User Message */ />:
                          </Stack>
                          <ConfirmationButton
                            data-element-id="agents-editor-training-example-delete-button"
                            data-element-key={trainingExample.id}
                            onConfirmed={() => {
                              setTrainingExamples((previousTrainingExamples) =>
                                previousTrainingExamples.filter(
                                  (example, exampleIndex) =>
                                    exampleIndex !== index,
                                ),
                              );
                            }}
                            weight="semibold"
                            tone="error"
                            underlineOnHover
                          >
                            <Trans id="t_YqKh" /* Remove */ />
                          </ConfirmationButton>
                        </SplitRow>
                        <AgentsEditorTrainingExampleUserText
                          data-element-id="agents-editor-training-example-user-textarea"
                          data-element-key={trainingExample.id}
                          disabled={agentEditorStateFlag || isUpdating}
                          rows={3}
                          placeholder={_({
                            id: "QOqjv5" /* User message */,
                          })}
                          onKeyDown={handleTextAreaFieldKeyDown}
                          value={trainingExample.userText}
                          onChange={(event) => {
                            setTrainingExamples((previousTrainingExamples) => {
                              const nextItems = [...previousTrainingExamples];
                              nextItems[index].userText = event.target.value;
                              return nextItems;
                            });
                          }}
                        />
                      </div>
                      <div>
                        <Stack weight="semibold" my="2">
                          <Trans id="fyOcj3" /* Assistant Response: */ />
                        </Stack>
                        <AgentsEditorTrainingExampleAssistantText
                          data-element-id="agents-editor-training-example-assistant-textarea"
                          data-element-key={trainingExample.id}
                          disabled={agentEditorStateFlag || isUpdating}
                          rows={3}
                          placeholder={_({
                            id: "4rpXj6" /* Assistant response */,
                          })}
                          onKeyDown={handleTextAreaFieldKeyDown}
                          value={trainingExample.assistantText}
                          onChange={(event) => {
                            setTrainingExamples((previousTrainingExamples) => {
                              const nextItems = [...previousTrainingExamples];
                              nextItems[index].assistantText =
                                event.target.value;
                              return nextItems;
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
              <LinkButton
                data-element-id="ai-characters-add-training-examples"
                onClick={() => {
                  setTrainingExamples((previousTrainingExamples) => [
                    ...previousTrainingExamples,
                    {
                      id: uuidv4(),
                      userText: "",
                      assistantText: "",
                    },
                  ]);
                }}
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <PlusIcon className="w-4 h-4" />
                <span>
                  <Trans id="N9WKcZ" /* Add New Prompt */ />
                </span>
              </LinkButton>
            </div>
          </>
        ),
      })}
    </Column>
  );
}
