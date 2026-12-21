import { S as TextRangeExtractor_S } from "./TextRangeExtractor.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
import { v as TextRangeExtractor_v } from "./TextRangeExtractor.jsx";
import { f as PdfTextExtraction_f } from "./PdfTextExtraction.jsx";
import { T as FileFormatAndMimeUtilities_T, M as FileFormatAndMimeUtilities_M } from "./FileFormatAndMimeUtilities.jsx";
let AttachmentContentBuildersApi;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let a = {
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  csv: "text/csv",
  txt: "text/plain",
  json: "application/json",
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  html: "text/html",
  xml: "application/xml",
  zip: "application/zip",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  wav: "audio/wav"
};
import { handleNameType } from "./AttachmentContentBuildersParts/handleNameType.jsx";
import { handleNameType2 } from "./AttachmentContentBuildersParts/handleNameType2.jsx";
let l = async (a, {
  saveBlob
}) => {
  try {
    let h,
      p,
      g = UuidUtilities_f2();
    if (saveBlob) {
      let t = new Blob([a], {
        type: a.type
      });
      await saveBlob({
        id: g,
        blob: t
      }), h = g;
    } else console.warn("DEPRECATED: Base64 conversion is deprecated, please use saveBlob instead."), p = await c(a);
    let y = {
      id: g,
      includeFullText: true,
      name: a.name,
      type: a.type,
      size: a.size,
      base64: p,
      localBlobID: h
    };
    if (["image/jpeg", "image/png", "image/gif", "image/webp"].includes(a.type)) {
      let t;
      try {
        t = await new Promise(t => {
          let e = new Image(),
            r = URL.createObjectURL(a);
          e.onload = () => {
            URL.revokeObjectURL(r), t({
              width: e.naturalWidth,
              height: e.naturalHeight
            });
          }, e.onerror = () => {
            URL.revokeObjectURL(r), t({
              width: null,
              height: null
            });
          }, e.src = r;
        });
      } catch (error) {
        console.error("Error getting image dimensions", error);
      }
      return handleNameType2({
        ...y,
        id: UuidUtilities_f2(),
        width: t?.width,
        height: t?.height
      });
    }
    let d = FileFormatAndMimeUtilities_T({
      mimeType: a.type,
      name: a.name
    });
    if (d === FileFormatAndMimeUtilities_M.PDF) {
      let t = await PdfTextExtraction_f(a);
      if ("success" === t.state) {
        let content = t.content;
        return handleNameType({
          ...y,
          fileFormat: FileFormatAndMimeUtilities_M.PDF,
          characters: content?.length,
          totalLines: TextRangeExtractor_S(content).length,
          estimatedTokens: TextRangeExtractor_v(content),
          thumbnailBase64: t.thumbnailBase64,
          numPages: t.numPages
        });
      }
      return handleNameType({
        ...y,
        fileFormat: FileFormatAndMimeUtilities_M.PDF,
        thumbnailBase64: t.thumbnailBase64,
        numPages: t.numPages
      });
    }
    if (d === FileFormatAndMimeUtilities_M.PPTX) {
      let {
          pptxToText
        } = await import("../PowerPoint.js"),
        i = await pptxToText(await a.arrayBuffer());
      return handleNameType({
        ...y,
        fileFormat: d,
        characters: i.length,
        totalLines: TextRangeExtractor_S(i).length,
        estimatedTokens: TextRangeExtractor_v(i)
      });
    }
    if (d === FileFormatAndMimeUtilities_M.DOCX) try {
      let {
          extractRawText
        } = await import("mammoth/mammoth.browser"),
        i = await a.arrayBuffer(),
        f = await extractRawText({
          arrayBuffer: i
        });
      if (f?.value) {
        let value = f.value;
        return handleNameType({
          ...y,
          fileFormat: FileFormatAndMimeUtilities_M.DOCX,
          characters: value.length,
          totalLines: TextRangeExtractor_S(value).length,
          estimatedTokens: TextRangeExtractor_v(value)
        });
      }
      throw Error();
    } catch (error) {
      throw console.error("Error on parsing .docx file", error), Error("Could not read the file.");
    }
    if (d === FileFormatAndMimeUtilities_M.XLSX) try {
      let {
          read,
          utils
        } = await import("xlsx"),
        f = await a.arrayBuffer(),
        l = read(f),
        u = "";
      return l.SheetNames.forEach(t => {
        let e = l.Sheets[t],
          r = utils.sheet_to_txt(e);
        u += r;
      }), handleNameType({
        ...y,
        fileFormat: FileFormatAndMimeUtilities_M.XLSX,
        characters: u.length,
        totalLines: TextRangeExtractor_S(u).length,
        estimatedTokens: TextRangeExtractor_v(u)
      });
    } catch (error) {
      throw console.error("Error on parsing .xlsx file", error), Error("Could not read the file.");
    }
    let m = await u(a);
    if ("string" == typeof m) return handleNameType({
      ...y,
      fileFormat: FileFormatAndMimeUtilities_M.TEXT,
      characters: m?.length,
      totalLines: TextRangeExtractor_S(m).length,
      estimatedTokens: TextRangeExtractor_v(m)
    });
    return handleNameType({
      ...y,
      fileFormat: "unknown"
    });
  } catch (error) {
    if (console.error("Error parsing attachment", error), "QuotaExceededError" === error.name) throw Error("Storage quota exceeded. Please free up some space.");
    throw error;
  }
};
async function u(t) {
  return new Promise(t.type?.startsWith("text/") || p.includes(t.name.slice(t.name.lastIndexOf("."))) ? e => {
    let fileReader = new FileReader();
    fileReader.onload = function (t) {
      e(t.target.result);
    }, fileReader.onerror = function () {
      e(null);
    }, fileReader.readAsText(t);
  } : e => {
    let fileReader = new FileReader();
    fileReader.onload = function (t) {
      let result = t.target.result;
      try {
        let t = new TextDecoder("utf-8", {
          fatal: true
        }).decode(result);
        e(t);
      } catch (error) {
        console.error(error), e(null);
      }
    }, fileReader.onerror = function () {
      e(null);
    }, fileReader.readAsArrayBuffer(t);
  });
}
let h = async (t, {
  saveBlob
}) => await Promise.all(Array.from(t).map(async t => await l(t, {
  saveBlob
})));
function c(t) {
  return new Promise((e, r) => {
    var fileReader = new FileReader();
    fileReader.onload = function (t) {
      e(t.target.result);
    }, fileReader.onerror = function (t) {
      r(t);
    }, fileReader.readAsDataURL(t);
  });
}
let p = [".docx", ".csv", ".md", ".txt", ".json", ".html", ".htm", ".jpg", ".jpeg", ".png", ".gif", ".webp", ".xlsx", ".bas", ".cls", ".frm"];
let g = t => {
  let e = Object.entries(a).find(([, e]) => e === t);
  return e?.[0];
};
const AttachmentContentBuilders_l = t => {
  let e = new Uint8Array(t),
    r = "";
  for (let t = 0; t < e.byteLength; t++) r += String.fromCharCode(e[t]);
  return btoa(r);
};
function AttachmentContentBuilders_F(t, e = "") {
  let n = t.split(";base64,"),
    i = n[0].split(":")[1],
    o = atob(n[1]),
    a = o.length,
    s = i.split(";")[0].trim().toLowerCase(),
    f = g(s) || s.split("/")[1],
    l = `${e || UuidUtilities_f2()}.${f}`,
    u = new Uint8Array(a);
  for (let t = 0; t < a; ++t) u[t] = o.charCodeAt(t);
  return new File([u], l, {
    type: i
  });
}
const AttachmentContentBuilders_e = (t, e = "text/plain") => {
  if (!t) throw Error("No text provided for base64 conversion");
  let r = function (t) {
    let e = new TextEncoder().encode(t),
      r = "";
    for (let t of e) r += String.fromCharCode(t);
    return btoa(r);
  }(t);
  return `data:${e};base64,${r}`;
};
const AttachmentContentBuilders_C = t => a[(t || "").split(".").pop()?.toLowerCase()] || "application/octet-stream";
AttachmentContentBuildersApi = {
  l: AttachmentContentBuilders_l,
  F: AttachmentContentBuilders_F,
  L: c,
  e: AttachmentContentBuilders_e,
  o: handleNameType,
  r: handleNameType2,
  U: g,
  C: AttachmentContentBuilders_C,
  i: l,
  E: u,
  D: h
};
export { AttachmentContentBuildersApi };
export { UuidUtilitiesApi };
export { AttachmentContentBuilders_F, h as D, c as L, g as U, AttachmentContentBuilders_e, handleNameType2, handleNameType, u as E, l as i, AttachmentContentBuilders_C, AttachmentContentBuilders_l };
