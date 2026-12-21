import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "./PresignedResourceFetch.jsx";
import { PdfTextExtractionApi as PdfTextExtractionApiImport } from "./PdfTextExtraction.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./AttachmentContentBuilders.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "./FileFormatAndMimeUtilities.jsx";
import { TextRangeExtractorApi as TextRangeExtractorApiImport } from "./TextRangeExtractor.jsx";
let AttachmentTextExtractionSection1;
let AttachmentTextExtractionApi;
var PresignedResourceFetchApi = PresignedResourceFetchApiImport,
  PdfTextExtractionApi = PdfTextExtractionApiImport,
  AttachmentContentBuildersApi = AttachmentContentBuildersApiImport,
  FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport,
  TextRangeExtractorApi = TextRangeExtractorApiImport;
let i = new Set([FileFormatAndMimeUtilitiesApi.M.PPTX, FileFormatAndMimeUtilitiesApi.M.DOCX, FileFormatAndMimeUtilitiesApi.M.XLSX]),
  AttachmentTextExtractionView = (e, {
    metadata,
    id: a,
    range,
    command,
    includeLineNumbers = false,
    includeFullText = false
  } = {}) => {
    let c = i.has((0, FileFormatAndMimeUtilitiesApi.d)({
        metadata
      })) ? "Text extraction only. Use other available tools to inspect the original file for images, charts, or layout." : null,
      u = (0, TextRangeExtractorApi.I)({
        text: String(e ?? ""),
        ...range,
        ...(includeFullText && {
          maxLines: 1 / 0,
          maxCharacters: 1 / 0
        }),
        numbered: includeLineNumbers
      }),
      x = u.lines[0],
      m = u.lines.at(-1),
      h = Object.entries({
        name: metadata?.name || a || "(Empty)",
        ...(a && {
          attachmentID: a
        }),
        ...(command && {
          command
        }),
        ...(c && {
          note: c
        }),
        totalLines: u.totalLines,
        lineCount: u.lines.length,
        ...(x && {
          startLine: x.lineNumber,
          startColumn: x.startColumn || 1,
          endLine: m.lineNumber,
          endColumn: (m.startColumn || 1) + m.text.length
        }),
        ...(includeLineNumbers && {
          format: "line:column: text"
        }),
        truncated: u.truncated,
        ...(u.nextStartLine && {
          nextStartLine: u.nextStartLine,
          nextStartColumn: u.nextStartColumn
        })
      }).map(([e, t]) => `${e}="${String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")}"`).join(" "),
      b = u.lines.map(e => includeLineNumbers ? `${e.lineNumber}:${e.startColumn || 1}: ${e.text}` : e.text).join("\n");
    return `
<FILE_CONTENT ${h}>
${b.replaceAll("</FILE_CONTENT>", "&lt;/FILE_CONTENT>")}
</FILE_CONTENT>
`;
  };
AttachmentTextExtractionSection1 = {
  f: AttachmentTextExtractionView
};
class d extends Error {}
async function o(n, {
  blobStorageController,
  rawPDF = false
} = {}) {
  let u = n.metadata?.base64;
  if (n.metadata?.localBlobID) {
    if (!blobStorageController) throw new d("Blob file found but blobStorageController is not provided");
    if (!(u = await blobStorageController.getBlobBase64(n.metadata.localBlobID, {
      metadata: n.metadata
    }))) throw new d(`Unable to access the attachment "${n.metadata.name || ""}". Please try again or check your attachments.`);
  }
  switch (n.type) {
    case "tm_image_file":
      return n.sync?.url && (u = await (0, PresignedResourceFetchApi.D)(n.sync?.url)), {
        base64: u
      };
    case "tm_text_file":
      {
        let text = n.text;
        if (!text && n.sync?.url) try {
          text = await (0, PresignedResourceFetchApi.E)(n.sync.url);
        } catch (error) {
          throw console.error("error fetching attachment", error), new d(`Unable to access the attachment "${n.metadata?.name || n.sync.url}", it may have been deleted or became unaccessible. Please try again or remove the attachments to continue the chat.`);
        }
        return {
          text: AttachmentTextExtractionView(text, n),
          rawText: text
        };
      }
    case "tm_blob_file":
      {
        if (!u && n.sync?.url) try {
          u = await (0, PresignedResourceFetchApi.D)(n.sync?.url);
        } catch (error) {
          throw console.error("error fetching attachment", error), new d(`Unable to retrieve the attachment "${n.metadata?.name || n.sync.url}". Please try again or check your attachments.`);
        }
        let i = (0, FileFormatAndMimeUtilitiesApi.d)(n);
        if (i === FileFormatAndMimeUtilitiesApi.M.PPTX) {
          let {
              pptxToText
            } = await import("../PowerPoint.js"),
            a = await pptxToText(await (0, AttachmentContentBuildersApi.F)(u, n.metadata?.name).arrayBuffer());
          return {
            text: AttachmentTextExtractionView(a, n),
            rawText: a,
            base64: u
          };
        }
        if (i === FileFormatAndMimeUtilitiesApi.M.PDF) {
          if (rawPDF) return {
            base64: u
          };
          let e = await (0, PdfTextExtractionApi.f)((0, AttachmentContentBuildersApi.F)(u, n.metadata?.name)),
            t = "";
          return {
            ...((t = "success" === e.state ? e.content : "[Could not read PDF text content]") ? {
              text: AttachmentTextExtractionView(t, n),
              rawText: t
            } : {}),
            base64: u
          };
        }
        if (i === FileFormatAndMimeUtilitiesApi.M.XLSX) {
          let {
              read,
              utils
            } = await import("xlsx"),
            l = (0, AttachmentContentBuildersApi.F)(u, n.metadata?.name),
            i = read(await l.arrayBuffer()),
            d = "";
          return i.SheetNames.forEach(e => {
            let t = i.Sheets[e],
              s = utils.sheet_to_txt(t);
            d += s;
          }), {
            text: AttachmentTextExtractionView(d, n),
            rawText: d,
            base64: u
          };
        }
        if (i === FileFormatAndMimeUtilitiesApi.M.DOCX) {
          let {
              extractRawText
            } = await import("mammoth/mammoth.browser"),
            a = await (0, AttachmentContentBuildersApi.F)(u, n.metadata?.name).arrayBuffer(),
            l = await extractRawText({
              arrayBuffer: a
            });
          if (l?.value) return {
            text: AttachmentTextExtractionView(l.value, n),
            rawText: l.value,
            base64: u
          };
          throw new d("Could not read the file.");
        }
        if (i === FileFormatAndMimeUtilitiesApi.M.TEXT) {
          let e = (0, AttachmentContentBuildersApi.F)(u, n.metadata?.name),
            t = await (0, AttachmentContentBuildersApi.E)(e);
          if ("string" == typeof t) return {
            text: AttachmentTextExtractionView(t, n),
            rawText: t,
            base64: u
          };
          throw new d("Could not read the file.");
        }
        return {
          base64: u
        };
      }
    default:
      throw new d(`Unsupported attachment type: ${n}`);
  }
}
let c = "attachment_parser",
  u = e => {
    let t = (0, FileFormatAndMimeUtilitiesApi.d)(e);
    return [FileFormatAndMimeUtilitiesApi.M.PPTX, FileFormatAndMimeUtilitiesApi.M.DOCX, FileFormatAndMimeUtilitiesApi.M.XLSX].includes(t) ? `-${t}-v3` : "";
  },
  x = async (e, {
    cacheController,
    blobStorageController,
    rawPDF = false
  } = {}) => {
    if ("tm_blob_file" === e.type && (0, FileFormatAndMimeUtilitiesApi.d)(e) === FileFormatAndMimeUtilitiesApi.M.PDF) {
      if (rawPDF) return o(e, {
        blobStorageController,
        rawPDF
      });
      let l = async () => {
          let {
            rawText
          } = await o(e, {
            blobStorageController
          });
          return rawText || "";
        },
        n = "function" == typeof cacheController && e.id ? await cacheController({
          cacheKey: `attachment-pdf-text-${e.id}`,
          cacheGroup: c,
          fn: l,
          expireInSeconds: 864e4
        }) : await l();
      return {
        rawText: n,
        text: AttachmentTextExtractionView(n, e)
      };
    }
    return cacheController && "function" == typeof cacheController && e.id ? cacheController({
      cacheKey: `attachment-${e.id}${u(e)}${e.includeFullText ? "-full-text" : ""}`,
      cacheGroup: c,
      fn: () => o(e, {
        blobStorageController
      }),
      expireInSeconds: 864e4
    }) : (cacheController || console.warn("parseAttachmentWithCache called without cache controller provided. Skipping cache."), "function" != typeof cacheController && console.warn("parseAttachmentWithCache called with invalid cache controller. Skipping cache."), e.id || console.warn("Attachment without id, skipping cache."), o(e, {
      blobStorageController
    }));
  };
AttachmentTextExtractionApi = {
  parseAttachmentTextWithCache: (e, {
    cacheController,
    blobStorageController
  } = {}) => {
    let s = async () => {
      let {
        rawText
      } = await x(e, {
        cacheController,
        blobStorageController
      });
      return {
        rawText
      };
    };
    return "function" == typeof cacheController && e.id ? cacheController({
      cacheKey: "attachment-text-" + e.id + u(e),
      cacheGroup: c,
      fn: s,
      expireInSeconds: 864e4
    }) : s();
  },
  parseAttachmentWithCache: x
};
export { AttachmentTextExtractionApi, AttachmentTextExtractionSection1 };
