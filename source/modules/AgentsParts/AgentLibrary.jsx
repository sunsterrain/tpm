import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { renderStaticCategoryNavigation } from "./AgentLibraryViews/StaticCategoryNavigation.jsx";
import { LinguiReact, SessionApi, InstalledModelsHookApi, InteractionHooksApi, UserCharactersHookApi, StorageApi, UuidUtilitiesApi, useDeletedCharacterIDs, useCharacterSettings, ChatRuntimeContextApi, useCharacterListSortBy, usePinnedCharacterOrder, BuiltInAgentRegistryApi, useCharacterListLayout, useSyncSettingsEnabledMap, HostedUserProviderApi, useMemorySettings, MemoryCommandRuntimeSection5, ChatUtilitiesApi, JsCookie, SkillArchiveUtilitiesApi, LinguiCore, SearchInputApi, ReactHotToast, sh, HeadlessuiReact, HeroiconsReact24Outline, ThemedButtonApi, RadixUiReactScrollArea, sx, ListLayoutIconApi, GridIconApi, ResolvedImageAndCharacterAvatarApi, WidthHeightView2, CopyIconApi, EditPencilIconApi, ClockSearchAndUtilityIconsSection6, ConfirmationButtonApi, TrashIconApi, PinFilledIconApi, PinOutlineIconApi, WidthHeightView, AgentsStoreDialogView, DialogApi } from "../Agents.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { AgentEditor } from "./AgentEditor.jsx";
import { AgentsMobileCategoryItemView } from "./AgentsMobileCategoryItemView.jsx";
import { AgentsEmptyCreateButtonView } from "./AgentsEmptyCreateButtonView.jsx";
import { TrainingExamples } from "./TrainingExamples.jsx";
export function AgentLibrary({
  onCharacterSelected,
  systemCharacters,
  onShare,
  allowEditCreate = true,
  showAddCharacter,
  setShowAddCharacter,
  editingCharacter,
  setEditingCharacter
}) {
  let g,
    {
      i18n
    } = (0, LinguiReact.z)(),
    {
      scheduleSync,
      syncStats
    } = (0, SessionApi.S)(),
    {
      installedModels,
      allModels
    } = (0, InstalledModelsHookApi.f)(),
    [N, w] = (0, React.useState)(""),
    k = (0, InteractionHooksApi.k)(N, 300),
    [O, S] = (0, UserCharactersHookApi.f)(null),
    {
      getCharacterVersions,
      recordNewCharacterVersion,
      deleteAllCharacterVersions
    } = (g = (0, React.useCallback)(async e => (await (0, StorageApi.T)().get("CHARACTER_VERSIONS_" + e)) || [], []), {
      getCharacterVersions: g,
      recordNewCharacterVersion: (0, React.useCallback)(async ({
        characterID,
        versionData,
        revertedFromID
      }) => {
        let i = await (0, StorageApi.T)().get("CHARACTER_VERSIONS_" + characterID),
          a = [{
            id: (0, UuidUtilitiesApi.f)(),
            createdAt: Date.now(),
            data: versionData,
            revertedFromID
          }, ...(i || [])];
        await (0, StorageApi.T)().set("CHARACTER_VERSIONS_" + characterID, a);
      }, []),
      deleteAllCharacterVersions: (0, React.useCallback)(async e => {
        await (0, StorageApi.T)().del("CHARACTER_VERSIONS_" + e);
      }, [])
    }),
    [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]),
    [selectedCategory, setSelectedCategory] = (0, React.useState)("Your agents"),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    P = (0, ChatRuntimeContextApi.s)(),
    {
      chatFeatures
    } = P.serverHostConfig,
    [characterListSortBy, setCharacterListSortBy] = useCharacterListSortBy("title"),
    [F, U] = (0, React.useState)(false),
    [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null),
    [Q, W] = (0, React.useState)(false),
    Y = (0, React.useMemo)(() => (0, BuiltInAgentRegistryApi.K)(), []),
    [K, G] = (0, React.useState)(false),
    [characterListLayout, setCharacterListLayout] = useCharacterListLayout("grid"),
    [knowledgeBaseTags, setKnowledgeBaseTags] = (0, React.useState)({
      loading: true
    }),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    {
      cloudTokenPayload,
      user
    } = (0, HostedUserProviderApi.y)(),
    [es, ei] = (0, React.useState)(null),
    [ea, el] = (0, React.useState)([]),
    [memorySettings] = useMemorySettings({
      ...MemoryCommandRuntimeSection5.l
    }),
    er = (0, React.useMemo)(() => ea?.map(e => ({
      id: e.id,
      createdAt: e.createdAt,
      revertedFromID: e.revertedFromID
    })) || [], [ea]);
  (0, React.useEffect)(() => {
    let e = setTimeout(() => {
      U(true);
    }, 50);
    return ed(), () => clearTimeout(e);
  }, []);
  let ed = async () => {
      try {
        let e = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/knowledge/tags", {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          }
        });
        if (e.status >= 400) {
          let t = await e.json();
          console.error(t);
          return;
        }
        if (!e.ok) return;
        let t = await e.json();
        setKnowledgeBaseTags({
          data: t.tags,
          loading: false
        });
      } catch (error) {
        console.error(error), setKnowledgeBaseTags({
          data: [],
          loading: false,
          error: error.message
        });
      }
    },
    eo = P.userCanUse("premiumCharacters"),
    {
      allPlugins
    } = (0, SkillArchiveUtilitiesApi.f)(),
    eu = e => {
      let t = document.getElementById(e);
      t && (t.scrollIntoView({
        behavior: "smooth",
        block: "start"
      }), setSelectedCategory(e));
    },
    em = (0, React.useMemo)(() => !!(!user && (0, ChatUtilitiesApi.isChatFeatureEnabled)("systemCharactersForOnlyMembers", chatFeatures)), [user, chatFeatures]),
    ex = (0, React.useMemo)(() => [...(O || []), ...(systemCharacters || [])], [O, systemCharacters]),
    eh = allowEditCreate && (0, ChatUtilitiesApi.isChatFeatureEnabled)("addNewCharacters", chatFeatures),
    ep = (0, ChatUtilitiesApi.isChatFeatureEnabled)("defaultCharacters", chatFeatures) && !em,
    eg = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelParametersSettings", chatFeatures),
    ef = (0, React.useMemo)(() => (0, BuiltInAgentRegistryApi.D)(ex, k), [k, ex]),
    eb = e => {
      let t = {
        ...O.find(t => t.id === e.id),
        ...e,
        syncedAt: null
      };
      S(O.map(s => s.id === e.id ? t : s)), scheduleSync(), recordNewCharacterVersion({
        characterID: t.id,
        versionData: t
      });
    },
    ev = (0, React.useMemo)(() => [...(O || []), ...(systemCharacters || [])].reduce((e, t) => (Array.isArray(t.categories) && t.categories.forEach(t => {
      e.includes(t) || e.push(t);
    }), e), []).filter(Boolean).sort((e, t) => e.localeCompare(t)), [O, systemCharacters]),
    ej = (0, React.useMemo)(() => ef.reduce((e, t) => ((t.categories?.length ? t.categories : [BuiltInAgentRegistryApi.d]).forEach(s => {
      let i = e.find(e => e.id === s);
      i || (i = {
        id: s,
        title: s,
        data: []
      }, e.push(i)), i.data.push(t);
    }), e), [{
      id: BuiltInAgentRegistryApi.d,
      title: LinguiCore.f._({
        id: "b2vAoQ"
      }),
      data: []
    }]).map(e => {
      let t = e.data.filter((e, t, s) => t === s.findIndex(t => t.id === e.id || t.sourceID === e.id));
      return {
        ...e,
        data: t
      };
    }).filter(e => e.data.length > 0).sort((e, t) => {
      if (e.id === BuiltInAgentRegistryApi.d) return -1;
      if (t.id === BuiltInAgentRegistryApi.d) return 1;
      let s = BuiltInAgentRegistryApi.L.indexOf(e.id),
        i = BuiltInAgentRegistryApi.L.indexOf(t.id);
      return -1 === s && -1 === i ? e.title.localeCompare(t.title) : -1 === s ? -1 : -1 === i ? 1 : s - i;
    }), [ef]),
    ey = ({
      disabled,
      onClick,
      disabledContent,
      tooltipContent,
      icon: _Viewa,
      text
    }) => <button disabled={disabled} onClick={onClick} data-tooltip-content={disabled ? disabledContent : tooltipContent} {...tooltipContent && {
      "data-tooltip-id": "global"
    }} className={"relative group font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none"} aria-label={text || tooltipContent}>
        {[<_Viewa className={"h-[18px] w-[18px] shrink-0 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-all group-disabled:text-gray-200 dark:group-disabled:text-gray-600 group-disabled:select-none"} />, <span className={"text-gray-600 dark:text-gray-200 group-hover:text-black dark:group-hover:text-white transition-all"}>
            {text}
          </span>]}
      </button>,
    eN = ({
      className
    }) => <div className={className}>
        {[<h2 className={"text-3xl font-bold"}>{<LinguiReact.O id={"8Uv5e6"} />}</h2>, <p className={"text-gray-500 text-sm"}>{<LinguiReact.O id={"AP0pC3"} />}</p>]}
      </div>,
    ew = ({
      className
    }) => <SearchInput containerClassName={className} data-element-id={"search-characters"} placeholder={LinguiCore.f._({
      id: "4IdIIf"
    })} value={N} onChange={e => w(e.target.value)} onKeyDown={e => {
      "Escape" === e.key && "" !== N && (e.preventDefault(), w(""));
    }} />,
    ek = async (e = []) => {
      let t = [];
      for (let s of e) {
        let e = await (0, ChatUtilitiesApi.wq)(s);
        if (!e) throw {
          userMessage: LinguiCore.f._({
            id: "TdwkIA",
            values: {
              0: s.metadata?.name
            }
          })
        };
        t.push(e);
      }
      return t;
    },
    eO = e => {
      let t = {
        ...e,
        id: "a-" + (0, UuidUtilitiesApi.f)(),
        type: "user",
        color: "#fff",
        createdAt: new Date(),
        lastUsedAt: new Date(),
        syncedAt: null
      };
      S([t, ...(O || [])]), scheduleSync(), recordNewCharacterVersion({
        characterID: t.id,
        versionData: t
      });
    },
    eS = () => {
      if (K) return;
      let e = document.createElement("input");
      e.type = "file", e.accept = "application/json", e.onchange = e => {
        let t = e.target.files[0],
          fileReader = new FileReader();
        fileReader.onload = async e => {
          G(true);
          let t = ReactHotToast.U.loading(LinguiCore.f._({
              id: "hdsaJo"
            })),
            result = e.target.result;
          try {
            let e = JSON.parse(result),
              t = (0, ChatUtilitiesApi.md5Hash)(JSON.stringify(e.data));
            if (e.checksum !== t) return void ReactHotToast.U.error(LinguiCore.f._({
              id: "tea9y8"
            }));
            let data = e.data,
              a = await ek(data.trainingFiles || []);
            data.trainingFiles = a, eO(data), ReactHotToast.U.success(LinguiCore.f._({
              id: "PZkaBL"
            }));
          } catch (error) {
            console.error("Failed to import AI agent from JSON", error), ReactHotToast.U.error(error?.userMessage || i18n._(sh));
          } finally {
            G(false), ReactHotToast.U.dismiss(t);
          }
        }, fileReader.readAsText(t);
      }, e.click();
    },
    eC = () => <HeadlessuiReact.k as={"div"} className={"relative -ms-px block"}>
        {[<HeadlessuiReact.b data-element-id={"create-chatacter"} className={"disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors p-2.5 rounded-xl rounded-s-none border-s border-black border-opacity-40 inline-flex justify-center items-center gap-2 overflow-hidden text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 h-10"} disabled={K}>
            {[<span className={"sr-only"}>{<LinguiReact.O id={"aR3Jrq"} />}</span>, <HeroiconsReact24Outline.f className={"w-6 h-6"} aria-hidden={"true"} />]}
          </HeadlessuiReact.b>, <HeadlessuiReact.e data-element-id={"agents-create-menu"} modal={false} className={"absolute end-0 z-20 -me-1 mt-2 origin-top-right rounded-lg bg-white ring-1 shadow-md ring-black ring-opacity-5 dark:ring-white/[15%] focus:outline-none dark:bg-[--main-dark-popup-color]"}>
            {<div className={"p-1"}>
                {<HeadlessuiReact.d>
                    {<button data-element-id={"agents-import-json-menu-item"} className={"rounded-[5px] text-slate-900 px-4 py-2 text-sm flex items-center justify-end gap-2 whitespace-nowrap hover:bg-slate-100 dark:text-white dark:hover:bg-white/20"} onClick={eS} disabled={K}>
                        {K ? LinguiCore.f._({
                id: "hdsaJo"
              }) : <LinguiReact.O id={"Owtkdq"} />}
                      </button>}
                  </HeadlessuiReact.d>}
              </div>}
          </HeadlessuiReact.e>]}
      </HeadlessuiReact.k>,
    eE = (0, React.useCallback)(async e => {
      el(await getCharacterVersions(e));
    }, [getCharacterVersions]);
  return (0, React.useEffect)(() => {
    editingCharacter ? eE(editingCharacter.id) : el([]);
  }, [editingCharacter, eE]), <ReactJsxRuntime.Fragment>
        {[showAddCharacter || editingCharacter ? <div className={"h-full"}>
              {<AgentEditor userCategories={ev} showHeaderButtons={true} shouldSyncTrainingFiles={!!(cloudTokenPayload && syncStats?.apis?.blobv2 && (syncSettingsEnabledMap.characters ?? ChatUtilitiesApi.defaultExportSelections.characters) && (syncSettingsEnabledMap.attachments ?? ChatUtilitiesApi.defaultExportSelections.attachments))} showPreview={false} character={editingCharacter} showMemorySection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("useMemory", chatFeatures)} showMemoryDisabledWarning={!memorySettings?.enableAgent} showTemporaryChatSection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("allowTemporaryChats", chatFeatures)} onCancel={() => {
        setShowAddCharacter(false), setEditingCharacter(null);
      }} onAdd={eO} onUpdate={eb} availableModels={installedModels} allowSelectModelAutoFill={(0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures)} showModelSection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures)} allPlugins={allPlugins} instanceBaseURL={window.location.origin} allowSettingModelParameters={eg} knowledgeBaseTags={knowledgeBaseTags} showKnowledgeBaseSection={!P.serverHostConfig.managed || P.serverHostConfig.allowUserAPIKey} showDynamicContextSection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("allowDynamicContext", chatFeatures)} historyVersions={er} onSelectHistoryVersion={async e => {
        ei(ea.find(t => t.id === e.id));
      }} showUpdateHistory={true} />}
            </div> : <div>
              {[<div data-element-id={"character-list-header"} className={"z-10 px-6 py-4 hidden lg:flex items-center justify-between gap-5 lg:sticky top-0 bg-white dark:bg-[--main-dark-color]"}>
                  {[eN({
          className: "space-y-1"
        }), <div className={"flex gap-2"}>
                      {[ew({
            className: "relative w-full"
          }), eh ? <div className={"antialiased rounded-xl flex justify-start items-center"}>
                            {[<button data-element-id={"create-chatacter"} onClick={() => setShowAddCharacter(true)} className={"text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors py-2.5 text-center justify-center text-sm sm:text-base font-semibold leading-normal rounded-e-none inline-flex items-center gap-2 whitespace-nowrap h-10 px-4 rounded-xl"}>
                                {<LinguiReact.O id={"1DAtaq"} />}
                              </button>, eC()]}
                          </div> : null, ep ? <ThemedButton data-element-id={"agents-browse-button"} onClick={() => W(true)} type={"button"} theme={"slate"}>
                            {<span className={"whitespace-nowrap"}>
                                {<LinguiReact.O id={"kxIENU"} />}
                              </span>}
                          </ThemedButton> : null]}
                    </div>]}
                </div>, eN({
        className: "block lg:hidden px-6 pt-4 space-y-1"
      }), <div data-element-id={"sticky-agent-header-mobile"} className={"block lg:hidden px-6 pt-4 pb-1.5 lg:py-4 bg-white dark:bg-[--main-dark-color] sticky top-0 w-full z-10 space-y-2"}>
                  {[<div className={"justify-between flex gap-2 flex-wrap"}>
                      {[ew({
            className: "relative grow w-full"
          }), eh || ep ? <div className={"justify-end flex gap-2 flex-1"}>
                            {[eh ? <div className={"antialiased rounded-xl flex justify-start items-center w-full sm:w-fit"}>
                                  {[<button data-element-id={"create-chatacter"} onClick={() => setShowAddCharacter(true)} className={"text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors py-2.5 text-center justify-center text-sm sm:text-base font-semibold leading-normal px-4 rounded-xl rounded-e-none inline-flex items-center gap-2 w-full flex-grow self-stretch whitespace-nowrap h-10"}>
                                      {<span>{<LinguiReact.O id={"1DAtaq"} />}</span>}
                                    </button>, eC()]}
                                </div> : null, ep ? <ThemedButton data-element-id={"agents-browse-button"} onClick={() => W(true)} type={"button"} theme={"slate"}>
                                  {<span className={"whitespace-nowrap"}>
                                      {<LinguiReact.O id={"kxIENU"} />}
                                    </span>}
                                </ThemedButton> : null]}
                          </div> : null]}
                    </div>, em || !F ? null : <AgentsMobileCategoryItemView items={ej} onClick={eu} selectedCategory={selectedCategory} />]}
                </div>, renderStaticCategoryNavigation({
        em,
        F,
        ej,
        eu,
        selectedCategory,
        setCharacterListLayout,
        characterListLayout,
        characterListSortBy,
        setCharacterListSortBy,
        setEditingCharacter,
        eo,
        ey,
        S,
        O,
        scheduleSync,
        onShare,
        setDeletedCharacterIDs,
        deleteAllCharacterVersions,
        characterSettings,
        setCharacterSettings,
        eb,
        pinnedCharacterOrder,
        setPinnedCharacterOrder,
        onCharacterSelected,
        allowEditCreate,
        k,
        eh,
        setShowAddCharacter
      })]}
            </div>, ep ? <AgentsStoreDialogView open={Q} setOpen={W} onSelected={e => {
      let t = e.map(e => {
        let t = Y.find(t => t.id === e);
        if (!(ex || []).find(t => t.id === e || t.sourceID === e)) return t;
      }).filter(Boolean).map(e => ({
        ...e,
        id: "a-" + (0, UuidUtilitiesApi.f)(),
        sourceID: e.id
      }));
      S([...(O || []), ...t]), scheduleSync(), t.forEach(e => {
        recordNewCharacterVersion({
          characterID: e.id,
          versionData: e
        });
      }), ReactHotToast.U.success(LinguiCore.f._({
        id: "lXxAVN"
      }));
    }} installedIDs={ex?.flatMap(e => [e.id, e.sourceID]).filter(Boolean) || []} /> : null, <DialogApi.f data-element-id={"agents-history-version-dialog"} max2={true} open={!!es} setOpen={() => {
      ei(null);
    }} showCloseButton={false}>
            {<div className={"min-h-screen"}>
                {es ? <div className={"flex flex-col gap-4"}>
                    {[<TrainingExamples character={es.data} showKnowledgeBaseSection={true} allModels={allModels} />, <div className={"flex gap-2 justify-center"}>
                        {es.id === er[0]?.id ? <button data-element-id={"save-ai-character-changes-button"} onClick={() => {
              ei(null);
            }} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap gap-1 dark:focus-visible:ring-offset-black"}>
                            {<span>{<LinguiReact.O id={"yz7wBu"} />}</span>}
                          </button> : <ReactJsxRuntime.Fragment>
                            {[<button data-element-id={"save-ai-character-changes-button"} onClick={() => {
                if (!es || !editingCharacter) return;
                let e = O.find(e => e.id === editingCharacter.id);
                if (!e) return;
                let t = {
                  ...e,
                  ...es.data,
                  syncedAt: null
                };
                S(s => s.map(s => s.id === e.id ? t : s)), scheduleSync(), recordNewCharacterVersion({
                  characterID: t.id,
                  versionData: t,
                  revertedFromID: es.id
                }), setShowAddCharacter(false), setEditingCharacter(null), ei(null), ReactHotToast.U.success(LinguiCore.f._({
                  id: "sRepeD"
                }));
              }} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap gap-1 dark:focus-visible:ring-offset-black"}>
                                {<span>{<LinguiReact.O id={"vHfdKp"} />}</span>}
                              </button>, <button data-element-id={"agents-history-version-cancel-button"} onClick={() => {
                ei(null);
              }} className={"-me-2 sm:me-0 aspect-square h-fit sm:h-auto sm:aspect-auto inline-flex items-center p-2 sm:px-4 sm:py-2 border border-transparent text-sm font-medium rounded-md text-gray-900 sm:bg-gray-200 dark:text-white hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed dark:focus-visible:ring-offset-black transition-colors whitespace-nowrap gap-1"}>
                                {<span>{<LinguiReact.O id={"dEgA5A"} />}</span>}
                              </button>]}
                          </ReactJsxRuntime.Fragment>}
                      </div>]}
                  </div> : null}
              </div>}
          </DialogApi.f>]}
      </ReactJsxRuntime.Fragment>;
}
