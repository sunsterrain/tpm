import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { EventStreamParserApi as EventStreamParserApiImport } from "./EventStreamParser.jsx";
import { LocalStateSection1 as LocalStateSection1Import } from "../LocalState.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
let SyncResponseParserApi;
let SyncResponseParserSection3;
let SyncResponseParserSection2;
let SyncResponseParserSection1;
var SentryBrowser = SentryBrowserImport,
  EventStreamParserApi = EventStreamParserApiImport;
let r = async (e, {
  onItem
} = {}) => {
  let a, n;
  if ((e.headers.get("content-type") || "").includes("application/json")) return e.json();
  let o = {
      updatedChats: [],
      updatedFolders: [],
      updatedPrompts: [],
      updatedCharacters: [],
      updatedPlugins: [],
      updatedMemories: []
    },
    l = new EventStreamParserApi.f({
      response: e
    });
  if (l.on("data", e => {
    if ("stats" === e.type) for (let t in e.data) o[t] = e.data[t];else "chat" === e.type ? o.updatedChats.push(e.data) : "character" === e.type ? o.updatedCharacters.push(e.data) : "folder" === e.type ? o.updatedFolders.push(e.data) : "prompt" === e.type ? o.updatedPrompts.push(e.data) : "plugin" === e.type ? o.updatedPlugins.push(e.data) : "memory" === e.type && o.updatedMemories.push(e.data);
    onItem?.(e);
  }), l.on("fast-response", e => {
    a = e;
  }), l.on("error", e => {
    n = e, SentryBrowser.y(n, {
      extra: {
        source: "parseSyncResponse"
      }
    });
  }), await l.process(), n) throw n;
  return a || o;
};
SyncResponseParserApi = {
  f: r
};
let a = {
    preparing: "preparing",
    downloading: "downloading",
    saving: "saving",
    finishing: "finishing"
  },
  n = e => Math.min(Math.max(e, 0), 1);
SyncResponseParserSection3 = {
  b: a,
  a: (e, t) => [...e, t].filter(e => t.at - e.at <= 1e4),
  D: ({
    onProgress
  }) => {
    let preparing = a.preparing,
      s = null,
      r = 0,
      o = 0,
      l = 0,
      i = 0,
      d = 0,
      u = ({
        force = false
      } = {}) => {
        let c = Date.now();
        (force || !(c - d < 200)) && (d = c, onProgress(preparing === a.downloading ? {
          phase: preparing,
          fraction: s ? 0.85 * (s.totalBytes > 0 ? n(o / s.totalBytes) : s.count > 0 ? n(r / s.count) : 1) : null,
          completedChats: r,
          totalChats: s ? s.count : null
        } : preparing === a.saving ? {
          phase: preparing,
          fraction: 0.85 + 0.1 * (l > 0 ? n(i / l) : 1),
          completedChats: i,
          totalChats: l
        } : preparing === a.finishing ? {
          phase: preparing,
          fraction: 1,
          completedChats: i,
          totalChats: l
        } : {
          phase: preparing,
          fraction: null,
          completedChats: 0,
          totalChats: null
        }));
      };
    return {
      onItemReceived: e => {
        "stats" === e.type ? (s = e.data?.chatsToDownload || null, preparing = a.downloading, u({
          force: true
        })) : "chat" === e.type && (r += 1, o += Number(e.data?.size) || 0, u());
      },
      onSavingStarted: ({
        chatsCount
      }) => {
        preparing = a.saving, l = chatsCount, u({
          force: true
        });
      },
      onChatSaved: () => {
        i += 1, u();
      },
      onFinished: () => {
        preparing = a.finishing, u({
          force: true
        });
      }
    };
  },
  F: e => {
    if (e.length < 2) return null;
    let t = e[0],
      s = e[e.length - 1],
      r = s.at - t.at,
      a = s.fraction - t.fraction;
    return r < 2e3 || a <= 0 ? null : (1 - s.fraction) * r / a / 1e3;
  }
};
var LocalStateSection1 = LocalStateSection1Import;
SyncResponseParserSection2 = {
  get f() {
    return LocalStateSection1.f;
  }
};
var React = ReactImport;
LocalStateApiImport;
var StorageApi = StorageApiImport;
SyncResponseParserSection1 = {
  f: (e = []) => {
    let [t, s] = (0, React.useState)(e);
    return (0, React.useEffect)(() => {
      let e = async () => {
        s((await (0, StorageApi.T)().get("TM_useUserPrompts")) || []);
      };
      return e(), window.addEventListener("update-user-prompts", e), () => {
        window.removeEventListener("update-user-prompts", e);
      };
    }, []), [t, (0, React.useCallback)(async e => {
      let t = (await (0, StorageApi.T)().get("TM_useUserPrompts")) || [],
        r = "function" == typeof e ? e(t) : e;
      s(r), await (0, StorageApi.T)().set("TM_useUserPrompts", r);
      {
        let e = new Event("update-user-prompts");
        window.dispatchEvent(e);
      }
    }, [])];
  }
};
export { SyncResponseParserSection1, SyncResponseParserSection2, SyncResponseParserSection3, SyncResponseParserApi };
