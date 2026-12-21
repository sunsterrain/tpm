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
export const TrainingExamples = ({
  character,
  showKnowledgeBaseSection,
  showUsageLimitsSection,
  limitGroups,
  orgUserGroups,
  allModels = MODEL_CATALOG,
}) => {
  let { _: d } = useLingui();
  if (!character) return null;
  let o = (character.appliedLimits || [])
      .filter((e) => limitGroups?.find((t) => t.id === e.limitGroupID))
      .map((e) => {
        let t =
            limitGroups.find((t) => t.id === e.limitGroupID).name ||
            d({
              id: "PDJ-fA",
            }),
          s =
            "include" === e.appliedRule
              ? d({
                  id: "CgnWAt",
                })
              : "exclude" === e.appliedRule
                ? d({
                    id: "dEuLtQ",
                  })
                : d({
                    id: "UBpkWM",
                  }),
          l =
            (orgUserGroups && e.userTags
              ? handleTagsOrgUserGroups({
                  tags: e.userTags,
                  orgUserGroups,
                })
              : []
            )
              .map((e) => e.name)
              .join(", ") ||
            d({
              id: "EdQY6l",
            });
        return {
          ...e,
          limitGroup: t,
          applyForUsers: s,
          userGroups: l,
        };
      }),
    c = ({ title, content }) => (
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
      {c({
        title: d({
          id: "Mc4C-Q",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            <div>
              <label className="text-base font-semibold">
                <Trans id="M8er_5" />
              </label>
              <div className="whitespace-pre-line">
                {character?.title || (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="Dvc8Qg" />
              </label>
              <div className="whitespace-pre-line">
                {character?.description || (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="U3s1Np" />
              </label>
              <div className="whitespace-pre-line">
                {character?.categories?.join(", ") || (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="xvRniw" />
              </label>
              <div className="whitespace-pre-line">
                {character?.avatarURL || (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="VKWKHR" />
              </label>
              <div className="whitespace-pre-line">
                {character?.pinned ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </div>
            </div>
          </div>
        ),
      })}
      {c({
        title: d({
          id: "WUMeSt",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            <div>
              <label className="text-base font-semibold">
                <Trans id="7RHUPf" />
              </label>
              <div className="whitespace-pre-line">
                {character?.instruction || (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="6lc3sN" />
              </label>
              <div className="whitespace-pre-line">
                {character?.overrideSystemInstruction ? (
                  <Trans id="l75CjT" />
                ) : (
                  <Trans id="1UzENP" />
                )}
              </div>
            </div>
          </div>
        ),
      })}
      {c({
        title: d({
          id: "2_J7Pw",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            <div>
              <label className="text-base font-semibold">
                <Trans id="hDkkvu" />
              </label>
              <div className="whitespace-pre-line">
                {character.isEnforceDefaultModel && character?.defaultModel ? (
                  allModels.find((t) => t.id === character.defaultModel)
                    ?.title ||
                  d({
                    id: "hedKHR",
                  })
                ) : (
                  <span className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </span>
                )}
              </div>
            </div>
            <div>
              <label className="text-base font-semibold">
                <Trans id="n90Qyc" />
              </label>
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
          </div>
        ),
      })}
      {c({
        title: d({
          id: "ohUJJM",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            {Object.values(character?.assignedPlugins || {})?.length ? (
              <ol className="list-decimal space-y-2">
                {Object.values(character?.assignedPlugins || {})?.map(
                  (e, t) => (
                    <li
                      className="whitespace-pre-line flex items-center gap-2"
                      key={t}
                    >
                      <span>{t + 1}.</span>
                      <PluginIcon plugin={e} />
                      <span>{e.title}</span>
                    </li>
                  ),
                )}
              </ol>
            ) : (
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {c({
        title: d({
          id: "TTBVi5",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            <div>
              <label className="text-base font-semibold">
                <Trans id="GPIMoy" />
              </label>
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
                <div className="text-gray-500 italic">
                  <Trans id="EdQY6l" />
                </div>
              )}
            </div>
          </div>
        ),
      })}
      {c({
        title: d({
          id: "cy9hKy",
        }),
        content: (
          <div className="pb-5 flex flex-wrap gap-2">
            {character?.trainingFiles?.length ? (
              character?.trainingFiles.map((e) => (
                <AttachmentAndImageViewer attachmentFile={e} key={e.id} />
              ))
            ) : (
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {showKnowledgeBaseSection
        ? c({
            title: d({
              id: "P0InwF",
            }),
            content: (
              <div className="pb-5 flex flex-col gap-5">
                <div>
                  <label className="text-base font-semibold">
                    <Trans id="i192JR" />
                  </label>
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
                    <label className="text-base font-semibold">
                      <Trans id="CXbH0B" />
                    </label>
                    <div className="whitespace-pre-line">
                      {character?.trainingDataTags?.join(", ") || (
                        <span className="text-gray-500 italic">
                          <Trans id="EdQY6l" />
                        </span>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            ),
          })
        : null}
      {c({
        title: d({
          id: "tonI3H",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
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
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {c({
        title: d({
          id: "ZFQJCK",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            {character.trainingExamples?.length ? (
              <div className="space-y-4">
                {character.trainingExamples.map((e, t) => (
                  <div
                    data-element-id="one-training-example-block"
                    data-element-key={e.id}
                    className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
                    key={e.id}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-semibold mb-1">
                          <Trans id="y9LVx0" />:
                        </div>
                      </div>
                      <p className="mt-1">{e.userText}</p>
                    </div>
                    <div className="mt-4">
                      <div className="font-semibold">
                        <Trans id="fyOcj3" />
                      </div>
                      <p className="mt-1">{e.assistantText}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {c({
        title: d({
          id: "_IAPcI",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            {character.welcomeMessage ? (
              <div className="space-y-4">
                <div className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow">
                  <p className="mt-1">{character.welcomeMessage}</p>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {c({
        title: d({
          id: "sogJwa",
        }),
        content: (
          <div className="pb-5 flex flex-col gap-5">
            {character.conversationStarters?.length ? (
              <div className="space-y-4">
                {character.conversationStarters.map((e, t) => (
                  <div
                    className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
                    key={e.id}
                  >
                    <div>
                      <p className="mt-1">{e.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-gray-500 italic">
                <Trans id="EdQY6l" />
              </div>
            )}
          </div>
        ),
      })}
      {showUsageLimitsSection
        ? c({
            title: d({
              id: "uFPO5Q",
            }),
            content: (
              <div className="pb-5 flex flex-col gap-5">
                {o?.length ? (
                  <div className="space-y-4">
                    {o.map((e, t) => (
                      <div
                        data-element-id="one-training-example-block"
                        data-element-key={e.id}
                        className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
                        key={e.id}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-semibold mb-1">
                              <Trans
                                id="p1R7Bt"
                                values={{
                                  0: t + 1,
                                }}
                              />
                              :
                            </div>
                          </div>
                          <p className="mt-1">{e.limitGroup}</p>
                        </div>
                        <div className="mt-4">
                          <div className="font-semibold">
                            <Trans id="LAoKgo" />
                          </div>
                          <p className="mt-1">{e.applyForUsers}</p>
                        </div>
                        {"all" != e.appliedRule ? (
                          <div className="mt-4">
                            <div className="font-semibold">
                              <Trans id="or5TTa" />
                            </div>
                            <p className="mt-1">{e.userGroups}</p>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-500 italic">
                    <Trans id="EdQY6l" />
                  </div>
                )}
              </div>
            ),
          })
        : null}
    </div>
  );
};
