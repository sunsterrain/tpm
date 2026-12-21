import { StorageApi, ChatStorageSection17, ChatStorageSection6, Base64DataUrlParserApi, UuidUtilitiesApi, AttachmentContentBuildersApi, SentryBrowser, formatBytes, ChatStorageSection8, tryParseJson } from "../ChatUtilities.jsx";
export const migrateBlobStorage = async () => {
  if ("done" !== (0, StorageApi.o)().getItem("TM_MIGRATE_BLOB")) try {
    let e = await ChatStorageSection17.T.getAllChatIDs(),
      t = [];
    for (let r of e) {
      let e = await ChatStorageSection17.T.getChatData(r);
      if (!e) continue;
      let a = [];
      for (let {
        message,
        path
      } of (0, ChatStorageSection6.q)(e)) {
        if (Array.isArray(message.content)) for (let i of message.content) {
          let p,
            s = i?.image_url?.url?.startsWith("data:image/") ? i.image_url.url : i.metadata?.base64;
          if (!s) continue;
          let {
              mimeType
            } = (0, Base64DataUrlParserApi.f)(s),
            d = i.id || (0, UuidUtilitiesApi.f)();
          try {
            p = (0, AttachmentContentBuildersApi.F)(s, i.metadata?.name);
          } catch (error) {
            console.warn(`Error converting base64 to file for chat ${e.chatID}, message path ${path}:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed"));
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
              } = (0, Base64DataUrlParserApi.f)(p),
              u = (0, UuidUtilitiesApi.f)();
            try {
              r = (0, AttachmentContentBuildersApi.F)(p, "plugin-output-" + u);
            } catch (error) {
              console.warn(`Error converting base64 to file for chat ${e.chatID}, message path ${path}, card image:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed in pluginResponse cards"));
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
            } = (0, Base64DataUrlParserApi.f)(s),
            d = r.id || (0, UuidUtilitiesApi.f)();
          try {
            p = (0, AttachmentContentBuildersApi.F)(s, r.metadata?.name);
          } catch (error) {
            console.warn(`Error converting base64 to file for chat ${e.chatID}, path ${path.join(".")}.pluginResponse.data.content.${i}:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed"));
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
              } = (0, Base64DataUrlParserApi.f)(u),
              l = r.id || (0, UuidUtilitiesApi.f)();
            try {
              s = (0, AttachmentContentBuildersApi.F)(u, r.metadata?.name);
            } catch (error) {
              console.warn(`Error converting base64 to file for chat ${e.chatID}, path ${path.join(".")}.threads.${i}.userMessageContent.${p}:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed"));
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
      a.length > 0 && (await ChatStorageSection17.T.bulkUpdateChatFields({
        [e.chatID]: {
          messages: e.messages,
          syncedAt: null
        }
      }), await Promise.all(a.map(({
        id: e,
        blob
      }) => (0, ChatStorageSection8.y)({
        id: e,
        blob
      }))));
    }
    t.length > 0 && console.log("Updated chats:", t);
    let r = await ChatStorageSection17.T.getAllAgents(),
      a = [];
    for (let e of r) for (let t of e.trainingFiles || []) if (t.metadata?.base64) {
      let r,
        n = t.id || (0, UuidUtilitiesApi.f)();
      try {
        r = (0, AttachmentContentBuildersApi.F)(t.metadata?.base64, t.metadata.name);
      } catch (error) {
        console.warn(`Error converting base64 to file for agent ${e.id}, attachment ${r.id}:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed")), t.metadata.base64 = void 0;
      }
      let i = new Blob([r], {
        type: t.metadata.type
      });
      t.metadata.localBlobID = n, t.metadata.base64 = void 0, e.syncedAt = null, a.push(e.id), await ChatStorageSection17.T.bulkUpdateAgents({
        [e.id]: e
      }), await (0, ChatStorageSection8.y)({
        id: n,
        blob: i
      });
    }
    a.length > 0 && (await ChatStorageSection17.T.bulkUpdateAgents(a));
    let n = tryParseJson((0, StorageApi.o)().getItem("TM_useFolderList"));
    if (n && Array.isArray(n)) for (let e of n) {
      let t = e?.settings?.files || [],
        r = [];
      for (let a of t) if (a.metadata?.base64) {
        let t;
        console.log(`Found base64 content in project ${e.id}, file ${a.id} (${formatBytes(a.metadata.size || 0)})`, a);
        let n = a.id || (0, UuidUtilitiesApi.f)();
        try {
          t = (0, AttachmentContentBuildersApi.F)(a.metadata.base64, a.metadata.name);
        } catch (error) {
          console.warn(`Error converting base64 to file for project ${e.id}, file ${a.id}:`, error), SentryBrowser.y(Error("Migration error: base64 to file conversion failed"));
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
        let t = tryParseJson((0, StorageApi.o)().getItem("TM_useFolderList")) || [];
        (0, StorageApi.o)().setItem("TM_useFolderList", JSON.stringify(t.map(t => t.id === e.id ? e : t))), await Promise.all(r.map(({
          id: e,
          blob
        }) => (0, ChatStorageSection8.y)({
          id: e,
          blob
        }))), e.settings.files.forEach(e => (e.metadata?.localBlobID && e.metadata?.base64 && (e.metadata.base64 = void 0), e)), t = tryParseJson((0, StorageApi.o)().getItem("TM_useFolderList")) || [], (0, StorageApi.o)().setItem("TM_useFolderList", JSON.stringify(t.map(t => t.id === e.id ? e : t)));
      }
    }
    (0, StorageApi.o)().setItem("TM_MIGRATE_BLOB", "done");
  } catch (error) {
    console.error("Error migrating blob storage:", error), SentryBrowser.y(error);
  }
};
