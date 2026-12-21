import { formatBytes, tryParseJson } from "../ChatUtilities.jsx";
import { y as ChatStorage_y } from "../ChatStorage.jsx";
import { AttachmentContentBuilders_F } from "../attachments/AttachmentContentBuilders.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
import { Base64DataUrlParser_f } from "../attachments/Base64DataUrlParser.jsx";
import { q as ChatStorage_q } from "../ChatStorage.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { Storage_o } from "../Storage.jsx";
import { captureException } from "@sentry/browser";
export const migrateBlobStorage = async () => {
  if ("done" !== Storage_o().getItem("TM_MIGRATE_BLOB")) try {
    let e = await ChatStorage_T.getAllChatIDs(),
      t = [];
    for (let r of e) {
      let e = await ChatStorage_T.getChatData(r);
      if (!e) continue;
      let a = [];
      for (let {
        message,
        path
      } of ChatStorage_q(e)) {
        if (Array.isArray(message.content)) for (let i of message.content) {
          let p,
            s = i?.image_url?.url?.startsWith("data:image/") ? i.image_url.url : i.metadata?.base64;
          if (!s) continue;
          let {
              mimeType
            } = Base64DataUrlParser_f(s),
            d = i.id || UuidUtilities_f2();
          try {
            p = AttachmentContentBuilders_F(s, i.metadata?.name);
          } catch (error) {
            console.warn(`Error converting base64 to file for chat ${e.chatID}, message path ${path}:`, error), captureException(Error("Migration error: base64 to file conversion failed"));
          }
          let l = new Blob([p], {
            type: mimeType || i.metadata?.type
          });
          if (i?.image_url?.url) {
            i.image_url = void 0, i.type = "tm_image_file", i.metadata = {
              localBlobID: d,
              type: mimeType
            };
            let e = message.pluginResponse?.data?.content?.find(e => e?.image_url?.url === s);
            e && (e.image_url = void 0, e.type = "tm_image_file", e.metadata = {
              localBlobID: d,
              type: mimeType
            });
          } else i.metadata.localBlobID = d, i.metadata.base64 = void 0;
          console.log(`Found base64 content in chat ${e.chatID}, message path ${path} (${formatBytes(l.size || 0)})`, i), t.push(e.chatID), a.push({
            id: d,
            blob: l
          });
        }
        if (message.pluginResponse?.data?.cards) {
          for (let i of message.pluginResponse.data.cards) if ("image" === i.type && i.image?.url?.startsWith("data:image/")) {
            let r,
              p = i.image.url,
              {
                mimeType
              } = Base64DataUrlParser_f(p),
              u = UuidUtilities_f2();
            try {
              r = AttachmentContentBuilders_F(p, "plugin-output-" + u);
            } catch (error) {
              console.warn(`Error converting base64 to file for chat ${e.chatID}, message path ${path}, card image:`, error), captureException(Error("Migration error: base64 to file conversion failed in pluginResponse cards"));
              continue;
            }
            let d = new Blob([r], {
              type: mimeType
            });
            i.image.url = void 0, i.type = "tm_image_file", i.metadata = {
              localBlobID: u,
              type: mimeType
            }, console.log(`Found base64 content in pluginResponse card for chat ${e.chatID}, message path ${path} (${formatBytes(d.size || 0)})`, i), t.includes(e.chatID) || t.push(e.chatID), a.push({
              id: u,
              blob: d
            });
          }
        }
        Array.isArray(message.pluginResponse?.data?.content) && message.pluginResponse.data.content.forEach((r, i) => {
          let p,
            s = r?.image_url?.url?.startsWith("data:image/") ? r.image_url.url : r.metadata?.base64;
          if (!s) return;
          let {
              mimeType
            } = Base64DataUrlParser_f(s),
            d = r.id || UuidUtilities_f2();
          try {
            p = AttachmentContentBuilders_F(s, r.metadata?.name);
          } catch (error) {
            console.warn(`Error converting base64 to file for chat ${e.chatID}, path ${path.join(".")}.pluginResponse.data.content.${i}:`, error), captureException(Error("Migration error: base64 to file conversion failed"));
            return;
          }
          let l = new Blob([p], {
            type: mimeType || r.metadata?.type
          });
          r?.image_url?.url ? (r.image_url = void 0, r.type = "tm_image_file", r.metadata = {
            localBlobID: d,
            type: mimeType
          }) : (r.metadata.localBlobID = d, r.metadata.base64 = void 0), console.log(`Found base64 content in pluginResponse for chat ${e.chatID}, path ${path.join(".")}.pluginResponse.data.content.${i} (${formatBytes(l.size || 0)})`, r), t.includes(e.chatID) || t.push(e.chatID), a.push({
            id: d,
            blob: l
          });
        }), Array.isArray(message.threads) && message.threads.forEach((r, i) => {
          Array.isArray(r.userMessageContent) && r.userMessageContent.forEach((r, p) => {
            let s,
              u = r?.image_url?.url?.startsWith("data:image/") ? r.image_url.url : r.metadata?.base64;
            if (!u) return;
            let {
                mimeType
              } = Base64DataUrlParser_f(u),
              l = r.id || UuidUtilities_f2();
            try {
              s = AttachmentContentBuilders_F(u, r.metadata?.name);
            } catch (error) {
              console.warn(`Error converting base64 to file for chat ${e.chatID}, path ${path.join(".")}.threads.${i}.userMessageContent.${p}:`, error), captureException(Error("Migration error: base64 to file conversion failed"));
              return;
            }
            let c = new Blob([s], {
              type: mimeType || r.metadata?.type
            });
            r?.image_url?.url ? (r.image_url = void 0, r.type = "tm_image_file", r.metadata = {
              localBlobID: l,
              type: mimeType
            }) : (r.metadata.localBlobID = l, r.metadata.base64 = void 0), console.log(`Found base64 content in userMessageContent for chat ${e.chatID}, path ${path.join(".")}.threads.${i}.userMessageContent.${p} (${formatBytes(c.size || 0)})`, r), t.includes(e.chatID) || t.push(e.chatID), a.push({
              id: l,
              blob: c
            });
          });
        });
      }
      a.length > 0 && (await ChatStorage_T.bulkUpdateChatFields({
        [e.chatID]: {
          messages: e.messages,
          syncedAt: null
        }
      }), await Promise.all(a.map(({
        id: e,
        blob
      }) => ChatStorage_y({
        id: e,
        blob
      }))));
    }
    t.length > 0 && console.log("Updated chats:", t);
    let r = await ChatStorage_T.getAllAgents(),
      a = [];
    for (let e of r) for (let t of e.trainingFiles || []) if (t.metadata?.base64) {
      let r,
        n = t.id || UuidUtilities_f2();
      try {
        r = AttachmentContentBuilders_F(t.metadata?.base64, t.metadata.name);
      } catch (error) {
        console.warn(`Error converting base64 to file for agent ${e.id}, attachment ${r.id}:`, error), captureException(Error("Migration error: base64 to file conversion failed")), t.metadata.base64 = void 0;
      }
      let i = new Blob([r], {
        type: t.metadata.type
      });
      t.metadata.localBlobID = n, t.metadata.base64 = void 0, e.syncedAt = null, a.push(e.id), await ChatStorage_T.bulkUpdateAgents({
        [e.id]: e
      }), await ChatStorage_y({
        id: n,
        blob: i
      });
    }
    a.length > 0 && (await ChatStorage_T.bulkUpdateAgents(a));
    let n = tryParseJson(Storage_o().getItem("TM_useFolderList"));
    if (n && Array.isArray(n)) for (let e of n) {
      let t = e?.settings?.files || [],
        r = [];
      for (let a of t) if (a.metadata?.base64) {
        let t;
        console.log(`Found base64 content in project ${e.id}, file ${a.id} (${formatBytes(a.metadata.size || 0)})`, a);
        let n = a.id || UuidUtilities_f2();
        try {
          t = AttachmentContentBuilders_F(a.metadata.base64, a.metadata.name);
        } catch (error) {
          console.warn(`Error converting base64 to file for project ${e.id}, file ${a.id}:`, error), captureException(Error("Migration error: base64 to file conversion failed"));
          continue;
        }
        a.metadata.localBlobID = n;
        let i = new Blob([t], {
          type: a.metadata.type
        });
        r.push({
          id: n,
          blob: i
        });
      }
      if (r.length > 0) {
        e.syncedAt = null;
        let t = tryParseJson(Storage_o().getItem("TM_useFolderList")) || [];
        Storage_o().setItem("TM_useFolderList", JSON.stringify(t.map(t => t.id === e.id ? e : t))), await Promise.all(r.map(({
          id: e,
          blob
        }) => ChatStorage_y({
          id: e,
          blob
        }))), e.settings.files.forEach(e => (e.metadata?.localBlobID && e.metadata?.base64 && (e.metadata.base64 = void 0), e)), t = tryParseJson(Storage_o().getItem("TM_useFolderList")) || [], Storage_o().setItem("TM_useFolderList", JSON.stringify(t.map(t => t.id === e.id ? e : t)));
      }
    }
    Storage_o().setItem("TM_MIGRATE_BLOB", "done");
  } catch (error) {
    console.error("Error migrating blob storage:", error), captureException(error);
  }
};
