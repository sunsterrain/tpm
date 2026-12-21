import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { renderSidebarBeginningPart } from "./ChatSidebarViews/SidebarBeginningPart.jsx";
import { renderSidebarMiddlePart } from "./ChatSidebarViews/SidebarMiddlePart.jsx";
import * as React from "react";
import { useFolderCategoryExpanded, useFolderList4, cP, useDeletedFolderIDs, useCompactSidebarLine, useSavedFolderOpenState, useSelectedChatSortOption, uc, SidebarThemeHookApi, ApplicationConstantsApi, useSidebarColorHue, ChatUtilitiesApi, uE, InteractionHooksApi, InstalledModelsHookApi, uT, ProviderCatalogApi, DepthView, Translation, LazyRenderContainerApi, SidebarChatItem, UuidUtilitiesApi, Locale, RightToLeftLayoutUtilitiesApi, SidebarIconButtonSection1, MirrorInRtlWidthView, ClockSearchAndUtilityIconsSection1, CloseIconApi, AccountSection1, ListLayoutIconApi, ReactIconsMediumPackApi, HeadlessuiReact, ChevronDownIconApi, HeadlessuiReact5, WidthHeightView22, ArchiveBoxIconApi, SkillInstallationDialogSection1, WidthHeightView18, TrashIconApi, ChatPageView25, ChevronLeftIconApi, ChevronRightIconApi, WidthHeightView21, MoreVerticalIconApi, FillSecondaryfillView7, FillSecondaryfillView8, DataView, NavSecuritySectionView } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { DataCustomHandlePositionView } from "./DataCustomHandlePositionView.jsx";
import { ChatFolder } from "./ChatFolder.jsx";
import { FolderRenderHeaderView } from "./FolderRenderHeaderView.jsx";
import { IconIconPositionView } from "./IconIconPositionView.jsx";
import { WidthHeightView7 } from "./WidthHeightView7.jsx";
import { UserProfileImageView } from "./UserProfileImageView.jsx";
import { ChatFilterSort } from "./ChatFilterSort.jsx";
import { SetFolderOpenStateSetFolderListView } from "./SetFolderOpenStateSetFolderListView.jsx";
import { RemindUnsyncedChatsReviewButtonView } from "./RemindUnsyncedChatsReviewButtonView.jsx";
import { OnboardingChecklist } from "./OnboardingChecklist.jsx";
import { ApiKeysUnlockButtonView } from "./ApiKeysUnlockButtonView.jsx";
import { UpgradeOfferBadgeView } from "./UpgradeOfferBadgeView.jsx";
import * as StyledJsxStyle from "styled-jsx/style";
import { FolderSelectDialogView } from "./FolderSelectDialogView.jsx";
import { FolderDeleteDialogView } from "./FolderDeleteDialogView.jsx";
import { ChatTagsDialogView } from "./ChatTagsDialogView.jsx";
export function createChatSidebar() {
  return (0, React.memo)(function ({
    chats,
    syncFailureReasonByChatID,
    searchChats,
    moveChatsToFolder,
    chatsLoaded,
    chatID,
    onArchiveChat,
    onArchiveMultipleChats,
    onUnarchiveChat,
    onUnarchiveMultipleChats,
    onDeleteChats,
    onEditChatTitle,
    onNewChatRequested,
    onCreateNewChatInFolder,
    onChatSelected,
    setSidebarOpen,
    hostConfig,
    onToggleFavorite,
    globalLoading = {},
    onUpdateChatTags,
    onDuplicateChat,
    onProfileClick,
    onExportChats,
    setOpenDecrypt,
    setOpenAPIKeysPopup,
    setOpenCloudLoginPopup,
    licenseVerified,
    setOpenBuy,
    onProjectSettingsClick,
    onOpenShareChatPopup,
    licensePlan,
    viewArchivedChats,
    setViewArchivedChats,
    cloudTokenPayload,
    onReviewUnsyncedChats,
    getAgentByID,
    setOpenSecurityPopup
  }) {
    let [folderCategoryExpanded, setFolderCategoryExpanded] = useFolderCategoryExpanded(true),
      [W, H] = (0, React.useState)(false),
      [K, V] = (0, React.useState)(""),
      [Y, J] = (0, React.useState)(null),
      [folderList4, setFolderList4] = useFolderList4([]),
      Q = (0, React.useCallback)(e => {
        setFolderList4(t => cP("function" == typeof e ? e(t) : e));
      }, [setFolderList4]),
      [deletedFolderIDs, setDeletedFolderIDs] = useDeletedFolderIDs([]),
      [es, ea] = (0, React.useState)(null),
      [compactSidebarLine] = useCompactSidebarLine(false),
      [savedFolderOpenState, setSavedFolderOpenState] = useSavedFolderOpenState({}),
      [selectedChatSortOption, setSelectedChatSortOption] = useSelectedChatSortOption(uc),
      [ed, ec] = (0, React.useState)(null),
      [eu, em] = (0, React.useState)(null),
      [chat, setChat] = (0, React.useState)(null),
      [ep, eg] = (0, React.useState)(new Set()),
      [eb] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
      [sidebarColorHue] = useSidebarColorHue(ChatUtilitiesApi.zB),
      ev = Number.isInteger(hostConfig?.sidebarColorHue) ? hostConfig.sidebarColorHue : sidebarColorHue,
      ew = (0, React.useCallback)(({
        onFolderSelected,
        excludedFolderIDs = []
      }) => {
        ec({
          onFolderSelected,
          excludedFolderIDs
        });
      }, []),
      ey = (0, React.useCallback)(e => {
        ew({
          onFolderSelected: async t => {
            await moveChatsToFolder([e.id], "ROOT" === t ? null : t);
          }
        });
      }, [ew, moveChatsToFolder]),
      ek = (0, React.useCallback)((e, t) => {
        Q(s => {
          let a = (0, ChatUtilitiesApi.asArray)(s).findIndex(t => t.id === e);
          if (-1 === a) return s;
          let n = [...s];
          return n[a] = {
            ...n[a],
            parentID: "ROOT" === t ? null : t,
            updatedAt: new Date(),
            syncedAt: null
          }, n;
        });
      }, [Q]),
      eN = (0, React.useCallback)(e => {
        let t = (e, s) => {
            let a = [];
            for (let n of s.filter(t => t.parentID === e)) a.push(n.id), a.push(...t(n.id, s));
            return a;
          },
          s = t(e.id, (0, ChatUtilitiesApi.asArray)(folderList4));
        ew({
          onFolderSelected: async t => {
            ek(e.id, t);
          },
          excludedFolderIDs: [e.id, ...s]
        });
      }, [ew, ek, folderList4]),
      eC = (0, React.useCallback)(async e => {
        ed?.onFolderSelected && (await ed.onFolderSelected(e)), ec(null);
      }, [ed]),
      e_ = (0, React.useMemo)(() => chats.filter(e => viewArchivedChats ? e.archivedAt : !e.archivedAt), [chats, viewArchivedChats]),
      eO = (0, React.useMemo)(() => chats.filter(e => e.archivedAt), [chats]),
      eS = (0, React.useMemo)(() => uE(e_, selectedChatSortOption), [e_, selectedChatSortOption]),
      [eL, eM] = (0, React.useState)({
        filteredChats: eS,
        highlighted: {}
      }),
      eI = (0, InteractionHooksApi.k)(K, 500),
      [tags, setTags] = (0, React.useState)([]),
      [selectedModelIDs, setSelectedModelIDs] = (0, React.useState)([]),
      {
        allModels
      } = (0, InstalledModelsHookApi.f)(),
      eU = (0, React.useMemo)(() => {
        let e = new Map();
        for (let t of e_) for (let s of uT(t)) {
          if (!s || e.has(s)) continue;
          let a = allModels.find(e => e.id === s) || ProviderCatalogApi.Q.find(e => e.id === s),
            n = t.modelInfo?.id === s ? t.modelInfo : null;
          e.set(s, {
            id: s,
            title: a?.title || n?.title || s,
            iconUrl: a?.iconUrl || n?.iconUrl
          });
        }
        return Array.from(e.values()).sort((e, t) => e.title.localeCompare(t.title));
      }, [e_, allModels]),
      eR = (0, InteractionHooksApi.l)(),
      [eF, eB] = (0, React.useState)(false),
      [eq, eW] = (0, React.useState)([]),
      [eH, eG] = (0, React.useState)({}),
      [eK, eV] = (0, React.useState)([]),
      [e$, eY] = (0, React.useState)(false);
    (0, React.useEffect)(() => {
      let e;
      if (e$) return e = setTimeout(() => {
        eY(false);
      }, 2e3), () => {
        clearTimeout(e);
      };
    }, [e$]), (0, React.useEffect)(() => {
      H(true);
    }, []), (0, React.useEffect)(() => {
      !eR && K.trim().length < 2 && eM({
        filteredChats: eS,
        highlighted: {}
      });
    }, [eS, K]), (0, React.useEffect)(() => {
      eR || (async () => {
        if (eI.trim().length >= 2) {
          let e = await searchChats(eI, {
              onFilter: e => viewArchivedChats ? e.archivedAt : !e.archivedAt
            }),
            t = uE(e.filteredChats, selectedChatSortOption);
          eM({
            ...e,
            filteredChats: t
          });
        }
      })();
    }, [searchChats, eS, eI, viewArchivedChats, selectedChatSortOption]);
    let eJ = async () => {
        (await onNewChatRequested()) !== chatID && (0, ChatUtilitiesApi.isWideViewport)() || setSidebarOpen(false), setTimeout(() => {
          let e = document.getElementById("chat-input-textbox");
          e && e.focus();
        }, 100);
      },
      eZ = e => {
        Q(t => {
          let s = (0, ChatUtilitiesApi.asArray)(t).findIndex(t => t.id === e.id),
            a = [...t];
          return a[s] = {
            ...e,
            updatedAt: new Date(),
            syncedAt: null
          }, a;
        });
      },
      eX = (0, React.useCallback)((e, t) => {
        let s = [];
        for (let a of t.filter(t => t.parentID === e)) s.push(a.id), s.push(...eX(a.id, t));
        return s;
      }, []),
      eQ = (0, React.useCallback)(e => {
        let t = [e, ...eX(e, (0, ChatUtilitiesApi.asArray)(folderList4))],
          s = e_.filter(e => t.includes(e.folderID)),
          a = t.length - 1;
        return {
          chatsCount: s.length,
          subfoldersCount: a
        };
      }, [eX, folderList4, e_]),
      e0 = (0, React.useCallback)(e => {
        let t = [e, ...eX(e, (0, ChatUtilitiesApi.asArray)(folderList4))];
        setDeletedFolderIDs(e => [...e, ...t]), Q((0, ChatUtilitiesApi.asArray)(folderList4).filter(e => !t.includes(e.id)));
        let s = e_.filter(e => t.includes(e.folderID)).map(e => e.id);
        s.length > 0 && onDeleteChats(s);
      }, [eX, folderList4, e_, onDeleteChats, setDeletedFolderIDs, Q]),
      e1 = () => {
        eB(false), eW([]);
      },
      e2 = (0, React.useCallback)((e, t) => {
        let s = es ? eK.findIndex(e => e === es) : -1,
          a = eK.findIndex(t => t === e);
        t.shiftKey && -1 !== s && s !== a ? eW(e => {
          let t = s < a ? eK.slice(s, a + 1) : eK.slice(a, s + 1),
            n = !!eq.find(e => e === es),
            i = e.filter(e => !t.includes(e));
          return n && (i = [...i, ...t]), i;
        }) : eW(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]), ea(e);
      }, [eK, es, eq]),
      e5 = (0, React.useMemo)(() => eF ? (e, t) => {
        eF && e2(e.id, t);
      } : null, [e2, eF]),
      e4 = (0, React.useCallback)(e => onDeleteChats([e]), [onDeleteChats]),
      e3 = (0, React.useCallback)(e => setTags([e]), []),
      e6 = (0, React.useCallback)(e => {
        setChat(e);
      }, []),
      e7 = (0, React.useCallback)(e => onExportChats([e]), [onExportChats]),
      e8 = (0, React.useCallback)(e => {
        (onChatSelected(e, {
          search: K
        }), (0, ChatUtilitiesApi.isWideViewport)()) ? e.id === chatID && (setSidebarOpen(false), setTimeout(() => {
          let e = document.getElementById("chat-input-textbox");
          e && e.focus();
        }, 200)) : setSidebarOpen(false);
      }, [onChatSelected, K, setSidebarOpen, chatID]),
      {
        filteredChats,
        highlighted
      } = (0, React.useMemo)(() => {
        let e = tags.map(e => e.name),
          t = eL.filteredChats.filter(t => {
            let s = !e.length || t.tags?.find(t => e.includes(t.name)),
              a = !selectedModelIDs.length || uT(t).some(e => selectedModelIDs.includes(e));
            return s && a;
          });
        return {
          ...eL,
          filteredChats: t
        };
      }, [eL, tags, selectedModelIDs]),
      ta = (0, React.useMemo)(() => {
        let e = {
          ROOT: []
        };
        for (let t of (0, ChatUtilitiesApi.asArray)(folderList4)) e[t.id] = [];
        return filteredChats.forEach(t => {
          t.folderID && e[t.folderID] ? e[t.folderID].push(t) : e.ROOT.push(t);
        }), e;
      }, [filteredChats, folderList4]),
      tn = (0, React.useMemo)(() => (0, ChatUtilitiesApi.Jc)((0, ChatUtilitiesApi.asArray)(folderList4)).map(e => {
        let t = (ta[e.id] || []).length + (e.children?.length || 0);
        return {
          ...e,
          childrenCount: t
        };
      }), [folderList4, ta]),
      ti = (0, React.useCallback)(e => {
        if (!e.parentID) return true;
        let t = tn.find(t => t.id === e.parentID);
        return !t || !!savedFolderOpenState[t.id] && ti(t);
      }, [tn, savedFolderOpenState]),
      tr = (0, React.useMemo)(() => tn.filter(e => ti(e)).filter(e => {
        let t = ta[e.id] || [];
        return !K && !tags.length && !selectedModelIDs.length && !viewArchivedChats || !!t.length;
      }), [tn, ta, ti, K, tags, selectedModelIDs, viewArchivedChats]),
      tl = (0, React.useCallback)(e => {
        let t = eQ(e.id);
        0 === t.chatsCount && 0 === t.subfoldersCount ? e0(e.id) : em({
          folder: e,
          onConfirmed: () => {
            e0(e.id);
          }
        });
      }, [eQ, e0]),
      to = (0, React.useMemo)(() => chats.find(e => e.id === chatID), [chats, chatID]);
    if ((0, React.useEffect)(() => {
      if (!to) return;
      let e = to.folderID && ta[to.folderID] ? to.folderID : "ROOT",
        t = (ta[e] || [])?.findIndex(e => e.id === to.id);
      if (t < 0) return;
      let {
        start = 0,
        end = 19
      } = eH[e] || {};
      t >= start && t <= end || eG(s => ({
        ...s,
        [e]: {
          start: t,
          end: Math.min(ta[e].length - 1, t + 20)
        }
      }));
    }, [ta, to, eH]), (0, React.useEffect)(() => {
      eV(() => [...(0, ChatUtilitiesApi.asArray)(folderList4).map(e => ta[e.id] || []), ta.ROOT || []].flat().map(e => e.id));
    }, [ta, folderList4]), !W) return null;
    let td = K.trim().length >= 2,
      tc = (e, s) => {
        var a;
        let n,
          l = ta[e] || [];
        return <ReactJsxRuntime.Fragment>
            {[eH[e]?.start && !td ? <div className={"relative p-2"} style={{
            paddingInlineStart: `calc(${16 * s}px)`
          }}>
                  {[<DepthView depth={s} />, <button data-element-id={"sidebar-show-earlier-chats-button"} data-element-key={e} onClick={() => {
              eG(t => ({
                ...t,
                [e]: {
                  ...t[e],
                  start: Math.max(0, (t[e]?.start || 0) - 20)
                }
              }));
            }} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90" : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90", "flex items-center justify-center w-full py-2 transition-colors text-xs rounded-lg ms-2")}>
                      {<Translation.O id={"d4CyQZ"} values={{
                0: eH[e]?.start
              }} />}
                    </button>]}
                </div> : null, l.slice(td ? 0 : eH[e]?.start || 0, eH[e]?.end + 1 || 20).map((a, n) => (({
            chat: e,
            draggableContainer,
            initialInView,
            depth = 0
          }) => <DataCustomHandlePositionView id={e.id} data={{
            chat: e,
            depth,
            container: draggableContainer
          }} key={e.id}>
                      {<LazyRenderContainer className={"flex"} minHeight={compactSidebarLine ? 36 : 56} initialInView={initialInView} key={e.id}>
                          {<SidebarChatItem chat={e} onMoveToFolder={ey} thin={compactSidebarLine} onToggleFavorite={onToggleFavorite} highlightedTitle={highlighted[e.id]?.title} highlightedPreview={highlighted[e.id]?.preview} onSelect={e8} selected={e.id === chatID} syncFailureReason={syncFailureReasonByChatID?.get(e.id)} onDelete={e4} onArchive={onArchiveChat} onUnarchive={onUnarchiveChat} onEditName={onEditChatTitle} loading={globalLoading[e.id]} checked={eq?.includes(e.id)} onCheck={e5} overrideBotAvatarURL={hostConfig && hostConfig.useLogoAsChatAvatar ? hostConfig.botAvatarURL : void 0} fallbackAvatarURL={hostConfig.botAvatarURL} onSelectTag={e3} onExport={e7} onDuplicate={onDuplicateChat} onOpenShareChatPopup={onOpenShareChatPopup} onOpenTagsPopup={e6} showShareMenu={(0, ChatUtilitiesApi.isChatFeatureEnabled)("actionButtons.share", hostConfig.chatFeatures)} depth={depth} />}
                        </LazyRenderContainer>}
                    </DataCustomHandlePositionView>)({
            chat: a,
            draggableContainer: e,
            initialInView: n < 10,
            depth: s
          })), (a = l.length, (n = eH[e]?.end || 19) < a - 1 ? <div className={"relative p-2"} style={{
            paddingInlineStart: `calc(${16 * s}px)`
          }}>
                  {[<DepthView depth={s} />, <button data-element-id={"sidebar-show-more-chats-button"} data-element-key={e} onClick={() => {
              eG(t => ({
                ...t,
                [e]: {
                  ...t[e],
                  end: Math.min(n + 20, a - 1)
                }
              }));
            }} className={(0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "hover:bg-white/10 active:bg-white/15 text-white/70 hover:text-white/90" : "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/15 text-slate-900/70 hover:text-slate-900/90 dark:text-white/70 dark:hover:text-white/90", "flex items-center justify-center w-full py-2 transition-colors text-xs rounded-lg ms-2")}>
                      {<Translation.O id={"d4CyQZ"} values={{
                0: a - 1 - n
              }} />}
                    </button>]}
                </div> : null)]}
          </ReactJsxRuntime.Fragment>;
      },
      tu = (e, t) => <ChatFolder folder={e} depth={e.depth} onProjectSettingsClick={onProjectSettingsClick} onEdit={eZ} onDeleteFolder={tl} onMoveToFolder={eN} dragHandle={t} onAddNewChat={() => onCreateNewChatInFolder(e)} onAddNewFolder={() => {
        var t;
        let s;
        return t = e.id, s = "fo-" + (0, UuidUtilitiesApi.f)(), void (Q(e => {
          let a = [...e].sort((e, t) => (e.order || 0) - (t.order || 0)),
            n = a.findIndex(e => e.id === t);
          if (-1 === n) return [{
            id: s,
            title: Locale.f._({
              id: "cD8LMQ"
            }),
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
            parentID: t
          }, ...a].map((e, t) => ({
            ...e,
            order: t
          }));
          let i = n + 1;
          for (; i < a.length && a[i].parentID === t;) i++;
          let r = {
            id: s,
            title: Locale.f._({
              id: "cD8LMQ"
            }),
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
            parentID: t
          };
          return [...a.slice(0, i), r, ...a.slice(i)].map((e, t) => ({
            ...e,
            order: t
          }));
        }), setSavedFolderOpenState(e => ({
          ...e,
          [t]: true
        })), eg(e => new Set([...e, s])));
      }} getAgentByID={getAgentByID} isNewlyCreated={ep.has(e.id)} onEditStarted={() => {
        eg(t => {
          let s = new Set(t);
          return s.delete(e.id), s;
        });
      }} open={savedFolderOpenState[e.id] ?? false} setOpen={t => setSavedFolderOpenState(s => ({
        ...s,
        [e.id]: t
      }))} compactStyle={compactSidebarLine} />,
      tm = e => <FolderRenderHeaderView folder={e} renderHeader={tu} key={e.id}>
          {savedFolderOpenState[e.id] ? <ReactJsxRuntime.Fragment>
              {[tr.filter(t => t.parentID === e.id).map(tm), tc(e.id, e.depth + 1)]}
            </ReactJsxRuntime.Fragment> : null}
        </FolderRenderHeaderView>,
      th = !(0, ChatUtilitiesApi.isChatFeatureEnabled)("showWorkspaceBar", hostConfig.chatFeatures);
    return <div onTouchMove={e => {
      !Y || -100 > (0, RightToLeftLayoutUtilitiesApi.f)(e.touches[0].clientX - Y) && window.getSelection()?.toString?.() === "" && setSidebarOpen(false);
    }} onTouchStart={e => {
      J(e.touches[0].clientX);
    }} onTouchEnd={() => {
      J(null);
    }} className={"jsx-7078ffb922cb3c38 flex min-h-0 flex-1 flex-col bg-gray-800 max-w-[100vw] hide-when-print"}>
        {[<div id={"navbar"} className={"jsx-7078ffb922cb3c38 flex flex-1 flex-col"}>
            {<nav data-element-id={"side-bar-background"} className={"jsx-7078ffb922cb3c38 " + ((0, ChatUtilitiesApi.joinClassNames)("always-dark" === eb ? "bg-[color:--sidebar-color]" : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]", "flex flex-col h-[calc(100dvh)] md:h-svh md:ps-[--workspace-width] pb-[--workspace-height] md:pb-0") || "")}>
                {[renderSidebarBeginningPart({
            eb,
            eJ,
            ev,
            hostConfig,
            onProfileClick,
            th,
            setSidebarOpen,
            K,
            V,
            eF,
            e1,
            eB,
            tags,
            setTags,
            eU,
            selectedModelIDs,
            setSelectedModelIDs,
            selectedChatSortOption,
            setSelectedChatSortOption,
            eq,
            filteredChats,
            eW,
            ew,
            moveChatsToFolder,
            viewArchivedChats,
            onUnarchiveMultipleChats,
            onArchiveMultipleChats,
            onExportChats,
            e$,
            onDeleteChats,
            eY
          }), renderSidebarMiddlePart({
            chatsLoaded,
            K,
            viewArchivedChats,
            setViewArchivedChats,
            eb,
            eO,
            tr,
            setFolderCategoryExpanded,
            folderCategoryExpanded,
            Q,
            eg,
            folderList4,
            setSavedFolderOpenState,
            filteredChats,
            moveChatsToFolder,
            tm,
            compactSidebarLine,
            tc
          }), <div className={"jsx-7078ffb922cb3c38 flex-shrink-0"}>
                    {[<RemindUnsyncedChatsReviewButtonView cloudTokenPayload={cloudTokenPayload} onReview={onReviewUnsyncedChats} />, hostConfig.managed ? null : <OnboardingChecklist setOpenAPIKeysPopup={setOpenAPIKeysPopup} setOpenCloudLoginPopup={setOpenCloudLoginPopup} setOpenBuy={setOpenBuy} licenseVerified={licenseVerified} setSidebarOpen={setSidebarOpen} />, hostConfig.metadata?.isDemoInstance ? <div className={"jsx-7078ffb922cb3c38 text-center text-xs text-gray-500 my-1"}>
                          {<Translation.O id={"SCsFmd"} />}
                        </div> : null, <ApiKeysUnlockButtonView setOpenDecrypt={setOpenDecrypt} />, th && setOpenSecurityPopup ? <NavSecuritySectionView hostConfig={hostConfig} isAlwaysDark={"always-dark" === eb} onOpen={() => setOpenSecurityPopup(true)} /> : null, <UpgradeOfferBadgeView hostConfig={hostConfig} licenseVerified={licenseVerified} licensePlan={licensePlan} setOpenBuy={setOpenBuy} />]}
                  </div>]}
              </nav>}
          </div>, <StyledJsxStyle.default id={"7078ffb922cb3c38"}>
            {"#navbar.jsx-7078ffb922cb3c38{--lightningcss-light: ;--lightningcss-dark:initial;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}"}
          </StyledJsxStyle.default>, <FolderSelectDialogView open={!!ed} setOpen={e => {
        e || ec(null);
      }} folders={tn} onFolderSelected={eC} excludedFolderIDs={ed?.excludedFolderIDs || []} />, <FolderDeleteDialogView open={!!eu} setOpen={e => {
        e || em(null);
      }} folder={eu?.folder} onConfirmed={eu?.onConfirmed} getDeletionCounts={eQ} />, <ChatTagsDialogView chat={chat} open={!!chat} setOpen={e => {
        e || setChat(null);
      }} onUpdateTags={onUpdateChatTags} />]}
      </div>;
  });
}
