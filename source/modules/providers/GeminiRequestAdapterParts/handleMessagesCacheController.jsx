import { M, U, B, N, L } from "../GeminiRequestAdapter.jsx";
import { m as ProviderToolConstants_m, ProviderToolConstants_$, ProviderToolConstants_e } from "../ProviderToolConstants.jsx";
import { p as ApplicationConstants_p } from "../../state/ApplicationConstants.jsx";
import { ContextWindowTruncation_e } from "../../chat/ContextWindowTruncation.jsx";
import { s as AttachmentPromptFormatter_s } from "../../attachments/AttachmentPromptFormatter.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { f as OpenAIChatCompletionsAdapter_f } from "../OpenAIChatCompletionsAdapter.jsx";
import { XP as ChatUtilities_XP } from "../../ChatUtilities.jsx";
import { metrics } from "@sentry/browser";
import * as Lodash from "lodash";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  reasoningSupported,
  pdfSupported,
  pdfDetail,
  externalImageURLSupported = true
}) => {
  let {
      totalSizeInMB
    } = ChatUtilities_XP(messages),
    f = pdfSupported && totalSizeInMB <= 50;
  return ((o = []) => o.map(o => {
    let s = M[o.type] || (o.role && (!o.type || "message" === o.type) ? U : []),
      l = Lodash.default.pickBy(Lodash.default.pick(o, s), o => null != o);
    return "content" in l && (l.content = B({
      content: l.content,
      role: l.role
    })), l;
  }).filter(o => Object.keys(o).length > 0))((await Promise.all(messages.map(async o => {
    if (["user", "tool"].includes(o.role) && Array.isArray(o.content)) {
      let u = (await Promise.all(o.content.map(async o => {
        let u = OpenAIChatCompletionsAdapter_f(o);
        if (u) return u;
        if ("tm_image_file" === o.type) {
          let u;
          if (o.metadata?.localBlobID) {
            if (!blobStorageController) throw Error("Blob file found but blobStorageController is not provided");
            if (!(u = await blobStorageController.getBlobBase64(o.metadata.localBlobID, {
              metadata: o.metadata
            }))) throw Error(`Unable to access the attachment "${o.metadata.name || ""}". Please try again or check your attachments.`);
          } else if (!externalImageURLSupported && o.sync?.url) {
            let {
              base64
            } = await parseAttachmentWithCache(o, {
              cacheController,
              blobStorageController
            });
            u = base64;
          } else u = o.sync?.url || o.metadata.base64;
          return {
            type: "image_url",
            image_url: {
              url: u,
              detail: "high"
            }
          };
        }
        if (["tm_text_file", "tm_blob_file"].includes(o.type)) {
          let u = f && o.metadata?.fileFormat === "pdf" && o.metadata?.size < 0x3200000;
          if (u && o.sync?.url) return {
            type: "file",
            file: {
              file_url: o.sync.url,
              detail: pdfDetail
            }
          };
          let {
            text,
            base64
          } = await parseAttachmentWithCache(o, {
            rawPDF: u,
            cacheController,
            blobStorageController
          });
          return u ? {
            type: "file",
            file: {
              filename: o.metadata?.name || "file.pdf",
              file_data: base64,
              detail: pdfDetail
            }
          } : text ? {
            type: "text",
            text
          } : {
            type: "text",
            text: AttachmentPromptFormatter_s(o)
          };
        }
        return o;
      }))).filter(Boolean).filter(o => "string" != typeof o.text || "" !== o.text.trim());
      return {
        ...o,
        content: ContextWindowTruncation_e(u)
      };
    }
    return o;
  }))).map(o => Array.isArray(o.content) ? {
    ...o,
    content: o.content.map(s => {
      if ("text" === s.type) {
        let {
          textAnnotations,
          ...u
        } = s;
        return {
          ...u,
          type: "assistant" === o.role ? "output_text" : "input_text"
        };
      }
      if ("file" === s.type) return {
        ...s.file,
        type: "input_file"
      };
      if ("refusal" === s.type) {
        let {
          text,
          ...l
        } = s;
        return {
          ...l,
          refusal: text
        };
      }
      return "image_url" === s.type ? {
        type: "input_image",
        image_url: s.image_url?.url,
        detail: s.image_url?.detail || "auto"
      } : s;
    })
  } : o).map(o => Array.isArray(o.content) && "assistant" === o.role ? {
    ...o,
    content: o.content.filter(o => !ApplicationConstants_p.includes(o.type) || o.type === ProviderToolConstants_m)
  } : o).flatMap(o => (({
    message,
    reasoningSupported: s
  }) => {
    if ("tool" === message.role) {
      var l;
      return [{
        type: "function_call_output",
        call_id: message.tool_call_id,
        output: Array.isArray(l = message.content) && l.length ? l.map(o => N.tool.includes(o?.type) ? B({
          content: [o],
          role: "tool"
        })[0] : {
          type: "input_text",
          text: JSON.stringify(o)
        }) : "string" == typeof l ? l : JSON.stringify(l)
      }];
    }
    if ("assistant" !== message.role) return [message];
    let {
        tool_calls,
        reasoning_summary,
        otherOutputs,
        outputOrder,
        ...m
      } = message,
      h = s && Array.isArray(reasoning_summary) ? reasoning_summary : [],
      g = Array.isArray(tool_calls) ? tool_calls.map(o => ({
        id: o.output_item_id,
        arguments: o.function.arguments,
        call_id: o.call_id || o.id,
        name: o.function.name,
        type: "function_call"
      })) : [],
      f = m.content && (!Array.isArray(m.content) || m.content.length > 0) ? (o => {
        if (!Array.isArray(o.content) || !o.content.some(o => o.type === ProviderToolConstants_m)) return [o];
        let s = [],
          l = [];
        for (let u of o.content) if (u.type === ProviderToolConstants_m) {
          if (u.name !== ProviderToolConstants_$.OPENAI_CODE_EXECUTION) continue;
          l.length > 0 && (s.push({
            ...o,
            content: l
          }), l = []), s.push(u.originalCall);
        } else u.type !== ProviderToolConstants_e && l.push(u);
        return l.length > 0 && s.push({
          ...o,
          content: l
        }), s.length > 0 ? s : [o];
      })(m) : [];
    return (({
      items,
      outputOrder: s
    }) => {
      if (!Array.isArray(s) || 0 === s.length) return items;
      let l = new Map();
      return s.forEach((o, s) => {
        let u = L(o);
        u && !l.has(u) && l.set(u, s);
      }), [...items].sort((o, s) => (l.get(o.id) ?? 1 / 0) - (l.get(s.id) ?? 1 / 0));
    })({
      items: [...h, ...(Array.isArray(otherOutputs) ? otherOutputs : []), ...f, ...g].map(o => ({
        ...o,
        id: L(o)
      })),
      outputOrder
    });
  })({
    message: o,
    reasoningSupported
  })).map((o, s, l) => "code_interpreter_call" === o.type || "reasoning" === o.type && l[s + 1]?.type === "code_interpreter_call" ? o : Lodash.default.omit(o, "id")).filter((o, s, l) => "reasoning" !== o.type || l[s + 1]?.role !== "user" || (metrics.count("invalid_reasoning_message", 1), false)));
};
