import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PlusIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { DynamicContextEndpointEditor } from "../../agents/DynamicContextEndpointEditor.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../../ChatUtilities.jsx";
import { AttachmentAndImageViewer } from "../../chat/AttachmentAndImageViewer.jsx";
import { v4 as uuidv4 } from "uuid";
import { TrainingDataFileUploader } from "../../attachments/TrainingDataFileUploader.jsx";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { AmberNotice } from "../../components/common/AmberNotice.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { OrangeNote } from "../../components/common/OrangeNote.jsx";
import { SelectField } from "../../components/ui/SelectField.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";
import { OneTrainingExampleBlock } from "../../components/common/OneTrainingExampleBlock.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
export function AgentMemory({
  showMemorySection,
  agentEditorRenderers,
  _,
  enabled6: enabled,
  renderSpan,
  setEnabled6: setEnabled,
  showMemoryDisabledWarning,
  agentEditorStateValue,
  agentEditorState,
  showOrgUserVisibilityLabel,
  agentEditorState2,
  enabled2,
  shouldSyncTrainingFiles,
  amount,
  setState,
  tG: addTrainingFiles,
  knowledgeBaseTags,
  showKnowledgeBaseSection,
  agentEditorState3,
  setState2,
  setTags2: setTags,
  tags2: tags,
  showDynamicContextSection,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isUpdating,
  isOrgAdmin,
  agentEditorState4,
  setState3,
  agentEditorStateFlag,
  handleTextAreaFieldKeyDown,
}) {
  return (
    <Column gap="1">
      <Paragraph
        px="2"
        scale="sm"
        cursor="default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="Ev5qq2" /* Knowledge */ />
      </Paragraph>
      {showMemorySection
        ? agentEditorRenderers({
            sectionCode: "memory",
            title: _({
              id: "v8o-Rn" /* Memory */,
            }),
            indicator: () => {
              if (enabled)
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
                  enabled={enabled}
                  setEnabled={setEnabled}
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
              if (agentEditorState?.length > 0)
                return renderSpan(agentEditorState.length);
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
                {agentEditorState2 && enabled2 ? null : (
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
                    disabled={!agentEditorState2 || !enabled2}
                    onAttachmentsParsed={(event) => {
                      if (
                        agentEditorState.reduce(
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
                  {agentEditorState.length > 1 && (
                    <ConfirmationButton
                      data-element-id="agents-editor-training-files-clear-button"
                      weight="semibold"
                      tone="error"
                      underlineOnHover
                      onConfirmed={() => {
                        setState([]);
                        addTrainingFiles(agentEditorState);
                      }}
                    >
                      <Trans id="yYxB17" /* Clear all */ />
                    </ConfirmationButton>
                  )}
                </SplitRow>
                {agentEditorState.length > 0 ? (
                  <Row justify="start" gap="2" wrapItems mt="2">
                    {agentEditorState.map((attachmentFile, index) => (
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
                  </Row>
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
                agentEditorState3 === "NONE"
                  ? _({
                      id: "oPoLg-" /* No access */,
                    })
                  : agentEditorState3 === "WITH_TAGS"
                    ? _({
                        id: "7M6lLY" /* Access with tags */,
                      })
                    : agentEditorState3 === "ALL" ||
                        agentEditorState3 === undefined
                      ? _({
                          id: "y24CQi" /* Access all data */,
                        })
                      : "?",
              ),
            children: (
              <Stack space="5">
                <SelectField
                  data-element-id="agents-editor-training-data-access-select"
                  scale="selectLoose"
                  rounded="md"
                  layout="animated"
                  focusLine="blueRing"
                  fill="zincDark"
                  lineColor="gray300"
                  bordered
                  value={
                    agentEditorState3 === undefined ? "ALL" : agentEditorState3
                  }
                  onChange={(event) => {
                    setState2(event.target.value);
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
                </SelectField>
                {agentEditorState3 === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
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
          if (agentEditorState4?.length > 0)
            return renderSpan(agentEditorState4.length);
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
            {agentEditorState4.length > 0 ? (
              <div>
                <Stack space="4">
                  {agentEditorState4.map((item, index) => (
                    <OneTrainingExampleBlock
                      data-element-key={item.id}
                      key={item.id}
                    >
                      <div>
                        <SplitRow gap="2" mb="2">
                          <Stack weight="semibold" mb="1">
                            <Trans id="y9LVx0" /* User Message */ />:
                          </Stack>
                          <ConfirmationButton
                            data-element-id="agents-editor-training-example-delete-button"
                            data-element-key={item.id}
                            onConfirmed={() => {
                              setState3((items) =>
                                items.filter(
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
                        <TextAreaField
                          data-element-id="agents-editor-training-example-user-textarea"
                          data-element-key={item.id}
                          disabled={agentEditorStateFlag || isUpdating}
                          variant="raisedLight"
                          scale="roomy"
                          rounded="md"
                          layout="animated"
                          focusLineDark="blue"
                          className="dark:border-gray-500"
                          rows={3}
                          placeholder={_({
                            id: "QOqjv5" /* User message */,
                          })}
                          onKeyDown={handleTextAreaFieldKeyDown}
                          value={item.userText}
                          onChange={(event) => {
                            setState3((items) => {
                              const nextItems = [...items];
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
                        <TextAreaField
                          data-element-id="agents-editor-training-example-assistant-textarea"
                          data-element-key={item.id}
                          disabled={agentEditorStateFlag || isUpdating}
                          variant="raisedLight"
                          scale="roomy"
                          rounded="md"
                          layout="animated"
                          className="dark:border-gray-600"
                          rows={3}
                          placeholder={_({
                            id: "4rpXj6" /* Assistant response */,
                          })}
                          onKeyDown={handleTextAreaFieldKeyDown}
                          value={item.assistantText}
                          onChange={(event) => {
                            setState3((items) => {
                              const nextItems = [...items];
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
                  setState3((items) => [
                    ...items,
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
