import { N, handleMessageCacheController, U, M } from "../ClaudeRequestAdapter.jsx";
import { s as AttachmentPromptFormatter_s } from "../../attachments/AttachmentPromptFormatter.jsx";
import { PresignedResourceFetch_D } from "../../attachments/PresignedResourceFetch.jsx";
import { m as ProviderToolConstants_m, ProviderToolConstants_e, ProviderToolConstants_$ } from "../ProviderToolConstants.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { Base64DataUrlParser_f } from "../../attachments/Base64DataUrlParser.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported
}) => (await Promise.all(messages.map(async (o, d) => {
  if ("assistant" === o.role) {
    let u = {
        role: "model",
        parts: []
      },
      c = !!Array.isArray(o.content) && o.content.some(o => "tm_image_file" === o.type),
      p = Array.isArray(o.content) ? await Promise.all(o.content.map(async u => {
        if (u.image_url?.url) {
          let {
            mimeType,
            data
          } = Base64DataUrlParser_f(u.image_url.url);
          return {
            type: "inlineData",
            part: {
              inlineData: {
                mimeType,
                data
              }
            }
          };
        }
        if (["tm_image_file"].includes(u.type)) {
          let {
              base64
            } = await parseAttachmentWithCache(u, {
              cacheController,
              blobStorageController
            }),
            {
              data,
              mimeType
            } = Base64DataUrlParser_f(base64),
            m = await N(u.metadata?.thoughtSignature, o.metaBlobs, {
              cacheController,
              blobStorageController
            });
          return {
            id: u.id,
            type: "inlineData",
            part: {
              inlineData: {
                mimeType,
                data
              },
              ...(m ? {
                thoughtSignature: m
              } : {})
            }
          };
        }
        if (u.type === ProviderToolConstants_m || u.type === ProviderToolConstants_e) {
          let c = (({
            block
          }) => block ? block.type === ProviderToolConstants_m && block.name === ProviderToolConstants_$.GEMINI_CODE_EXECUTION ? block.originalCall : block.type === ProviderToolConstants_e && block.name === ProviderToolConstants_$.GEMINI_CODE_EXECUTION ? block.originalResult : null : null)({
            block: u
          });
          if (!c) return null;
          let d = await N(u.thoughtSignature, o.metaBlobs, {
            cacheController,
            blobStorageController
          });
          return {
            id: u.id || u.callID,
            type: u.type === ProviderToolConstants_m ? "executableCode" : "codeExecutionResult",
            part: {
              ...c,
              ...(d ? {
                thoughtSignature: d
              } : {})
            }
          };
        }
        if (!u.text || c && !u.thoughtSignature) return null;
        let d = await N(u.thoughtSignature, o.metaBlobs, {
          cacheController,
          blobStorageController
        });
        return {
          id: u.id,
          type: "text",
          part: {
            text: u.text,
            ...(d ? {
              thoughtSignature: d
            } : {})
          }
        };
      })) : o.content ? [{
        part: {
          text: o.content
        }
      }] : [],
      m = await Promise.all((o.otherGeminiOutputs || []).map(async u => {
        let {
            id: c,
            ...d
          } = u,
          p = await N(d.thoughtSignature, o.metaBlobs, {
            cacheController,
            blobStorageController
          });
        return {
          id: c,
          type: d.toolCall ? "toolCall" : d.toolResponse ? "toolResponse" : Object.keys(d).find(o => "thoughtSignature" !== o) || "unknown",
          part: {
            ...d,
            ...(p ? {
              thoughtSignature: p
            } : {})
          }
        };
      })),
      h = o.tool_calls || [],
      g = h?.length ? await Promise.all(h.map(async u => {
        let c = await N(u.thoughtSignature, o.metaBlobs, {
          cacheController,
          blobStorageController
        });
        return {
          id: u.id,
          type: "functionCall",
          part: {
            functionCall: {
              name: u.function.name,
              args: JSON.parse(u.function.arguments)
            },
            ...(c ? {
              thoughtSignature: c
            } : {})
          }
        };
      })) : [],
      f = (({
        items,
        geminiOutputOrder
      }) => {
        if (!Array.isArray(geminiOutputOrder) || !geminiOutputOrder.length) return items;
        let l = new Map();
        return geminiOutputOrder.forEach((o, s) => {
          let u = o?.id && o?.type ? `${o.type}:${o.id}` : null;
          u && !l.has(u) && l.set(u, s), o?.id && !l.has(o.id) && l.set(o.id, s);
        }), [...items].sort((o, s) => (l.get(`${o.type}:${o.id}`) ?? l.get(o.id) ?? 1 / 0) - (l.get(`${s.type}:${s.id}`) ?? l.get(s.id) ?? 1 / 0));
      })({
        items: [...p.filter(Boolean), ...m.filter(Boolean), ...g.filter(Boolean)],
        geminiOutputOrder: o.geminiOutputOrder
      }).map(o => o.part),
      y = "length" === o.finish,
      _ = 0 === f.length;
    return u.parts.push(...(y && _ ? await handleMessageCacheController({
      message: o,
      cacheController,
      blobStorageController
    }) : f)), [0 === d && {
      role: "user",
      parts: [{
        text: "Conversation begins:"
      }]
    }, u].filter(Boolean);
  }
  let p = [{
    text: o.content
  }];
  if (["user", "tool"].includes(o.role) && Array.isArray(o.content) && (p = (await Promise.all(o.content.map(async d => {
    if ("image_url" === d.type && d.image_url?.url) {
      let o = d.image_url.url;
      o?.startsWith("data:image") || (o = await PresignedResourceFetch_D(d.image_url?.url));
      let {
        mimeType,
        data
      } = Base64DataUrlParser_f(o);
      return {
        inlineData: {
          mimeType,
          data
        }
      };
    }
    if (["tm_image_file", "tm_text_file", "tm_blob_file"].includes(d.type)) {
      let p = pdfSupported && ("user" === o.role || multimodalFunctionResponseSupported) && d.metadata?.fileFormat === "pdf" && d.metadata?.size <= 0x5000000,
        {
          text,
          base64
        } = await parseAttachmentWithCache(d, {
          rawPDF: p,
          cacheController,
          blobStorageController
        });
      if (p && base64) return {
        inline_data: {
          mime_type: "application/pdf",
          data: base64.replace(/^data:application\/pdf;base64,/, "")
        }
      };
      if (text) return {
        text
      };
      let {
        data,
        mimeType
      } = Base64DataUrlParser_f(base64);
      return U.has(mimeType) || M.some(o => mimeType.startsWith(o)) ? {
        inlineData: {
          mimeType,
          data
        }
      } : {
        text: AttachmentPromptFormatter_s(d)
      };
    }
    return {
      text: d.text
    };
  }))).filter(o => "string" != typeof o.text || "" !== o.text.trim())), "tool" === o.role) {
    let s = multimodalFunctionResponseSupported ? p.filter(o => o.inlineData || o.inline_data) : [];
    return {
      role: "user",
      parts: [{
        functionResponse: {
          name: o.name,
          response: {
            name: o.name,
            content: p.filter(o => !s.includes(o))
          },
          ...(s.length ? {
            parts: s.map(o => ({
              inlineData: {
                mimeType: o.inlineData?.mimeType ?? o.inline_data.mime_type,
                data: o.inlineData?.data ?? o.inline_data.data
              }
            }))
          } : {})
        }
      }]
    };
  }
  return {
    role: "user",
    parts: p
  };
}))).flat().map((o, s, l) => o.parts[0]?.functionResponse && l[s + 1]?.parts[0]?.functionResponse ? (l[s + 1].parts.push(...o.parts), null) : o).filter(Boolean);
