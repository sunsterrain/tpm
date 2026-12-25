import { handleTagsOrgUserGroups } from "../Agents.jsx";
import { DynamicContextEndpointEditor } from "../agents/DynamicContextEndpointEditor.jsx";
import { AttachmentAndImageViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import {
  parameterGroups,
  TRAINING_DATA_ACCESSIBILITY,
} from "../ChatUtilities.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { ChevronRightIcon } from "../icons/ReactIconsSevenGlyphPack.jsx";
import { MODEL_CATALOG } from "../ProviderCatalog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { SpacedDisclosure } from "../components/common/SpacedDisclosure.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ItalicGrayBlock } from "../components/common/ItalicGrayBlock.jsx";
import { OneTrainingExampleBlock } from "../components/common/OneTrainingExampleBlock.jsx";
import { BorderedCard } from "../components/common/BorderedCard.jsx";
import { LabeledText } from "../components/blocks/LabeledText.jsx";
import { TitledParagraph } from "../components/blocks/TitledParagraph.jsx";
import { Box } from "../components/ui/Box.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export const TrainingExamples = ({
  character,
  showKnowledgeBaseSection,
  showUsageLimitsSection,
  limitGroups,
  orgUserGroups,
  allModels = MODEL_CATALOG,
}) => {
  const { _ } = useLingui();
  if (!character) return null;
  const mapped = (character.appliedLimits || [])
    .filter((appliedLimit) =>
      limitGroups?.find(
        (limitGroup) => limitGroup.id === appliedLimit.limitGroupID,
      ),
    )
    .map((appliedLimit) => {
      const name =
        limitGroups.find(
          (limitGroup) => limitGroup.id === appliedLimit.limitGroupID,
        ).name ||
        _({
          id: "PDJ-fA" /* Custom rules */,
        });
      const applyForUsers =
        appliedLimit.appliedRule === "include"
          ? _({
              id: "CgnWAt" /* Users in specific groups */,
            })
          : appliedLimit.appliedRule === "exclude"
            ? _({
                id: "dEuLtQ" /* All users except users from specific groups */,
              })
            : _({
                id: "UBpkWM" /* All users */,
              });
      const joined =
        (orgUserGroups && appliedLimit.userTags
          ? handleTagsOrgUserGroups({
              tags: appliedLimit.userTags,
              orgUserGroups,
            })
          : []
        )
          .map((tag) => tag.name)
          .join(", ") ||
        _({
          id: "EdQY6l" /* None */,
        });
      return {
        ...appliedLimit,
        limitGroup: name,
        applyForUsers,
        userGroups: joined,
      };
    });
  const renderSection = ({ title, content }) => (
    <>
      <Box fill="gray" my="4" className="h-px first:hidden" />
      <SpacedDisclosure open={true}>
        <SummaryLine
          layout="row"
          hoverFill="grayStrongDim"
          scale="lg"
          weight="bold"
          gap="1"
          rounded="md"
          px="2"
          py="2"
          fullWidth
          transition="all"
          cursor="default"
          turnsIcon
        >
          <ChevronRightIcon className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
          <span>{title}</span>
        </SummaryLine>
        <Box ps="7" pe="2">
          {content}
        </Box>
      </SpacedDisclosure>
    </>
  );
  return (
    <div>
      {renderSection({
        title: _({
          id: "Mc4C-Q" /* General Information */,
        }),
        content: (
          <Column pb="5" gap="5">
            <LabeledText label={<Trans id="M8er_5" /* Name: */ />}>
              {character?.title || (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <LabeledText label={<Trans id="Dvc8Qg" /* Description: */ />}>
              {character?.description || (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <LabeledText label={<Trans id="U3s1Np" /* Categories: */ />}>
              {character?.categories?.join(", ") || (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <LabeledText
              label={<Trans id="xvRniw" /* Profile Picture URL: */ />}
            >
              {character?.avatarURL || (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <LabeledText
              label={<Trans id="VKWKHR" /* Pin on the main page: */ />}
            >
              {character?.pinned ? (
                <Trans id="l75CjT" /* Yes */ />
              ) : (
                <Trans id="1UzENP" /* No */ />
              )}
            </LabeledText>
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "WUMeSt" /* System instruction */,
        }),
        content: (
          <Column pb="5" gap="5">
            <LabeledText label={<Trans id="7RHUPf" /* Content: */ />}>
              {character?.instruction || (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <LabeledText
              label={<Trans id="6lc3sN" /* Override system instructions: */ />}
            >
              {character?.overrideSystemInstruction ? (
                <Trans id="l75CjT" /* Yes */ />
              ) : (
                <Trans id="1UzENP" /* No */ />
              )}
            </LabeledText>
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "2_J7Pw" /* Model & parameters */,
        }),
        content: (
          <Column pb="5" gap="5">
            <LabeledText label={<Trans id="hDkkvu" /* Model: */ />}>
              {character.isEnforceDefaultModel && character?.defaultModel ? (
                allModels.find(
                  (allModel) => allModel.id === character.defaultModel,
                )?.title ||
                _({
                  id: "hedKHR" /* A custom model */,
                })
              ) : (
                <Text tone="captionGray" italic>
                  <Trans id="EdQY6l" /* None */ />
                </Text>
              )}
            </LabeledText>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="n90Qyc" /* Model parameters: */ />
              </FieldLabel>
              {character.isEnforceDefaultModel &&
              character.isEnforceModelParameters ? (
                <Box
                  padding="4"
                  sideLine="startThick"
                  className="dark:border-zinc-600"
                >
                  <ModelParametersEditor
                    modelParameters={character?.modelParameters}
                    supportedParameters={parameterGroups.global}
                    allowCustomParams={true}
                    readOnly={true}
                  />
                </Box>
              ) : (
                <Box tone="captionGray" preLine italic>
                  <Trans id="EdQY6l" /* None */ />
                </Box>
              )}
            </div>
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "ohUJJM" /* Plugins */,
        }),
        content: (
          <Column pb="5" gap="5">
            {Object.values(character?.assignedPlugins || {})?.length ? (
              <ol className="list-decimal space-y-2">
                {Object.values(character?.assignedPlugins || {})?.map(
                  (plugin, index) => (
                    <Row as="li" preLine gap="2" key={index}>
                      <span>{index + 1}.</span>
                      <PluginIcon plugin={plugin} />
                      <span>{plugin.title}</span>
                    </Row>
                  ),
                )}
              </ol>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "TTBVi5" /* Text-to-speech */,
        }),
        content: (
          <Column pb="5" gap="5">
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="GPIMoy" /* Speech API: */ />
              </FieldLabel>
              {character?.isEnforceSpeechSettings ? (
                character.speechSettings?.speechSource ===
                "openai-text-to-speech" ? (
                  <div>
                    <Trans id="lKxYcA" /* OpenAI Text-to-speech */ />
                  </div>
                ) : character.speechSettings?.speechSource === "elevenlabs" ? (
                  <div>
                    <Trans id="8wFbC2" /* ElevenLabs */ />
                  </div>
                ) : character.speechSettings?.speechSource === "browser" ? (
                  <div>
                    <Trans id="ZtCLxJ" /* Browser (Web Speech API) */ />
                  </div>
                ) : (
                  <div>
                    <Trans id="E_QGRL" /* Disabled */ />
                  </div>
                )
              ) : (
                <ItalicGrayBlock>
                  <Trans id="EdQY6l" /* None */ />
                </ItalicGrayBlock>
              )}
            </div>
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "cy9hKy" /* Training files */,
        }),
        content: (
          <WrappingRow pb="5" gap="2">
            {character?.trainingFiles?.length ? (
              character?.trainingFiles.map((attachmentFile) => (
                <AttachmentAndImageViewer
                  attachmentFile={attachmentFile}
                  key={attachmentFile.id}
                />
              ))
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </WrappingRow>
        ),
      })}
      {showKnowledgeBaseSection
        ? renderSection({
            title: _({
              id: "P0InwF" /* Knowledge base access */,
            }),
            content: (
              <Column pb="5" gap="5">
                <LabeledText label={<Trans id="i192JR" /* Scope: */ />}>
                  {character.trainingDataAcessibility ===
                  TRAINING_DATA_ACCESSIBILITY.NONE ? (
                    <Trans
                      id="F4BUzD" /* NOT allow to access to any data in knowledge base */
                    />
                  ) : character.trainingDataAcessibility ===
                    TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                    <Trans
                      id="TnJB0v" /* Only allow access to some knowledge base data based on tags */
                    />
                  ) : (
                    <Trans
                      id="u6njmO" /* Allow access to all data in knowledge base */
                    />
                  )}
                </LabeledText>
                {character.trainingDataAcessibility ===
                TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <LabeledText
                    label={<Trans id="CXbH0B" /* Training Data Tags: */ />}
                  >
                    {character?.trainingDataTags?.join(", ") || (
                      <Text tone="captionGray" italic>
                        <Trans id="EdQY6l" /* None */ />
                      </Text>
                    )}
                  </LabeledText>
                ) : null}
              </Column>
            ),
          })
        : null}
      {renderSection({
        title: _({
          id: "tonI3H" /* Dynamic context */,
        }),
        content: (
          <Column pb="5" gap="5">
            {character?.dynamicContextEndpoints?.length ? (
              <div>
                <DynamicContextEndpointEditor
                  dynamicContextEndpoints={
                    character?.dynamicContextEndpoints || []
                  }
                  readOnly={true}
                />
              </div>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "ZFQJCK" /* Few-shot prompting */,
        }),
        content: (
          <Column pb="5" gap="5">
            {character.trainingExamples?.length ? (
              <Stack space="4">
                {character.trainingExamples.map((trainingExample, index) => (
                  <OneTrainingExampleBlock
                    data-element-key={trainingExample.id}
                    key={trainingExample.id}
                  >
                    <div>
                      <SplitRow gap="2">
                        <Stack weight="semibold" mb="1">
                          <Trans id="y9LVx0" /* User Message */ />:
                        </Stack>
                      </SplitRow>
                      <Paragraph mt="1">{trainingExample.userText}</Paragraph>
                    </div>
                    <TitledParagraph
                      title={<Trans id="fyOcj3" /* Assistant Response: */ />}
                    >
                      {trainingExample.assistantText}
                    </TitledParagraph>
                  </OneTrainingExampleBlock>
                ))}
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "_IAPcI" /* Welcome message */,
        }),
        content: (
          <Column pb="5" gap="5">
            {character.welcomeMessage ? (
              <Stack space="4">
                <BorderedCard>
                  <Paragraph mt="1">{character.welcomeMessage}</Paragraph>
                </BorderedCard>
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </Column>
        ),
      })}
      {renderSection({
        title: _({
          id: "sogJwa" /* Conversation starters */,
        }),
        content: (
          <Column pb="5" gap="5">
            {character.conversationStarters?.length ? (
              <Stack space="4">
                {character.conversationStarters.map(
                  (conversationStarter, index) => (
                    <BorderedCard key={conversationStarter.id}>
                      <div>
                        <Paragraph mt="1">{conversationStarter.text}</Paragraph>
                      </div>
                    </BorderedCard>
                  ),
                )}
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" /* None */ />
              </ItalicGrayBlock>
            )}
          </Column>
        ),
      })}
      {showUsageLimitsSection
        ? renderSection({
            title: _({
              id: "uFPO5Q" /* Usage limits */,
            }),
            content: (
              <Column pb="5" gap="5">
                {mapped?.length ? (
                  <Stack space="4">
                    {mapped.map((item, index) => (
                      <OneTrainingExampleBlock
                        data-element-key={item.id}
                        key={item.id}
                      >
                        <div>
                          <SplitRow gap="2">
                            <Stack weight="semibold" mb="1">
                              <Trans
                                id="p1R7Bt"
                                /* Limit #{0} */ values={{
                                  0: index + 1,
                                }}
                              />
                              :
                            </Stack>
                          </SplitRow>
                          <Paragraph mt="1">{item.limitGroup}</Paragraph>
                        </div>
                        <TitledParagraph
                          title={<Trans id="LAoKgo" /* Limit target: */ />}
                        >
                          {item.applyForUsers}
                        </TitledParagraph>
                        {item.appliedRule != "all" ? (
                          <TitledParagraph
                            title={<Trans id="or5TTa" /* User Groups: */ />}
                          >
                            {item.userGroups}
                          </TitledParagraph>
                        ) : null}
                      </OneTrainingExampleBlock>
                    ))}
                  </Stack>
                ) : (
                  <ItalicGrayBlock>
                    <Trans id="EdQY6l" /* None */ />
                  </ItalicGrayBlock>
                )}
              </Column>
            ),
          })
        : null}
    </div>
  );
};
