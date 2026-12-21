import "react/jsx-runtime";
import { getAppStorage, getLocalStorage } from "./Storage.jsx";
import {
  getMessageText,
  normalizeChats,
  tryParseJson,
} from "./ChatUtilities.jsx";
import * as Lodash from "lodash";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import { fetchUrl } from "./state/PublicNetworkAddressValidation.jsx";
let ChatStorageSection8;
let ChatStorageSection5;
let ChatStorageSection4;
let ChatStorageSection3;
let ChatStorageSection2;
function BookmarkBookIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          d="M13,1.75h-4V6.5c0,.202,.122,.385,.309,.462,.187,.079,.401,.035,.545-.108l1.146-1.146,1.146,1.146c.096,.096,.224,.146,.354,.146,.064,0,.13-.012,.191-.038,.187-.077,.309-.26,.309-.462V1.75Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <line x1="6.25" y1="1.75" x2="6.25" y2="16.25" />
        <rect x="3.25" y="1.75" width="11.5" height="14.5" rx={2} ry={2} />
      </g>
    </svg>
  );
}
function PaperclipIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M15.758,9.134c-.293-.293-.768-.293-1.061,0l-4.773,4.773c-1.416,1.416-3.887,1.416-5.303,0-.708-.708-1.099-1.65-1.099-2.652s.391-1.943,1.099-2.651L9.57,3.654c.876-.876,2.305-.877,3.183,0,.877,.877,.877,2.305,0,3.182l-4.95,4.95c-.293,.292-.768,.292-1.061,0-.292-.292-.292-.769,0-1.061l4.772-4.773c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0l-4.772,4.773c-.425,.425-.659,.99-.659,1.591s.234,1.167,.659,1.591c.878,.877,2.306,.877,3.182,0l4.95-4.95c1.461-1.462,1.461-3.841,0-5.303-1.417-1.418-3.889-1.416-5.304,0L3.561,7.543c-.992,.991-1.538,2.31-1.538,3.712s.546,2.721,1.538,3.712c.991,.992,2.31,1.538,3.712,1.538s2.721-.546,3.712-1.538l4.773-4.773c.293-.293,.293-.768,0-1.061Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
function PencilLineIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M2.75 15.25C2.75 15.25 6.34901 14.682 7.29601 13.735C8.24301 12.788 14.623 6.40799 14.623 6.40799C15.46 5.57099 15.46 4.21399 14.623 3.37799C13.786 2.54099 12.429 2.54099 11.593 3.37799C11.593 3.37799 5.21301 9.75799 4.26601 10.705C3.31901 11.652 2.75101 15.251 2.75101 15.251L2.75 15.25Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10 15.25H15.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function PlusIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M14.75,9.75H3.25c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75H14.75c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M9,15.5c-.414,0-.75-.336-.75-.75V3.25c0-.414,.336-.75,.75-.75s.75,.336,.75,.75V14.75c0,.414-.336,.75-.75,.75Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
function RefreshIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <path
          d="M16.25,9c0,4.004-3.246,7.25-7.25,7.25-3.031,0-5.627-1.86-6.71-4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M1.75,9c0-4.004,3.246-7.25,7.25-7.25,3.031,0,5.627,1.86,6.71,4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="1.88 14.695 2.288 11.75 5.232 12.157"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="16.12 3.305 15.712 6.25 12.768 5.843"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function EqualsIcon({ className = "", width = "18px", height = "18px", ...a }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx="3.75" cy="5.25" r={2} />
        <circle cx="3.75" cy="12.75" r={2} />
        <line x1="8.75" y1="5.25" x2="16.25" y2="5.25" />
        <line x1="8.75" y1="12.75" x2="16.25" y2="12.75" />
      </g>
    </svg>
  );
}
function MagicWandIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...a
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...a}
    >
      <g fill="currentColor">
        <rect
          x="1.168"
          y="7.414"
          width="15.653"
          height="3.182"
          rx={1}
          ry={1}
          transform="translate(-3.733 8.998) rotate(-45)"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="10.387"
          y1="5.363"
          x2="12.637"
          y2="7.613"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M7.243,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M16.658,11.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="9.25"
          cy="1.75"
          r=".75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </svg>
  );
}
const APP_VERSION = "";
let o = new Map();
let saveBlob = async ({ blob, id: t }) => {
  await getAppStorage().set("BLOB_" + t, blob);
};
let getAllBlobIDs = async () =>
  (await getAppStorage().keys())
    .filter((e) => e.startsWith("BLOB_"))
    .map((e) => e.replace("BLOB_", ""));
let getBlob = async (e) => await getAppStorage().get("BLOB_" + e);
let getBlobObjectURL = async (e) => {
  if (o.has(e)) return o.get(e);
  let t = await getBlob(e);
  if (!t) return null;
  let r = URL.createObjectURL(t);
  o.set(e, r);
  return r;
};
let getBlobAsDataURL = async (e) => {
  let t = await getBlob(e);
  return t
    ? new Promise((e, r) => {
        let fileReader = new FileReader();
        fileReader.onloadend = () => e(fileReader.result);
        fileReader.onerror = (e) => r(e);
        fileReader.readAsDataURL(t);
      })
    : null;
};
let getBlobAsFile = async (e, t) => {
  let r = await getBlob(e);
  return r
    ? new File([r], t || `file_${e}`, {
        type: r.type,
      })
    : null;
};
let deleteBlob = async (e) => {
  o.delete(e);
  await getAppStorage().del("BLOB_" + e);
};
ChatStorageSection8 = {
  I: deleteBlob,
  A: getBlobAsFile,
  v: getBlobAsDataURL,
  G: getAllBlobIDs,
  E: getBlobObjectURL,
  W: getBlob,
  y: saveBlob,
};
let BLOCK_SOURCE = {
  USER_UPLOAD: "user_upload",
  PLUGIN_OUTPUT: "plugin_output",
  ASSISTANT_OUTPUT: "assistant_output",
  INTERNAL: "internal",
};
const createMessageBlock = ({ block, source }) => ({
  ...block,
  id: block.id || uuidv4(),
  createdAt: new Date(),
  source,
});
let createSearchRegex = (e) =>
  RegExp(`(${Lodash.default.escapeRegExp(e.trim())})`, "iu");
let f = (e, t) => -1 !== e.search(t);
let S = (e) => [e, ...(e?.responses || []).flatMap((e) => e?.messages || [])];
let y = (e) =>
  e
    .map((e) => getMessageText(e?.content))
    .filter(Boolean)
    .join("\n");
let v = (e) => (e?.responses ? y(S(e)) : getMessageText(e?.content));
let x = (e, t) => e.findIndex((e) => f(v(e), t));
let ChatStorageView = (e, r) =>
  e.split(r).map((e, r) =>
    r % 2 == 1 ? (
      <span className="text-black bg-yellow-500" key={r}>
        {e}
      </span>
    ) : (
      e
    ),
  );
let w = (e, t) => {
  let r,
    o,
    a,
    n,
    i,
    p = e.chatTitle || "",
    s = f(p, t),
    u = e.messages || [],
    d = x(u, t),
    l =
      -1 === d
        ? ((e) => {
            let t = Object.values(e.attachmentRegistry || {}).filter(
              (e) => e?.source?.kind !== BLOCK_SOURCE.INTERNAL,
            );
            for (let r of e.messages || [])
              for (let e of S(r))
                Array.isArray(e?.content) && t.push(...e.content);
            return t.map((e) => e?.metadata?.name).filter(Boolean);
          })(e).find((e) => f(e, t))
        : v(u[d]);
  return s || void 0 !== l
    ? {
        title: s ? ChatStorageView(p, t) : void 0,
        preview:
          void 0 === l
            ? void 0
            : ChatStorageView(
                ((o = Math.max(0, (r = l.search(t)) - 10)),
                (a = Math.min(l.length, r + 100)),
                (n = o > 0 ? "..." : ""),
                (i = a < l.length ? "..." : ""),
                n + l.substring(o, a) + i),
                t,
              ),
      }
    : null;
};
let findSearchMatchInChat = (e, t) => {
  let r = e.messages || [],
    o = x(r, t);
  return -1 === o
    ? null
    : {
        messageIndex: o,
        matchedResponseID: (({ message, searchRegex }) => {
          let r = message.responses || [],
            o = (e) => f(y(e?.messages || []), searchRegex),
            a = r.find((t) => t?.id === message.primaryResponseID);
          if (!(a && o(a))) return r.find(o);
        })({
          message: r[o],
          searchRegex: t,
        })?.id,
      };
};
let b = {};
let T = async (e, t) => {
  b[e] ||
    (b[e] = {
      queue: [],
      isLocked: false,
    });
  let r = b[e];
  return new Promise((o, a) => {
    r.queue.push({
      asyncFn: t,
      resolve: o,
      reject: a,
    });
    I(e);
  });
};
let I = async (e) => {
  let t = b[e];
  if (!t.isLocked && t.queue.length > 0) {
    let { asyncFn, resolve, reject } = t.queue.shift();
    t.isLocked = true;
    try {
      let e = await asyncFn();
      resolve(e);
    } catch (error) {
      reject(error);
    } finally {
      t.isLocked = false;
      I(e);
    }
  }
};
let listMessageEntries = (e, { includeHistory = false } = {}) => {
  if (!e?.messages?.length) return [];
  let r = [],
    o = (e, a, n, i) => {
      for (let p = 0; p < e.length; p++) {
        let s = e[p];
        if (!s) continue;
        let u = [...a, p],
          d = includeHistory ? [...i, ...e.slice(0, p + 1)] : void 0;
        r.push({
          message: s,
          parentArray: n,
          path: u,
          ...(includeHistory && {
            history: d,
          }),
        });
        Array.isArray(s.threads) &&
          s.threads.forEach((e, t) => {
            Array.isArray(e.messages) &&
              o(e.messages, [...u, "threads", t, "messages"], e.messages, d);
          });
        if (Array.isArray(s.responses)) {
          let r = includeHistory ? [...i, ...e.slice(0, p)] : void 0;
          s.responses.forEach((e, t) => {
            Array.isArray(e.messages) &&
              o(e.messages, [...u, "responses", t, "messages"], e.messages, r);
          });
        }
      }
    };
  o(e.messages, ["messages"], e.messages, []);
  return r;
};
let R = (e) =>
  Object.entries(e?.attachmentRegistry || {}).map(([e, t]) => ({
    attachment: t,
    path: ["attachmentRegistry", e],
  }));
let collectLocalBlobAttachments = (e) => {
  let t = listMessageEntries(e),
    r = [];
  R(e).forEach(({ attachment, path: path2 }) => {
    attachment?.metadata?.localBlobID &&
      r.push({
        localBlobID: attachment.metadata.localBlobID,
        metadata: attachment.metadata,
        path: path2,
      });
  });
  t.forEach(({ message, path: path2 }) => {
    Array.isArray(message.content) &&
      message.content.forEach((o, a) => {
        if (o.metadata?.localBlobID) {
          let n = {
            localBlobID: o.metadata.localBlobID,
            metadata: o.metadata,
            path: [...path2, "content", a],
            messageUUID: message.uuid,
          };
          if (
            "tool" === message.role &&
            Array.isArray(message.pluginResponse?.data?.content)
          ) {
            let r = message.pluginResponse.data.content.findIndex(
              (e) => e.metadata?.localBlobID === o.metadata.localBlobID,
            );
            -1 !== r &&
              (n.duplicateBlobPath = [
                ...path2,
                "pluginResponse",
                "data",
                "content",
                r,
              ]);
          }
          r.push(n);
        }
      });
    Array.isArray(message.metaBlobs) &&
      message.metaBlobs.forEach((o, a) => {
        o.metadata?.localBlobID &&
          r.push({
            localBlobID: o.metadata.localBlobID,
            metadata: o.metadata,
            path: [...path2, "metaBlobs", a],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.pluginResponse?.data?.cards) &&
      message.pluginResponse.data.cards.forEach((e, o) => {
        e.metadata?.localBlobID &&
          r.push({
            localBlobID: e.metadata.localBlobID,
            path: [...path2, "pluginResponse", "data", "cards", o],
          });
      });
    Array.isArray(message.threads) &&
      message.threads.forEach((e, o) => {
        Array.isArray(e.userMessageContent) &&
          e.userMessageContent.forEach((e, a) => {
            e.metadata?.localBlobID &&
              r.push({
                localBlobID: e.metadata.localBlobID,
                metadata: e.metadata,
                path: [...path2, "threads", o, "userMessageContent", a],
              });
          });
      });
  });
  return r;
};
class C extends Error {}
let E = (e, t) => {
  let r = e;
  for (let e = 0; e < t.length; e++) {
    let o = t[e];
    if (!r?.[o])
      throw new C(
        "Invalid blobPath, cannot find target at path:" + t.slice(0, e + 1),
      );
    r = r[o];
  }
  return r;
};
const recordBlobUploadOnChat = ({
  chat,
  localBlobID,
  blobPath,
  duplicateBlobPath,
  blobID,
  blobURL,
}) => {
  let i;
  if (!chat || !blobPath?.length || !localBlobID || !blobURL) return false;
  try {
    i = E(chat, blobPath);
  } catch (error) {
    if (error instanceof C) {
      console.error(error.message, localBlobID, chat.chatID);
      i = null;
    } else throw error;
  }
  if (!i || !i.metadata) {
    console.error(
      "Invalid blobPath or target has no metadata:",
      blobPath,
      chat.chatID,
    );
    return false;
  }
  if (i.metadata.localBlobID !== localBlobID) {
    console.error(
      "Invalid blobPath or localBlobID mismatch:",
      "path:",
      blobPath,
      "expected localBlobID:",
      localBlobID,
      "found:",
      i?.metadata?.localBlobID,
    );
    return false;
  }
  let p = {
    at: new Date(),
    blobID,
    url: blobURL,
  };
  i.metadata.localBlobID = void 0;
  i.sync = p;
  if (Array.isArray(duplicateBlobPath) && duplicateBlobPath.length) {
    let r = E(chat, duplicateBlobPath);
    if (r?.metadata?.localBlobID === localBlobID) {
      r.metadata.localBlobID = void 0;
      r.sync = p;
    } else
      r &&
        console.error(
          "Duplicate path localBlobID mismatch:",
          "path:",
          duplicateBlobPath,
          "expected localBlobID:",
          localBlobID,
          "found:",
          r?.metadata?.localBlobID,
        );
  }
  return true;
};
const collectSyncedBlobs = (e) => {
  let t = listMessageEntries(e),
    r = [];
  R(e).forEach(({ attachment, path: path2 }) => {
    attachment?.sync?.blobID &&
      r.push({
        blobID: attachment.sync.blobID,
        url: attachment.sync.url,
        syncedAt: attachment.sync.at,
        metadata: attachment.metadata,
        path: path2,
      });
  });
  t.forEach(({ message, path: path2 }) => {
    Array.isArray(message.content) &&
      message.content.forEach((o, a) => {
        o.sync?.blobID &&
          r.push({
            blobID: o.sync.blobID,
            url: o.sync.url,
            syncedAt: o.sync.at,
            metadata: o.metadata,
            path: [...path2, "content", a],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.metaBlobs) &&
      message.metaBlobs.forEach((o, a) => {
        o.sync?.blobID &&
          r.push({
            blobID: o.sync.blobID,
            url: o.sync.url,
            syncedAt: o.sync.at,
            metadata: o.metadata,
            path: [...path2, "metaBlobs", a],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.pluginResponse?.data?.cards) &&
      message.pluginResponse.data.cards.forEach((e, o) => {
        e.sync?.blobID &&
          r.push({
            blobID: e.sync.blobID,
            url: e.sync.url,
            syncedAt: e.sync.at,
            metadata: e.metadata,
            path: [...path2, "pluginResponse", "data", "cards", o],
          });
      });
    Array.isArray(message.threads) &&
      message.threads.forEach((e, o) => {
        Array.isArray(e.userMessageContent) &&
          e.userMessageContent.forEach((e, a) => {
            e.sync?.blobID &&
              r.push({
                blobID: e.sync.blobID,
                url: e.sync.url,
                syncedAt: e.sync.at,
                metadata: e.metadata,
                path: [...path2, "threads", o, "userMessageContent", a],
              });
          });
      });
  });
  return r;
};
let L = "SYNC_BASE_";
let _ = /^[A-Za-z0-9_-]{1,24}$/;
let M = (e) => L + e;
let U = (e) => "string" == typeof e && _.test(e);
let A = (e) => {
  let t = 0xdeadbeef,
    r = 0x41c6ce57;
  for (let o = 0; o < e.length; o++) {
    let a = e.charCodeAt(o);
    t = Math.imul(t ^ a, 0x9e3779b1);
    r = Math.imul(r ^ a, 0x5f356495);
  }
  t =
    Math.imul(t ^ (t >>> 16), 0x85ebca6b) ^
    Math.imul(r ^ (r >>> 13), 0xc2b2ae35);
  return (
    0x100000000 *
      (2097151 &
        (r =
          Math.imul(r ^ (r >>> 16), 0x85ebca6b) ^
          Math.imul(t ^ (t >>> 13), 0xc2b2ae35))) +
    (t >>> 0)
  );
};
let B = (e) => JSON.stringify(e) ?? "null";
let G = (e) => A(B(e));
let j = (e) => e.reduce((e, t) => e + t.length + 1, 1);
let F = (e) => ("string" == typeof e?.uuid ? e.uuid : null);
const MAX_CHATS_PER_DELTA_UPLOAD = 50;
const MAX_PATCHES_PER_EPOCH = 50;
const MAX_DELTA_UPLOADS_BEFORE_FULL = 50;
const buildChatPatch = ({
  chat,
  baseRevision,
  baseMessageHashes,
  revision,
}) => {
  let a = chat.messages.map(B),
    n = a.map(A),
    i = (({ messageHashes, baseMessageHashes: t }) => {
      let r = Math.min(messageHashes.length, t.length),
        o = 0;
      for (; o < r && messageHashes[o] === t[o]; ) o++;
      return o;
    })({
      messageHashes: n,
      baseMessageHashes,
    }),
    p = JSON.stringify({
      ...chat,
      messages: [],
    }).length;
  return {
    chatSize: p + j(a),
    patchSize: p + j(a.slice(i)) + 256,
    patch: {
      baseRevision,
      revision,
      keepMessages: i,
      uuidsHash: A(JSON.stringify(chat.messages.map(F))),
      chat: {
        ...chat,
        messages: chat.messages.slice(i),
      },
    },
    messageHashes: n,
  };
};
const hashMessages = (e) => e.map(G);
const isRevisionDerivedFrom = (e, t) =>
  U(t) &&
  "string" == typeof e &&
  e.length <= 48 &&
  e.length > t.length + 1 &&
  e.startsWith(t + ".");
const appendRandomHexSuffix = (e) => {
  let t = Array.from(crypto.getRandomValues(new Uint8Array(11)), (e) =>
    e.toString(16).padStart(2, "0"),
  ).join("");
  return `${e}.${t}`;
};
ChatStorageSection5 = {
  C: MAX_CHATS_PER_DELTA_UPLOAD,
  P: MAX_PATCHES_PER_EPOCH,
  $: MAX_DELTA_UPLOADS_BEFORE_FULL,
  q: L,
  S: buildChatPatch,
  r: hashMessages,
  g: M,
  Y: isRevisionDerivedFrom,
  O: U,
  a: appendRandomHexSuffix,
};
let V = async (e, t) =>
  window.navigator.locks
    ? await window.navigator.locks.request(e, t)
    : await T(e, t);
let withChatLock = (e, t) => V("CHAT_" + e, t);
let chatStorage = new (class {
  getAllChatIDs = async () =>
    (await getAppStorage().keys())
      .filter((e) => e.startsWith("CHAT_"))
      .map((e) => e.replace("CHAT_", ""));
  searchChats = async (e, { limit = 50, onFilter } = {}) => {
    if (!e.trim())
      return {
        filteredChats: [],
        highlighted: {},
      };
    let o = createSearchRegex(e),
      a = (await this.getAllChatData()).filter(onFilter || (() => true));
    a.sort((e, t) => t.updatedAt - e.updatedAt);
    let n = {},
      i = [];
    for (let e of a) {
      if (i.length >= limit) break;
      let r = w(e, o);
      if (r) {
        n[e.id || e.chatID] = r;
        i.push(e);
      }
    }
    return {
      filteredChats: normalizeChats(i),
      highlighted: n,
    };
  };
  getAllChatData = async () => {
    let e = await this.getAllChatIDs();
    return (await getAppStorage().getMany(e.map((e) => "CHAT_" + e))).filter(
      Boolean,
    );
  };
  getAllChats = async ({ withArchived = false } = {}) => {
    let t = await this.getAllChatData(),
      r = normalizeChats(t).filter((t) => !!withArchived || !t.archivedAt);
    return Lodash.default.sortBy(r, (e) => -e.createdAt);
  };
  addChats = async (e) =>
    await Promise.all(
      e.map((e) =>
        getAppStorage().set("CHAT_" + e.id, {
          ...e,
          chatID: e.id,
        }),
      ),
    );
  getChatData = async (e) => await getAppStorage().get("CHAT_" + e);
  getChatDataWithLock = async (e, t) =>
    await withChatLock(e, async () => t(await this.getChatData(e)));
  bulkUpdateChatFields = async (e) => {
    let t = {};
    for (let [o, a] of Object.entries(e))
      await withChatLock(o, async () => {
        let e = await getAppStorage().get("CHAT_" + o);
        if (!e) return;
        let n = "function" == typeof a ? await a(e) : a,
          i = {
            ...e,
            ...n,
          };
        await getAppStorage().set("CHAT_" + o, i);
        t[o] = i;
      });
    return t;
  };
  getChatTags = async () => {};
  deleteChatsByIDs = async (e) => {
    let t = await Promise.all(e.map((e) => getAppStorage().del("CHAT_" + e)));
    await this.deleteSyncBases(e).catch((e) =>
      console.error("Failed to delete the sync bases of chats", e),
    );
    return t;
  };
  getSyncBases = async (e) => {
    if (!e.length) return {};
    let t = await getAppStorage().getMany(e.map(M));
    return Object.fromEntries(e.map((e, r) => [e, t[r] || null]));
  };
  setSyncBases = async (e) => {
    let t = Object.entries(e);
    t.length && (await getAppStorage().setMany(t.map(([e, t]) => [M(e), t])));
  };
  deleteSyncBases = async (e) => {
    e.length && (await getAppStorage().delMany(e.map(M)));
  };
  deleteAllSyncBases = async () => {
    let e = (await getAppStorage().keys()).filter((e) =>
      String(e).startsWith(L),
    );
    e.length && (await getAppStorage().delMany(e));
  };
  getChatsByIDs = async (e) =>
    (await getAppStorage().getMany(e.map((e) => "CHAT_" + e))).filter(Boolean);
  scanAllChats = async (e) => {
    for (let t of await this.getAllChatIDs()) {
      let r = await this.getChatData(t);
      r && (await e(r));
    }
  };
  getAllAgents = async () =>
    (await getAppStorage().get("TM_useUserCharacters")) || [];
  bulkUpdateAgents = async (e) => {
    let t = (await this.getAllAgents()).map((t) => {
      let r = e[t.id];
      return r
        ? {
            ...t,
            ...r,
          }
        : t;
    });
    await getAppStorage().set("TM_useUserCharacters", t);
  };
  scanAllAgents = async (e) => {
    for (let t of (await getAppStorage().get("TM_useUserCharacters")) || [])
      await e(t);
  };
  scanAllProjects = async (e) => {
    for (let t of tryParseJson(getLocalStorage().getItem("TM_useFolderList")) ||
      [])
      await e(t);
  };
  scanDraftLocalBlobs = async (e) => {
    let t = tryParseJson(getLocalStorage().getItem("TM_useDraftContent"));
    if (t && "object" == typeof t)
      for (let [r, o] of Object.entries(t))
        for (let t of Array.isArray(o?.attachmentFiles)
          ? o.attachmentFiles
          : [])
          t.metadata?.localBlobID &&
            (await e({
              source: "blob_source_draft",
              chat: {
                id: r,
                chatID: r,
              },
              localBlobID: t.metadata.localBlobID,
              metadata: t.metadata,
              blobLocationDescription: `Draft ${r}`,
            }));
  };
  getAllInstalledPlugins = async () =>
    (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  bulkUpdateInstalledPlugins = async (e) => {
    let t = (await this.getAllInstalledPlugins()).map((t) => {
      let r = e[t.uuid];
      return r
        ? {
            ...t,
            ...r,
          }
        : t;
    });
    await getAppStorage().set("TM_useInstalledPlugins", t);
  };
  scanAllInstalledPlugins = async (e) => {
    for (let t of await this.getAllInstalledPlugins()) await e(t);
  };
  scanAllLocalBlobs = async (e) => {
    await this.scanAllChats(async (t) => {
      for (let r of collectLocalBlobAttachments(t))
        await e({
          ...r,
          chat: {
            id: t.id,
            chatID: t.chatID,
          },
          source: "blob_source_chat",
          blobLocationDescription: `Chat ${t.id || t.chatID}`,
        });
    });
    await this.scanAllAgents(async (t) => {
      for (let r of t.trainingFiles || [])
        r.metadata?.localBlobID &&
          (await e({
            source: "blob_source_agent",
            agent: t,
            localBlobID: r.metadata.localBlobID,
            metadata: r.metadata,
            blobLocationDescription: `Agent ${t.title}`,
          }));
    });
    await this.scanAllProjects(async (t) => {
      for (let r of t.settings?.files || [])
        r.metadata?.localBlobID &&
          (await e({
            source: "blob_source_project",
            project: t,
            localBlobID: r.metadata.localBlobID,
            metadata: r.metadata,
            blobLocationDescription: `Project Folder ${t.title}`,
          }));
    });
    await this.scanDraftLocalBlobs(e);
    await this.scanAllInstalledPlugins(async (t) => {
      let r = t?.skill?.localBlobID;
      if (!r) return;
      let o = t.skill?.name || t.title || "unnamed";
      await e({
        source: "blob_source_skill",
        plugin: {
          uuid: t.uuid,
          title: t.title,
          skill: t.skill,
        },
        localBlobID: r,
        metadata: {
          name: `skills-resources-${o}.zip`,
        },
        blobLocationDescription: `Skill ${t.title || t.skill?.name || t.uuid}`,
      });
    });
  };
  cleanupZombieBlobs = async () => {
    let e = await getAllBlobIDs(),
      t = new Set();
    for (let r of (await this.scanAllLocalBlobs(async ({ localBlobID }) => {
      t.add(localBlobID);
    }),
    e))
      if (!t.has(r)) {
        console.debug("Deleting zombie blob:", r);
        await deleteBlob(r);
      }
  };
})();
let W = "eleven_flash_v2";
let H = {
  eleven_monolingual_v1: W,
  eleven_multilingual_v1: "eleven_multilingual_v2",
};
function resolveElevenModelID(e) {
  return e ? (H[e] ?? e) : W;
}
ChatStorageSection4 = {
  z: W,
  Y: resolveElevenModelID,
};
let handleFetchFnUrl = async ({ fetchFn, url, options, timeout }) => {
  let abortController = new AbortController(),
    n = setTimeout(() => abortController.abort("Fetch timed out"), timeout);
  return await fetchFn(url, {
    ...options,
    signal: abortController.signal,
  })
    .then((e) => {
      clearTimeout(n);
      return e;
    })
    .catch((e) => {
      clearTimeout(n);
      throw e;
    });
};
async function Q(e, t, r = 7e3) {
  return await handleFetchFnUrl({
    fetchFn: fetch,
    url: e,
    options: t,
    timeout: r,
  });
}
const fetchPublicUrl = ({ url, options, timeout }) =>
  handleFetchFnUrl({
    fetchFn: fetchUrl,
    url,
    options,
    timeout,
  });
ChatStorageSection3 = {
  A: fetchPublicUrl,
  q: Q,
};
let J = true;
J = false;
ChatStorageSection2 = {
  f: J,
};
const getPluginFunctions = (e) => {
  if (!e) return [];
  let t = !e.implementationType;
  return [
    ...((e.pluginFunctions || []).find(
      (e) => "LEGACY_DEFAULT_FUNCTION" === e.id,
    ) || t
      ? []
      : [
          {
            id: "LEGACY_DEFAULT_FUNCTION",
            name: e.openaiSpec?.name || "Default",
            implementationType: e.implementationType || "javascript",
            openaiSpec: e.openaiSpec,
            code: e.code || "",
            networkAccess: e.networkAccess,
            httpAction: e.httpAction,
            mcpDetails: e.mcpDetails,
            outputType: e.outputType || "respond_to_ai",
          },
        ]),
    ...(e.pluginFunctions || []),
  ];
};
export {
  ChatStorageSection2,
  ChatStorageSection3,
  ChatStorageSection4,
  ChatStorageSection5,
  ChatStorageSection8,
};
export { chatStorage, withChatLock };
export { findSearchMatchInChat, createSearchRegex };
export { BookmarkBookIcon };
export { PaperclipIcon };
export { PencilLineIcon };
export { PlusIcon };
export { RefreshIcon };
export { EqualsIcon };
export { MagicWandIcon };
export { APP_VERSION };
export {
  saveBlob,
  getBlob,
  getBlobAsDataURL,
  deleteBlob,
  getBlobAsFile,
  getBlobObjectURL,
  getAllBlobIDs,
};
export { createMessageBlock, BLOCK_SOURCE };
export {
  recordBlobUploadOnChat,
  collectSyncedBlobs,
  listMessageEntries,
  collectLocalBlobAttachments,
};
export {
  MAX_CHATS_PER_DELTA_UPLOAD,
  hashMessages,
  appendRandomHexSuffix,
  MAX_PATCHES_PER_EPOCH,
  isRevisionDerivedFrom,
  MAX_DELTA_UPLOADS_BEFORE_FULL,
  buildChatPatch,
};
export { resolveElevenModelID };
export { fetchPublicUrl };
export { getPluginFunctions };
