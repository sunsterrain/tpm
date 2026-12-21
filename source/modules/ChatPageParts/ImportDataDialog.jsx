import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { renderImportDataDialog } from "./ImportDataDialogViews/ImportDataDialog.jsx";
import * as React from "react";
import { Translation, SyncResponseParserSection1, UserCharactersHookApi, useFolderList3, InstalledPluginsHookApi, useKeyboardShortcuts7, ChatUtilitiesApi, useDefaultModel2, useDefaultSystemMessage2, DefaultModelParametersHookApi, useStreaming2, useAutomaticTitle2, useSuggestKeywords, useSearchEngine2, useUserProfiles3, useCustomModels3, useHiddenButtons2, useActionButtonsLabel, useCustomSearchEngineID, useCustomSearchAPIKey, useUserPluginSettings3, usePluginPresets2, useCharacterSettings3, usePromptSettings2, useUserInstalledModelIDs, cc, cd, UuidUtilitiesApi, BuiltInPluginCatalogApi, ChatStorageSection6, ApplicationConstantsApi, ObjectPathPatcherApi, ChatUtilitiesSection2, ChatStorageSection8, StorageApi, Locale, cm, dQ, ch, WidthHeightView20, ChatStorageSection15, ChatStorageApi, ChatbotIconApi, FolderIconApi, cu, DialogApi, ImageUploaderSection1, LoadingSpinnerApi, SidebarIconButtonApi, AlertCircleIconApi, WarningTriangleIconApi, LazyRenderContainerApi, Highlight, ThemedButtonApi } from "../ChatPage.jsx";
export function ImportDataDialog({
  open,
  setOpen,
  data,
  onImportDone
}) {
  let [n, i] = (0, React.useState)([]),
    {
      i18n
    } = (0, Translation.z)(),
    [l, o] = (0, SyncResponseParserSection1.f)([]),
    [d, c] = (0, UserCharactersHookApi.f)(null),
    [folderList3, setFolderList3] = useFolderList3([]),
    [x, p] = (0, InstalledPluginsHookApi.f)(null),
    [keyboardShortcuts7, setKeyboardShortcuts7] = useKeyboardShortcuts7(ChatUtilitiesApi.keyboardShortcuts),
    [defaultModel2, setDefaultModel2] = useDefaultModel2(ChatUtilitiesApi.defaultModelId),
    [defaultSystemMessage2, setDefaultSystemMessage2] = useDefaultSystemMessage2(ChatUtilitiesApi.defaultSystemPrompt),
    {
      setDefaultModelParameters
    } = (0, DefaultModelParametersHookApi.f)(),
    [streaming2, setStreaming2] = useStreaming2(true),
    [automaticTitle2, setAutomaticTitle2] = useAutomaticTitle2(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [searchEngine2, setSearchEngine2] = useSearchEngine2("google"),
    [userProfiles3, setUserProfiles3] = useUserProfiles3([]),
    [customModels3, setCustomModels3] = useCustomModels3([]),
    [hiddenButtons2, setHiddenButtons2] = useHiddenButtons2(ChatUtilitiesApi.defaultUnpinnedActions),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [customSearchEngineID, setCustomSearchEngineID] = useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings3, setUserPluginSettings3] = useUserPluginSettings3({}),
    [pluginPresets2, setPluginPresets2] = usePluginPresets2([]),
    [characterSettings3, setCharacterSettings3] = useCharacterSettings3({}),
    [promptSettings2, setPromptSettings2] = usePromptSettings2({}),
    [userInstalledModelIDs, setUserInstalledModelIDs] = useUserInstalledModelIDs(ChatUtilitiesApi.suggestedModelIds),
    [er, el] = (0, React.useState)(""),
    [eo, ed] = (0, React.useState)([]),
    [ec, eu] = (0, React.useState)(cc),
    [em, eh] = (0, React.useState)(false),
    [ex, ep] = (0, React.useState)(false),
    ef = async () => {
      try {
        let e = data?.success,
          t = (0, ChatUtilitiesApi.cloneValue)(e.data || {
            chats: e.chats
          });
        if (cd(t)) return;
        ep(true);
        let i = new Map(),
          r = new Map(),
          h = new Map(),
          g = new Map(),
          b = new Map(),
          v = new Map(),
          y = (e, t) => {
            if (!t.has(e)) {
              let s = (0, UuidUtilitiesApi.f)();
              t.set(e, s);
              let a = v.get(e) || [];
              a.push(s), v.set(e, a);
            }
            return t.get(e);
          };
        for (let [e, a] of (t.userPrompts?.forEach(e => {
          let t = "pr-" + (0, UuidUtilitiesApi.f)();
          i.set(e.id, t), e.id = t, e.syncedAt = null, delete e.deletedAt;
        }), (t.userCharacters || []).forEach(e => {
          let t = "a-" + (0, UuidUtilitiesApi.f)();
          r.set(e.id, t), e.id = t, e.syncedAt = null, delete e.deletedAt;
        }), t.folders?.forEach(e => {
          let t = (0, UuidUtilitiesApi.f)();
          h.set(e.id, t), e.id = t, e.syncedAt = null, delete e.deletedAt;
        }), t.installedPlugins?.forEach(e => {
          let t = (0, UuidUtilitiesApi.f)();
          g.set(e.uuid, t), b.set(e.id, t), !e.sourceUUID && BuiltInPluginCatalogApi.default.some(t => t.uuid === e.uuid) && (e.sourceUUID = e.uuid), e.uuid = t, e.syncedAt = null, delete e.deletedAt, data?.attachmentsFile && e.skill?.localBlobID && (e.skill.localBlobID = y(e.skill.localBlobID, new Map()), delete e.skill.sync);
        }), t.userCharacters?.forEach(e => {
          if (Object.values(e.assignedPlugins || {}).forEach(e => {
            if (!e) return;
            let t = e.uuid ? g.get(e.uuid) : b.get(e.id);
            t && (e.uuid = t);
          }), data?.attachmentsFile) {
            let t = new Map();
            e.trainingFiles?.forEach(e => {
              e.metadata?.localBlobID && (e.metadata.localBlobID = y(e.metadata.localBlobID, t));
            });
          }
        }), t.folders?.forEach(e => {
          if (e.parentID = h.get(e.parentID) || e.parentID, e.settings?.assignedAgentID && (e.settings.assignedAgentID = r.get(e.settings.assignedAgentID) || e.settings.assignedAgentID), data?.attachmentsFile) {
            let t = new Map();
            e.settings?.files?.forEach(e => {
              e.metadata?.localBlobID && (e.metadata.localBlobID = y(e.metadata.localBlobID, t));
            });
          }
        }), [["characterSettings", r], ["promptSettings", i]])) t[e] && (t[e] = Object.fromEntries(Object.entries(t[e]).map(([e, t]) => [a.get(e) || e, t])));
        Array.isArray(t.pluginPresets) && t.pluginPresets.forEach(e => {
          e.id = (0, UuidUtilitiesApi.f)(), e.pluginUUIDs = e.pluginUUIDs?.map(e => g.get(e) || e);
        }), t.chats?.forEach(e => {
          let t = (0, ChatUtilitiesApi.createShortId)();
          if (e.id = t, e.chatID = t, e.syncedAt = null, delete e.deletedAt, delete e.syncMetadata, delete e.savedControllerState, e.folderID = h.get(e.folderID) || e.folderID, e.character && (e.character.id = r.get(e.character.id) || e.character.id), e.linkedPlugins?.forEach(e => {
            e.uuid = g.get(e.uuid) || e.uuid;
          }), (0, ChatStorageSection6.q)(e).forEach(({
            message
          }) => {
            message.inlineCharacterInfo && (message.inlineCharacterInfo.id = r.get(message.inlineCharacterInfo.id) || message.inlineCharacterInfo.id), message.pluginUUID && (message.pluginUUID = g.get(message.pluginUUID) || message.pluginUUID), message.tool_calls?.forEach(e => {
              e.pluginUUID && (e.pluginUUID = g.get(e.pluginUUID) || e.pluginUUID);
            }), Array.isArray(message.content) && message.content.forEach(e => {
              e?.type === ApplicationConstantsApi.o && e.skillUUID && (e.skillUUID = g.get(e.skillUUID) || e.skillUUID);
            });
          }), Object.values(e.attachmentRegistry || {}).forEach(e => {
            e?.source?.pluginUUID && (e.source.pluginUUID = g.get(e.source.pluginUUID) || e.source.pluginUUID);
          }), data?.attachmentsFile) {
            let t = new Map();
            for (let s of (0, ChatStorageSection6.O)(e)) {
              let a = y(s.localBlobID, t);
              for (let t of [s.path, s.duplicateBlobPath].filter(Boolean)) if (!(0, ObjectPathPatcher)({
                object: e,
                path: t,
                patch: e => ({
                  metadata: {
                    ...e.metadata,
                    localBlobID: a
                  }
                })
              })) throw Error(`Content not found for imported blob at path: ${t}`);
            }
          }
        }), data?.attachmentsFile && (await (0, ChatUtilitiesSection2.w)(data?.attachmentsFile, async (e, t) => {
          if (e.startsWith("attachments/")) {
            let s = e.replace("attachments/", "").replace(".blob", ""),
              a = new Blob([t], {
                type: t.type || "application/octet-stream"
              });
            for (let e of v.get(s) || [(0, UuidUtilitiesApi.f)()]) await (0, ChatStorageSection8.y)({
              blob: a,
              id: e
            });
          }
        })), t.chats?.length > 0 && (await (0, StorageApi.T)().setMany(t.chats.map(e => ["CHAT_" + e.chatID, e])));
        let C = [];
        if (t.folders?.length) {
          let e = {};
          folderList3.forEach(t => {
            e[t.id] = t;
          }), t.folders.forEach(t => {
            e[t.id] = t;
          }), C = Object.values(e), setFolderList3(C);
        }
        let O = [];
        if (t.userPrompts?.length) {
          let e = {};
          l.forEach(t => {
            e[t.id] = t;
          }), t.userPrompts.forEach(t => {
            e[t.id] = t;
          }), O = Object.values(e), o(O);
        }
        let L = [];
        if (t.userCharacters?.length) {
          let e = {};
          d.forEach(t => {
            e[t.id] = t;
          }), t.userCharacters.forEach(t => {
            e[t.id] = t;
          }), L = Object.values(e), c(L);
        }
        let I = [];
        if (t.installedPlugins?.length) {
          let e = {};
          x.forEach(t => {
            e[t.uuid] = t;
          }), t.installedPlugins.forEach(t => {
            e[t.uuid] = t;
          }), I = Object.values(e), p(I);
        }
        let E = [];
        if (t.customModels?.length) {
          let e = {};
          customModels3.forEach(t => {
            e[t.id] = t;
          }), t.customModels.forEach(t => {
            e[t.id] = t;
          }), E = Object.values(e), setCustomModels3(E);
        }
        let T = [];
        if (t.userProfiles?.length) {
          let e,
            {
              userProfiles
            } = (0, ChatUtilitiesApi.qk)(t.userProfiles),
            a = {};
          userProfiles3.forEach(t => {
            a[t.id] = t, t.isCurrent && (e = t);
          }), userProfiles.forEach(e => {
            a[e.id] = e;
          }), e && (a[e.id].isCurrent = true), T = Object.values(a), setUserProfiles3(T);
        }
        let R = {
          customSearchEngineID: setCustomSearchEngineID,
          customSearchAPIKey: setCustomSearchAPIKey,
          userPluginSettings: e => {
            setUserPluginSettings3(t => ({
              ...t,
              ...e
            }));
          },
          pluginPresets: e => {
            Array.isArray(e) && setPluginPresets2(t => [...t.filter(t => !e.some(e => e.id === t.id)), ...e]);
          },
          hiddenButtons: setHiddenButtons2,
          actionButtonsLabel: setActionButtonsLabel,
          streaming: setStreaming2,
          automaticTitle: setAutomaticTitle2,
          suggestKeywords: setSuggestKeywords,
          searchEngine: setSearchEngine2,
          defaultModel: setDefaultModel2,
          defaultSystemMessage: setDefaultSystemMessage2,
          defaultModelParameters: e => {
            setDefaultModelParameters(t => ({
              ...t,
              ...e
            }));
          },
          defaultTemperature: e => {
            setDefaultModelParameters(t => ({
              ...t,
              temperature: e
            }));
          },
          defaultPresencePenalty: e => {
            setDefaultModelParameters(t => ({
              ...t,
              presencePenalty: e
            }));
          },
          defaultFrequencyPenalty: e => {
            setDefaultModelParameters(t => ({
              ...t,
              frequencyPenalty: e
            }));
          },
          defaultTopP: e => {
            setDefaultModelParameters(t => ({
              ...t,
              topP: e
            }));
          },
          defaultTopK: e => {
            setDefaultModelParameters(t => ({
              ...t,
              topK: e
            }));
          },
          defaultMaxTokens: e => {
            setDefaultModelParameters(t => ({
              ...t,
              maxTokens: e
            }));
          },
          defaultSafetySettings: e => {
            setDefaultModelParameters(t => ({
              ...t,
              safetySettings: e
            }));
          },
          defaultPromptCachingEnabled: e => {
            setDefaultModelParameters(t => ({
              ...t,
              promptCachingEnabled: e
            }));
          },
          defaultContextLimit: e => {
            setDefaultModelParameters(t => ({
              ...t,
              contextLimit: e
            }));
          },
          defaultReasoningEffort: e => {
            setDefaultModelParameters(t => ({
              ...t,
              reasoningEffort: e
            }));
          },
          keyboardShortcuts: setKeyboardShortcuts7,
          characterSettings: e => {
            setCharacterSettings3(t => ({
              ...t,
              ...e
            }));
          },
          promptSettings: e => {
            setPromptSettings2(t => ({
              ...t,
              ...e
            }));
          },
          userInstalledModelIDs: e => {
            setUserInstalledModelIDs(t => Array.from(new Set([...t, ...e])));
          }
        };
        Object.keys(t).forEach(e => {
          R[e] && R[e](t[e]);
        });
        let F = [];
        t.chats?.length && F.push(Locale.f._({
          id: "iwKytO",
          values: {
            0: t.chats.length
          }
        })), n.length > 0 && F.push(Locale.f._({
          id: "d4zItk",
          values: {
            0: n.length
          }
        })), t.userPrompts?.length && F.push(Locale.f._({
          id: "83la_n",
          values: {
            0: t.userPrompts.length
          }
        })), t.userCharacters?.length && F.push(Locale.f._({
          id: "5AxCxL",
          values: {
            0: t.userCharacters.length
          }
        })), t.installedPlugins?.length && F.push(Locale.f._({
          id: "yxF19Y",
          values: {
            0: t.installedPlugins.length
          }
        })), t.customModels?.length && F.push(Locale.f._({
          id: "ao4ihU",
          values: {
            0: t.customModels.length
          }
        })), t.folders?.length && F.push(Locale.f._({
          id: "Ftz_t9",
          values: {
            0: t.folders.length
          }
        })), t.userProfiles?.length && F.push(Locale.f._({
          id: "WngjJs",
          values: {
            0: t.userProfiles.length
          }
        }));
        let q = data?.fail;
        el([Locale.f._({
          id: "Bbn1qh",
          values: {
            0: F.join(", ")
          }
        }), q?.length && Locale.f._({
          id: "CoiZM-",
          values: {
            0: q.length
          }
        }), Locale.f._({
          id: "gqbLFw"
        })].filter(Boolean).join(". ")), eu(cm), eh(!!q?.length), onImportDone?.();
      } catch (error) {
        console.error(error), alert(i18n._(dQ));
      } finally {
        ep(false);
      }
    };
  (0, React.useEffect)(() => {
    open || (eu(cc), el(""), ed([]), eh(false));
  }, [open]), (0, React.useEffect)(() => {
    open && eg();
  }, [open]);
  let eg = async () => {
      let e = data?.success;
      if (!e || !(e.data || e.chats)) {
        el(Locale.f._({
          id: "UFFTVk"
        })), eu(ch);
        return;
      }
      let t = e.data || {
        chats: e.chats
      };
      if (cd(t)) {
        el(Locale.f._({
          id: "e50-si"
        })), eu(ch);
        return;
      }
      try {
        ep(true);
        let e = [];
        data?.attachmentsFile && (await (0, ChatUtilitiesSection2.w)(data?.attachmentsFile, t => {
          t.startsWith("attachments/") && e.push(t);
        }));
        let a = t.chats?.length || 0,
          n = e.length,
          i = t.userPrompts?.length || 0,
          r = t.userCharacters?.length || 0,
          l = t.folders?.length || 0,
          o = [{
            key: "chats",
            icon: WidthHeightView20,
            count: a,
            label: Locale.f._({
              id: "TW0x6g",
              values: {
                chatCount: a
              }
            })
          }, {
            key: "attachments",
            icon: ChatStorageSection15.f,
            count: n,
            label: Locale.f._({
              id: "Oz2n3Y",
              values: {
                attachmentCount: n
              }
            })
          }, {
            key: "prompts",
            icon: ChatStorageApi.f,
            count: i,
            label: Locale.f._({
              id: "3EoXV5",
              values: {
                promptCount: i
              }
            })
          }, {
            key: "agents",
            icon: ChatbotIcon,
            count: r,
            label: Locale.f._({
              id: "I6Udlm",
              values: {
                agentCount: r
              }
            })
          }, {
            key: "folders",
            icon: FolderIcon,
            count: l,
            label: Locale.f._({
              id: "WIzrtH",
              values: {
                folderCount: l
              }
            })
          }].filter(e => e.count > 0);
        if (o.length > 0) {
          ed(o), eu(cu);
          return;
        }
      } finally {
        ep(false);
      }
    },
    eb = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    ej = "w-full sm:w-auto",
    ev = ec === cu;
  return renderImportDataDialog({
    open,
    setOpen,
    ev,
    ec,
    ex,
    er,
    eo,
    i18n,
    data,
    em,
    eb,
    ej,
    ef
  });
}
