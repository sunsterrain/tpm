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
import { PaddedColumn5 } from "../components/common/PaddedColumn5.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ItalicGrayBlock } from "../components/common/ItalicGrayBlock.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
        limitGroups?.find((value) => value.id === item.limitGroupID),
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
            "include" === item.appliedRule
              ? _({
                  id: "CgnWAt",
                })
              : "exclude" === item.appliedRule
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
        <details open={true} className="group no-marker space-y-2">
          <summary
            className={
              "cursor-default w-full hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md px-2 py-2 flex items-center gap-1 text-lg font-bold [&[data-state=open]>svg]:rotate-90 transition-all"
            }
          >
            <ChevronRightIcon className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
            <span>{title}</span>
          </summary>
          <div className="ps-7 pe-2">{content}</div>
        </details>
      </ReactJsxRuntime.Fragment>
    );
  return (
    <div>
      {callback({
        title: _({
          id: "Mc4C-Q",
        }),
        content: (
          <PaddedColumn5>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="M8er_5" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.title || (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="Dvc8Qg" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.description || (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="U3s1Np" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.categories?.join(", ") || (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="xvRniw" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.avatarURL || (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="VKWKHR" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.pinned ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </div>
            </div>
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "WUMeSt",
        }),
        content: (
          <PaddedColumn5>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="7RHUPf" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.instruction || (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
            </div>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="6lc3sN" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character?.overrideSystemInstruction ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </div>
            </div>
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "2_J7Pw",
        }),
        content: (
          <PaddedColumn5>
            <div>
              <FieldLabel scale="base" weight="semibold">
                <Trans id="hDkkvu" />
              </FieldLabel>
              <div className="whitespace-pre-line">
                {character.isEnforceDefaultModel && character?.defaultModel ? (
                  allModels.find(
                    (allModel) => allModel.id === character.defaultModel,
                  )?.title ||
                  _({
                    id: "hedKHR",
                  })
                ) : (
                  <Text as="span" tone="captionGray" italic>
                    <Trans id="EdQY6l" />
                  </Text>
                )}
              </div>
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
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "ohUJJM",
        }),
        content: (
          <PaddedColumn5>
            {Object.values(character?.assignedPlugins || {})?.length ? (
              <ol className="list-decimal space-y-2">
                {Object.values(character?.assignedPlugins || {})?.map(
                  (value, value2) => (
                    <li
                      className="whitespace-pre-line flex items-center gap-2"
                      key={value2}
                    >
                      <span>{value2 + 1}.</span>
                      <PluginIcon plugin={value} />
                      <span>{value.title}</span>
                    </li>
                  ),
                )}
              </ol>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "TTBVi5",
        }),
        content: (
          <PaddedColumn5>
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
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "cy9hKy",
        }),
        content: (
          <Stack layout="wrap" gap="2" className="pb-5">
            {character?.trainingFiles?.length ? (
              character?.trainingFiles.map((value) => (
                <AttachmentAndImageViewer
                  attachmentFile={value}
                  key={value.id}
                />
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
              <PaddedColumn5>
                <div>
                  <FieldLabel scale="base" weight="semibold">
                    <Trans id="i192JR" />
                  </FieldLabel>
                  <div className="whitespace-pre-line">
                    {character.trainingDataAcessibility ===
                    TRAINING_DATA_ACCESSIBILITY.NONE ? (
                      <Trans id="F4BUzD" />
                    ) : character.trainingDataAcessibility ===
                      TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                      <Trans id="TnJB0v" />
                    ) : (
                      <Trans id="u6njmO" />
                    )}
                  </div>
                </div>
                {character.trainingDataAcessibility ===
                TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
                  <div>
                    <FieldLabel scale="base" weight="semibold">
                      <Trans id="CXbH0B" />
                    </FieldLabel>
                    <div className="whitespace-pre-line">
                      {character?.trainingDataTags?.join(", ") || (
                        <Text as="span" tone="captionGray" italic>
                          <Trans id="EdQY6l" />
                        </Text>
                      )}
                    </div>
                  </div>
                ) : null}
              </PaddedColumn5>
            ),
          })
        : null}
      {callback({
        title: _({
          id: "tonI3H",
        }),
        content: (
          <PaddedColumn5>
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
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "ZFQJCK",
        }),
        content: (
          <PaddedColumn5>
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
                        <div className="font-semibold mb-1">
                          <Trans id="y9LVx0" />:
                        </div>
                      </Stack>
                      <p className="mt-1">{trainingExample.userText}</p>
                    </div>
                    <div className="mt-4">
                      <Stack weight="semibold">
                        <Trans id="fyOcj3" />
                      </Stack>
                      <p className="mt-1">{trainingExample.assistantText}</p>
                    </div>
                  </OneTrainingExampleBlock>
                ))}
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "_IAPcI",
        }),
        content: (
          <PaddedColumn5>
            {character.welcomeMessage ? (
              <Stack space="4">
                <BorderedCard>
                  <p className="mt-1">{character.welcomeMessage}</p>
                </BorderedCard>
              </Stack>
            ) : (
              <ItalicGrayBlock>
                <Trans id="EdQY6l" />
              </ItalicGrayBlock>
            )}
          </PaddedColumn5>
        ),
      })}
      {callback({
        title: _({
          id: "sogJwa",
        }),
        content: (
          <PaddedColumn5>
            {character.conversationStarters?.length ? (
              <Stack space="4">
                {character.conversationStarters.map(
                  (conversationStarter, index) => (
                    <BorderedCard key={conversationStarter.id}>
                      <div>
                        <p className="mt-1">{conversationStarter.text}</p>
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
          </PaddedColumn5>
        ),
      })}
      {showUsageLimitsSection
        ? callback({
            title: _({
              id: "uFPO5Q",
            }),
            content: (
              <PaddedColumn5>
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
                            <div className="font-semibold mb-1">
                              <Trans
                                id="p1R7Bt"
                                values={{
                                  0: index + 1,
                                }}
                              />
                              :
                            </div>
                          </Stack>
                          <p className="mt-1">{item.limitGroup}</p>
                        </div>
                        <div className="mt-4">
                          <Stack weight="semibold">
                            <Trans id="LAoKgo" />
                          </Stack>
                          <p className="mt-1">{item.applyForUsers}</p>
                        </div>
                        {"all" != item.appliedRule ? (
                          <div className="mt-4">
                            <Stack weight="semibold">
                              <Trans id="or5TTa" />
                            </Stack>
                            <p className="mt-1">{item.userGroups}</p>
                          </div>
                        ) : null}
                      </OneTrainingExampleBlock>
                    ))}
                  </Stack>
                ) : (
                  <ItalicGrayBlock>
                    <Trans id="EdQY6l" />
                  </ItalicGrayBlock>
                )}
              </PaddedColumn5>
            ),
          })
        : null}
    </div>
  );
};
