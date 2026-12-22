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
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SpacedDisclosure } from "../components/common/SpacedDisclosure.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { PreLineText } from "../components/common/PreLineText.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ItalicGrayBlock } from "../components/common/ItalicGrayBlock.jsx";
import { OneTrainingExampleBlock } from "../components/common/OneTrainingExampleBlock.jsx";
import { BorderedCard } from "../components/common/BorderedCard.jsx";
export const TrainingExamples = ({
  character,
  showKnowledgeBaseSection,
  showUsageLimitsSection,
  limitGroups,
  orgUserGroups,
  allModels = MODEL_CATALOG,
}) => {
  let { _: _ } = useLingui();
  if (!character) return null;
  let mapped = (character.appliedLimits || [])
      .filter((item) =>
        limitGroups?.find((limitGroup) => limitGroup.id === item.limitGroupID),
      )
      .map((item) => {
        let name =
            limitGroups.find(
              (limitGroup) => limitGroup.id === item.limitGroupID,
            ).name ||
            _({
              id: "PDJ-fA",
            }),
          value =
            item.appliedRule === "include"
              ? _({
                  id: "CgnWAt",
                })
              : item.appliedRule === "exclude"
                ? _({
                    id: "dEuLtQ",
                  })
                : _({
                    id: "UBpkWM",
                  }),
          joined =
            (orgUserGroups && item.userTags
              ? handleTagsOrgUserGroups({
                  tags: item.userTags,
                  orgUserGroups,
                })
              : []
            )
              .map((item2) => item2.name)
              .join(", ") ||
            _({
              id: "EdQY6l",
            });
        return {
          ...item,
          limitGroup: name,
          applyForUsers: value,
          userGroups: joined,
        };
      }),
    callback = ({ title, content }) => (
      <ReactJsxRuntime.Fragment>
        <div className="h-px bg-gray-200 dark:bg-gray-700 my-4 first:hidden" />
        <SpacedDisclosure open={true}>
          <summary
            className={
              "cursor-default w-full hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-2 py-2 flex items-center gap-1 text-lg font-bold [&[data-state=open]>svg]:rotate-90 transition-all"
            }
          >
            <ChevronRightIcon className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
            <span>{title}</span>
          </summary>
          <div className="ps-7 pe-2">{content}</div>
        </SpacedDisclosure>
      </ReactJsxRuntime.Fragment>
    );
  return (
    <div>
      {callback({
        title: _({
          id: "Mc4C-Q",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="M8er_5" />
              </FieldLabel>
              <PreLineText>
                {character?.title || (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="Dvc8Qg" />
              </FieldLabel>
              <PreLineText>
                {character?.description || (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="U3s1Np" />
              </FieldLabel>
              <PreLineText>
                {character?.categories?.join(", ") || (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="xvRniw" />
              </FieldLabel>
              <PreLineText>
                {character?.avatarURL || (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="VKWKHR" />
              </FieldLabel>
              <PreLineText>
                {character?.pinned ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </PreLineText>
            </div>
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "WUMeSt",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="7RHUPf" />
              </FieldLabel>
              <PreLineText>
                {character?.instruction || (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="6lc3sN" />
              </FieldLabel>
              <PreLineText>
                {character?.overrideSystemInstruction ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </PreLineText>
            </div>
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "2_J7Pw",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="hDkkvu" />
              </FieldLabel>
              <PreLineText>
                {character.isEnforceDefaultModel && character?.defaultModel ? (
                  allModels.find(
                    (allModel) => allModel.id === character.defaultModel,
                  )?.title ||
                  _({
                    id: "hedKHR",
                  })
                ) : (
                  <Text tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </PreLineText>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="n90Qyc" />
              </FieldLabel>
              {character.isEnforceDefaultModel &&
              character.isEnforceModelParameters ? (
                <div className="p-4 border-s-2 dark:border-zinc-600">
                  <ModelParametersEditor
                    modelParameters={character?.modelParameters}
                    supportedParameters={parameterGroups.global}
                    allowCustomParams={true}
                    readOnly={true}
                  />
                </div>
              ) : (
                <div className="whitespace-pre-line text-gray-500 italic">
                  <Trans id="EdQY6l" />
                </div>
              )}
            </div>
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "ohUJJM",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            {Object.values(character?.assignedPlugins || {})?.length ? (
              <ol className="list-decimal space-y-2">
                {Object.values(character?.assignedPlugins || {})?.map(
                  (item, index) => (
                    <Stack
                      as="li"
                      className="whitespace-pre-line"
                      layout="row"
                      align="center"
                      gap="2"
                      key={index}
                    >
                      <span>{index + 1}.</span>
                      <PluginIcon plugin={item} />
                      <span>{item.title}</span>
                    </Stack>
                  ),
                )}
              </ol>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "TTBVi5",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="GPIMoy" />
              </FieldLabel>
              {character?.isEnforceSpeechSettings ? (
                character.speechSettings?.speechSource ===
                "openai-text-to-speech" ? (
                  <div>
                    <Trans id="lKxYcA" />
                  </div>
                ) : character.speechSettings?.speechSource === "elevenlabs" ? (
                  <div>
                    <Trans id="8wFbC2" />
                  </div>
                ) : character.speechSettings?.speechSource === "browser" ? (
                  <div>
                    <Trans id="ZtCLxJ" />
                  </div>
                ) : (
                  <div>
                    <Trans id="E_QGRL" />
                  </div>
                )
              ) : (
                <ItalicGrayBlock>
                  <Trans id="EdQY6l" />
                </ItalicGrayBlock>
              )}
            </div>
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "cy9hKy",
        }),
        content: (
          <Stack pb="5" layout="wrap" gap="2">
            {character?.trainingFiles?.length ? (
              character?.trainingFiles.map((item) => (
                <AttachmentAndImageViewer attachmentFile={item} key={item.id} />
              ))
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {showKnowledgeBaseSection
        ? callback({
            title: _({
              id: "P0InwF",
            }),
            content: (
              <Stack pb="5" layout="column" gap="5">
                <div>
                  <FieldLabel scale="base" weight="semibold">
                    <Trans id="i192JR" />
                  </FieldLabel>
                  <PreLineText>
                    {character.trainingDataAcessibility ===
                    TRAINING_DATA_ACCESSIBILITY.NONE ? (
                      <Trans id="F4BUzD" />
                    ) : character.trainingDataAcessibility ===
                      TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                      <Trans id="TnJB0v" />
                    ) : (
                      <Trans id="u6njmO" />
                    )}
                  </PreLineText>
                </div>
                {character.trainingDataAcessibility ===
                TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <div>
                    <FieldLabel scale="base" weight="semibold">
                      <Trans id="CXbH0B" />
                    </FieldLabel>
                    <PreLineText>
                      {character?.trainingDataTags?.join(", ") || (
                        <Text tone="captionGray" italic>
                          <Trans id="EdQY6l" />
                        </Text>
                      )}
                    </PreLineText>
                  </div>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {callback({
        title: _({
          id: "tonI3H",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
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
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "ZFQJCK",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            {character.trainingExamples?.length ? (
              <Stack space="4">
                {character.trainingExamples.map((trainingExample, index) => (
                  <OneTrainingExampleBlock
                    data-element-key={trainingExample.id}
                    key={trainingExample.id}
                  >
                    <div>
                      <Stack
                        layout="row"
                        align="center"
                        justify="between"
                        gap="2"
                      >
                        <Stack weight="semibold" mb="1">
                          <Trans id="y9LVx0" />:
                        </Stack>
                      </Stack>
                      <Text as="p" mt="1">
                        {trainingExample.userText}
                      </Text>
                    </div>
                    <Stack mt="4">
                      <Stack weight="semibold">
                        <Trans id="fyOcj3" />
                      </Stack>
                      <Text as="p" mt="1">
                        {trainingExample.assistantText}
                      </Text>
                    </Stack>
                  </OneTrainingExampleBlock>
                ))}
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "_IAPcI",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            {character.welcomeMessage ? (
              <Stack space="4">
                <BorderedCard>
                  <Text as="p" mt="1">
                    {character.welcomeMessage}
                  </Text>
                </BorderedCard>
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {callback({
        title: _({
          id: "sogJwa",
        }),
        content: (
          <Stack pb="5" layout="column" gap="5">
            {character.conversationStarters?.length ? (
              <Stack space="4">
                {character.conversationStarters.map(
                  (conversationStarter, index) => (
                    <BorderedCard key={conversationStarter.id}>
                      <div>
                        <Text as="p" mt="1">
                          {conversationStarter.text}
                        </Text>
                      </div>
                    </BorderedCard>
                  ),
                )}
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </Stack>
        ),
      })}
      {showUsageLimitsSection
        ? callback({
            title: _({
              id: "uFPO5Q",
            }),
            content: (
              <Stack pb="5" layout="column" gap="5">
                {mapped?.length ? (
                  <Stack space="4">
                    {mapped.map((item, index) => (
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
                          >
                            <Stack weight="semibold" mb="1">
                              <Trans
                                id="p1R7Bt"
                                values={{
                                  0: index + 1,
                                }}
                              />
                              :
                            </Stack>
                          </Stack>
                          <Text as="p" mt="1">
                            {item.limitGroup}
                          </Text>
                        </div>
                        <Stack mt="4">
                          <Stack weight="semibold">
                            <Trans id="LAoKgo" />
                          </Stack>
                          <Text as="p" mt="1">
                            {item.applyForUsers}
                          </Text>
                        </Stack>
                        {item.appliedRule != "all" ? (
                          <Stack mt="4">
                            <Stack weight="semibold">
                              <Trans id="or5TTa" />
                            </Stack>
                            <Text as="p" mt="1">
                              {item.userGroups}
                            </Text>
                          </Stack>
                        ) : null}
                      </OneTrainingExampleBlock>
                    ))}
                  </Stack>
                ) : (
                  <ItalicGrayBlock>
                    <Trans id="EdQY6l" />
                  </ItalicGrayBlock>
                )}
              </Stack>
            ),
          })
        : null}
    </div>
  );
};
