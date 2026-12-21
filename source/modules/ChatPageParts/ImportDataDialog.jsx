import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { renderImportDataDialog } from "./ImportDataDialogViews/ImportDataDialog.jsx";
import * as React from "react";
import {
  useFolderList3,
  useKeyboardShortcuts7,
  useDefaultModel2,
  useDefaultSystemMessage2,
  useStreaming2,
  useAutomaticTitle2,
  useSuggestKeywords,
  useSearchEngine2,
  useUserProfiles3,
  useCustomModels3,
  useHiddenButtons2,
  useActionButtonsLabel,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings3,
  usePluginPresets2,
  useCharacterSettings3,
  usePromptSettings2,
  useUserInstalledModelIDs,
  IMPORT_STEP_PREPARING,
  isEmptyImportData,
  IMPORT_STEP_COMPLETED,
  dQ,
  IMPORT_STEP_ERROR,
  ChatSearchIcon,
  IMPORT_STEP_CONFIRM,
} from "../ChatPage.jsx";
import { BookmarkBookIcon } from "../ChatStorage.jsx";
import { PaperclipIcon } from "../ChatStorage.jsx";
import { getAppStorage } from "../Storage.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { loadExportArchive } from "../ChatUtilities.jsx";
import { SKILL_RESOURCE_TYPE } from "../state/ApplicationConstants.jsx";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../ChatStorage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { DefaultModelParametersHook } from "../providers/DefaultModelParametersHook.jsx";
import {
  keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  cloneValue,
  createShortId,
  migrateUserProfileAPIKeys,
} from "../ChatUtilities.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
export function ImportDataDialog({ open, setOpen, data, onImportDone }) {
  let [n, i] = React.useState([]),
    { i18n } = useLingui(),
    [l, o] = SyncResponseParser([]),
    [d, c] = UserCharactersHook(null),
    [folderList3, setFolderList3] = useFolderList3([]),
    [x, p] = InstalledPluginsHook(null),
    [keyboardShortcuts7, setKeyboardShortcuts7] =
      useKeyboardShortcuts7(keyboardShortcuts),
    [defaultModel2, setDefaultModel2] = useDefaultModel2(defaultModelId),
    [defaultSystemMessage2, setDefaultSystemMessage2] =
      useDefaultSystemMessage2(defaultSystemPrompt),
    { setDefaultModelParameters } = DefaultModelParametersHook(),
    [streaming2, setStreaming2] = useStreaming2(true),
    [automaticTitle2, setAutomaticTitle2] = useAutomaticTitle2(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [searchEngine2, setSearchEngine2] = useSearchEngine2("google"),
    [userProfiles3, setUserProfiles3] = useUserProfiles3([]),
    [customModels3, setCustomModels3] = useCustomModels3([]),
    [hiddenButtons2, setHiddenButtons2] = useHiddenButtons2(
      defaultUnpinnedActions,
    ),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [customSearchEngineID, setCustomSearchEngineID] =
      useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings3, setUserPluginSettings3] = useUserPluginSettings3({}),
    [pluginPresets2, setPluginPresets2] = usePluginPresets2([]),
    [characterSettings3, setCharacterSettings3] = useCharacterSettings3({}),
    [promptSettings2, setPromptSettings2] = usePromptSettings2({}),
    [userInstalledModelIDs, setUserInstalledModelIDs] =
      useUserInstalledModelIDs(suggestedModelIds),
    [er, el] = React.useState(""),
    [eo, ed] = React.useState([]),
    [ec, eu] = React.useState(IMPORT_STEP_PREPARING),
    [em, eh] = React.useState(false),
    [ex, ep] = React.useState(false),
    ef = async () => {
      try {
        let e = data?.success,
          t = cloneValue(
            e.data || {
              chats: e.chats,
            },
          );
        if (isEmptyImportData(t)) return;
        ep(true);
        let i = new Map(),
          r = new Map(),
          h = new Map(),
          g = new Map(),
          b = new Map(),
          v = new Map(),
          y = (e, t) => {
            if (!t.has(e)) {
              let s = uuidv4();
              t.set(e, s);
              let a = v.get(e) || [];
              a.push(s);
              v.set(e, a);
            }
            return t.get(e);
          };
        for (let [e, a] of (t.userPrompts?.forEach((e) => {
          let t = "pr-" + uuidv4();
          i.set(e.id, t);
          e.id = t;
          e.syncedAt = null;
          delete e.deletedAt;
        }),
        (t.userCharacters || []).forEach((e) => {
          let t = "a-" + uuidv4();
          r.set(e.id, t);
          e.id = t;
          e.syncedAt = null;
          delete e.deletedAt;
        }),
        t.folders?.forEach((e) => {
          let t = uuidv4();
          h.set(e.id, t);
          e.id = t;
          e.syncedAt = null;
          delete e.deletedAt;
        }),
        t.installedPlugins?.forEach((e) => {
          let t = uuidv4();
          g.set(e.uuid, t);
          b.set(e.id, t);
          !e.sourceUUID &&
            BuiltInPluginCatalog.some((t) => t.uuid === e.uuid) &&
            (e.sourceUUID = e.uuid);
          e.uuid = t;
          e.syncedAt = null;
          delete e.deletedAt;
          if (data?.attachmentsFile && e.skill?.localBlobID) {
            e.skill.localBlobID = y(e.skill.localBlobID, new Map());
            delete e.skill.sync;
          }
        }),
        t.userCharacters?.forEach((e) => {
          Object.values(e.assignedPlugins || {}).forEach((e) => {
            if (!e) return;
            let t = e.uuid ? g.get(e.uuid) : b.get(e.id);
            t && (e.uuid = t);
          });
          if (data?.attachmentsFile) {
            let t = new Map();
            e.trainingFiles?.forEach((e) => {
              e.metadata?.localBlobID &&
                (e.metadata.localBlobID = y(e.metadata.localBlobID, t));
            });
          }
        }),
        t.folders?.forEach((e) => {
          e.parentID = h.get(e.parentID) || e.parentID;
          e.settings?.assignedAgentID &&
            (e.settings.assignedAgentID =
              r.get(e.settings.assignedAgentID) || e.settings.assignedAgentID);
          if (data?.attachmentsFile) {
            let t = new Map();
            e.settings?.files?.forEach((e) => {
              e.metadata?.localBlobID &&
                (e.metadata.localBlobID = y(e.metadata.localBlobID, t));
            });
          }
        }),
        [
          ["characterSettings", r],
          ["promptSettings", i],
        ]))
          t[e] &&
            (t[e] = Object.fromEntries(
              Object.entries(t[e]).map(([e, t]) => [a.get(e) || e, t]),
            ));
        Array.isArray(t.pluginPresets) &&
          t.pluginPresets.forEach((e) => {
            e.id = uuidv4();
            e.pluginUUIDs = e.pluginUUIDs?.map((e) => g.get(e) || e);
          });
        t.chats?.forEach((e) => {
          let t = createShortId();
          e.id = t;
          e.chatID = t;
          e.syncedAt = null;
          delete e.deletedAt;
          delete e.syncMetadata;
          delete e.savedControllerState;
          e.folderID = h.get(e.folderID) || e.folderID;
          e.character &&
            (e.character.id = r.get(e.character.id) || e.character.id);
          e.linkedPlugins?.forEach((e) => {
            e.uuid = g.get(e.uuid) || e.uuid;
          });
          listMessageEntries(e).forEach(({ message }) => {
            message.inlineCharacterInfo &&
              (message.inlineCharacterInfo.id =
                r.get(message.inlineCharacterInfo.id) ||
                message.inlineCharacterInfo.id);
            message.pluginUUID &&
              (message.pluginUUID =
                g.get(message.pluginUUID) || message.pluginUUID);
            message.tool_calls?.forEach((e) => {
              e.pluginUUID &&
                (e.pluginUUID = g.get(e.pluginUUID) || e.pluginUUID);
            });
            Array.isArray(message.content) &&
              message.content.forEach((e) => {
                e?.type === SKILL_RESOURCE_TYPE &&
                  e.skillUUID &&
                  (e.skillUUID = g.get(e.skillUUID) || e.skillUUID);
              });
          });
          Object.values(e.attachmentRegistry || {}).forEach((e) => {
            e?.source?.pluginUUID &&
              (e.source.pluginUUID =
                g.get(e.source.pluginUUID) || e.source.pluginUUID);
          });
          if (data?.attachmentsFile) {
            let t = new Map();
            for (let s of collectLocalBlobAttachments(e)) {
              let a = y(s.localBlobID, t);
              for (let t of [s.path, s.duplicateBlobPath].filter(Boolean))
                if (
                  !ObjectPathPatcher({
                    object: e,
                    path: t,
                    patch: (e) => ({
                      metadata: {
                        ...e.metadata,
                        localBlobID: a,
                      },
                    }),
                  })
                )
                  throw Error(
                    `Content not found for imported blob at path: ${t}`,
                  );
            }
          }
        });
        data?.attachmentsFile &&
          (await loadExportArchive(data?.attachmentsFile, async (e, t) => {
            if (e.startsWith("attachments/")) {
              let s = e.replace("attachments/", "").replace(".blob", ""),
                a = new Blob([t], {
                  type: t.type || "application/octet-stream",
                });
              for (let e of v.get(s) || [uuidv4()])
                await saveBlob({
                  blob: a,
                  id: e,
                });
            }
          }));
        t.chats?.length > 0 &&
          (await getAppStorage().setMany(
            t.chats.map((e) => ["CHAT_" + e.chatID, e]),
          ));
        let C = [];
        if (t.folders?.length) {
          let e = {};
          folderList3.forEach((t) => {
            e[t.id] = t;
          });
          t.folders.forEach((t) => {
            e[t.id] = t;
          });
          C = Object.values(e);
          setFolderList3(C);
        }
        let O = [];
        if (t.userPrompts?.length) {
          let e = {};
          l.forEach((t) => {
            e[t.id] = t;
          });
          t.userPrompts.forEach((t) => {
            e[t.id] = t;
          });
          O = Object.values(e);
          o(O);
        }
        let L = [];
        if (t.userCharacters?.length) {
          let e = {};
          d.forEach((t) => {
            e[t.id] = t;
          });
          t.userCharacters.forEach((t) => {
            e[t.id] = t;
          });
          L = Object.values(e);
          c(L);
        }
        let I = [];
        if (t.installedPlugins?.length) {
          let e = {};
          x.forEach((t) => {
            e[t.uuid] = t;
          });
          t.installedPlugins.forEach((t) => {
            e[t.uuid] = t;
          });
          I = Object.values(e);
          p(I);
        }
        let E = [];
        if (t.customModels?.length) {
          let e = {};
          customModels3.forEach((t) => {
            e[t.id] = t;
          });
          t.customModels.forEach((t) => {
            e[t.id] = t;
          });
          E = Object.values(e);
          setCustomModels3(E);
        }
        let T = [];
        if (t.userProfiles?.length) {
          let e,
            { userProfiles } = migrateUserProfileAPIKeys(t.userProfiles),
            a = {};
          userProfiles3.forEach((t) => {
            a[t.id] = t;
            t.isCurrent && (e = t);
          });
          userProfiles.forEach((e) => {
            a[e.id] = e;
          });
          e && (a[e.id].isCurrent = true);
          T = Object.values(a);
          setUserProfiles3(T);
        }
        let R = {
          customSearchEngineID: setCustomSearchEngineID,
          customSearchAPIKey: setCustomSearchAPIKey,
          userPluginSettings: (e) => {
            setUserPluginSettings3((t) => ({
              ...t,
              ...e,
            }));
          },
          pluginPresets: (e) => {
            Array.isArray(e) &&
              setPluginPresets2((t) => [
                ...t.filter((t) => !e.some((e) => e.id === t.id)),
                ...e,
              ]);
          },
          hiddenButtons: setHiddenButtons2,
          actionButtonsLabel: setActionButtonsLabel,
          streaming: setStreaming2,
          automaticTitle: setAutomaticTitle2,
          suggestKeywords: setSuggestKeywords,
          searchEngine: setSearchEngine2,
          defaultModel: setDefaultModel2,
          defaultSystemMessage: setDefaultSystemMessage2,
          defaultModelParameters: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              ...e,
            }));
          },
          defaultTemperature: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              temperature: e,
            }));
          },
          defaultPresencePenalty: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              presencePenalty: e,
            }));
          },
          defaultFrequencyPenalty: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              frequencyPenalty: e,
            }));
          },
          defaultTopP: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              topP: e,
            }));
          },
          defaultTopK: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              topK: e,
            }));
          },
          defaultMaxTokens: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              maxTokens: e,
            }));
          },
          defaultSafetySettings: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              safetySettings: e,
            }));
          },
          defaultPromptCachingEnabled: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              promptCachingEnabled: e,
            }));
          },
          defaultContextLimit: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              contextLimit: e,
            }));
          },
          defaultReasoningEffort: (e) => {
            setDefaultModelParameters((t) => ({
              ...t,
              reasoningEffort: e,
            }));
          },
          keyboardShortcuts: setKeyboardShortcuts7,
          characterSettings: (e) => {
            setCharacterSettings3((t) => ({
              ...t,
              ...e,
            }));
          },
          promptSettings: (e) => {
            setPromptSettings2((t) => ({
              ...t,
              ...e,
            }));
          },
          userInstalledModelIDs: (e) => {
            setUserInstalledModelIDs((t) => Array.from(new Set([...t, ...e])));
          },
        };
        Object.keys(t).forEach((e) => {
          R[e] && R[e](t[e]);
        });
        let F = [];
        t.chats?.length &&
          F.push(
            CoreI18n._({
              id: "iwKytO",
              values: {
                0: t.chats.length,
              },
            }),
          );
        n.length > 0 &&
          F.push(
            CoreI18n._({
              id: "d4zItk",
              values: {
                0: n.length,
              },
            }),
          );
        t.userPrompts?.length &&
          F.push(
            CoreI18n._({
              id: "83la_n",
              values: {
                0: t.userPrompts.length,
              },
            }),
          );
        t.userCharacters?.length &&
          F.push(
            CoreI18n._({
              id: "5AxCxL",
              values: {
                0: t.userCharacters.length,
              },
            }),
          );
        t.installedPlugins?.length &&
          F.push(
            CoreI18n._({
              id: "yxF19Y",
              values: {
                0: t.installedPlugins.length,
              },
            }),
          );
        t.customModels?.length &&
          F.push(
            CoreI18n._({
              id: "ao4ihU",
              values: {
                0: t.customModels.length,
              },
            }),
          );
        t.folders?.length &&
          F.push(
            CoreI18n._({
              id: "Ftz_t9",
              values: {
                0: t.folders.length,
              },
            }),
          );
        t.userProfiles?.length &&
          F.push(
            CoreI18n._({
              id: "WngjJs",
              values: {
                0: t.userProfiles.length,
              },
            }),
          );
        let q = data?.fail;
        el(
          [
            CoreI18n._({
              id: "Bbn1qh",
              values: {
                0: F.join(", "),
              },
            }),
            q?.length &&
              CoreI18n._({
                id: "CoiZM-",
                values: {
                  0: q.length,
                },
              }),
            CoreI18n._({
              id: "gqbLFw",
            }),
          ]
            .filter(Boolean)
            .join(". "),
        );
        eu(IMPORT_STEP_COMPLETED);
        eh(!!q?.length);
        onImportDone?.();
      } catch (error) {
        console.error(error);
        alert(i18n._(dQ));
      } finally {
        ep(false);
      }
    };
  React.useEffect(() => {
    if (!open) {
      eu(IMPORT_STEP_PREPARING);
      el("");
      ed([]);
      eh(false);
    }
  }, [open]);
  React.useEffect(() => {
    open && eg();
  }, [open]);
  let eg = async () => {
      let e = data?.success;
      if (!e || !(e.data || e.chats)) {
        el(
          CoreI18n._({
            id: "UFFTVk",
          }),
        );
        eu(IMPORT_STEP_ERROR);
        return;
      }
      let t = e.data || {
        chats: e.chats,
      };
      if (isEmptyImportData(t)) {
        el(
          CoreI18n._({
            id: "e50-si",
          }),
        );
        eu(IMPORT_STEP_ERROR);
        return;
      }
      try {
        ep(true);
        let e = [];
        data?.attachmentsFile &&
          (await loadExportArchive(data?.attachmentsFile, (t) => {
            t.startsWith("attachments/") && e.push(t);
          }));
        let a = t.chats?.length || 0,
          n = e.length,
          i = t.userPrompts?.length || 0,
          r = t.userCharacters?.length || 0,
          l = t.folders?.length || 0,
          o = [
            {
              key: "chats",
              icon: ChatSearchIcon,
              count: a,
              label: CoreI18n._({
                id: "TW0x6g",
                values: {
                  chatCount: a,
                },
              }),
            },
            {
              key: "attachments",
              icon: PaperclipIcon,
              count: n,
              label: CoreI18n._({
                id: "Oz2n3Y",
                values: {
                  attachmentCount: n,
                },
              }),
            },
            {
              key: "prompts",
              icon: BookmarkBookIcon,
              count: i,
              label: CoreI18n._({
                id: "3EoXV5",
                values: {
                  promptCount: i,
                },
              }),
            },
            {
              key: "agents",
              icon: ChatbotIcon,
              count: r,
              label: CoreI18n._({
                id: "I6Udlm",
                values: {
                  agentCount: r,
                },
              }),
            },
            {
              key: "folders",
              icon: FolderIcon,
              count: l,
              label: CoreI18n._({
                id: "WIzrtH",
                values: {
                  folderCount: l,
                },
              }),
            },
          ].filter((e) => e.count > 0);
        if (o.length > 0) {
          ed(o);
          eu(IMPORT_STEP_CONFIRM);
          return;
        }
      } finally {
        ep(false);
      }
    },
    eb = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    ej = "w-full sm:w-auto",
    ev = ec === IMPORT_STEP_CONFIRM;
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
    ef,
  });
}
