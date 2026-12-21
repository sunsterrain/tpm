import { captureException } from "@sentry/browser";
import { f as EventStreamParser_f } from "./EventStreamParser.jsx";
import { f as LocalState_f } from "../LocalState.jsx";
import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { Storage_T } from "../Storage.jsx";
let SyncResponseParserSection2;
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
    l = new EventStreamParser_f({
      response: e
    });
  if (l.on("data", e => {
    if ("stats" === e.type) for (let t in e.data) o[t] = e.data[t];else "chat" === e.type ? o.updatedChats.push(e.data) : "character" === e.type ? o.updatedCharacters.push(e.data) : "folder" === e.type ? o.updatedFolders.push(e.data) : "prompt" === e.type ? o.updatedPrompts.push(e.data) : "plugin" === e.type ? o.updatedPlugins.push(e.data) : "memory" === e.type && o.updatedMemories.push(e.data);
    onItem?.(e);
  }), l.on("fast-response", e => {
    a = e;
  }), l.on("error", e => {
    n = e, captureException(n, {
      extra: {
        source: "parseSyncResponse"
      }
    });
  }), await l.process(), n) throw n;
  return a || o;
};
let a = {
    preparing: "preparing",
    downloading: "downloading",
    saving: "saving",
    finishing: "finishing"
  },
  n = e => Math.min(Math.max(e, 0), 1);
const SyncResponseParser_a = (e, t) => [...e, t].filter(e => t.at - e.at <= 1e4);
const SyncResponseParser_D = ({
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
};
const SyncResponseParser_F = e => {
  if (e.length < 2) return null;
  let t = e[0],
    s = e[e.length - 1],
    r = s.at - t.at,
    a = s.fraction - t.fraction;
  return r < 2e3 || a <= 0 ? null : (1 - s.fraction) * r / a / 1e3;
};
SyncResponseParserSection2 = {
  get f() {
    return LocalState_f;
  }
};
LocalStateApiImport;
const SyncResponseParser_f = (e = []) => {
  let [t, s] = React.useState(e);
  return React.useEffect(() => {
    let e = async () => {
      s((await Storage_T().get("TM_useUserPrompts")) || []);
    };
    return e(), window.addEventListener("update-user-prompts", e), () => {
      window.removeEventListener("update-user-prompts", e);
    };
  }, []), [t, React.useCallback(async e => {
    let t = (await Storage_T().get("TM_useUserPrompts")) || [],
      r = "function" == typeof e ? e(t) : e;
    s(r), await Storage_T().set("TM_useUserPrompts", r);
    {
      let e = new Event("update-user-prompts");
      window.dispatchEvent(e);
    }
  }, [])];
};
export { SyncResponseParserSection2 };
export { r as f };
export { a as b, SyncResponseParser_D, SyncResponseParser_a, SyncResponseParser_F };
export { SyncResponseParser_f };
