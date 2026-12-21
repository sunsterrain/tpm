import { splitLines } from "./TextRangeExtractor.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.jsx";
import { extractPdfText } from "./PdfTextExtraction.jsx";
import {
  detectFileFormat,
  DOCUMENT_FILE_FORMAT,
} from "./FileFormatAndMimeUtilities.jsx";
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
  wav: "audio/wav",
};
import { handleNameType } from "./AttachmentContentBuildersParts/handleNameType.jsx";
import { handleNameType2 } from "./AttachmentContentBuildersParts/handleNameType2.jsx";
let fileToAttachment = async (a, { saveBlob }) => {
  try {
    let h,
      p,
      g = uuidv4();
    if (saveBlob) {
      let t = new Blob([a], {
        type: a.type,
      });
      await saveBlob({
        id: g,
        blob: t,
      });
      h = g;
    } else {
      console.warn(
        "DEPRECATED: Base64 conversion is deprecated, please use saveBlob instead.",
      );
      p = await readFileAsDataURL(a);
    }
    let y = {
      id: g,
      includeFullText: true,
      name: a.name,
      type: a.type,
      size: a.size,
      base64: p,
      localBlobID: h,
    };
    if (
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(a.type)
    ) {
      let t;
      try {
        t = await new Promise((t) => {
          let e = new Image(),
            r = URL.createObjectURL(a);
          e.onload = () => {
            URL.revokeObjectURL(r);
            t({
              width: e.naturalWidth,
              height: e.naturalHeight,
            });
          };
          e.onerror = () => {
            URL.revokeObjectURL(r);
            t({
              width: null,
              height: null,
            });
          };
          e.src = r;
        });
      } catch (error) {
        console.error("Error getting image dimensions", error);
      }
      return handleNameType2({
        ...y,
        id: uuidv4(),
        width: t?.width,
        height: t?.height,
      });
    }
    let d = detectFileFormat({
      mimeType: a.type,
      name: a.name,
    });
    if (d === DOCUMENT_FILE_FORMAT.PDF) {
      let t = await extractPdfText(a);
      if ("success" === t.state) {
        let content = t.content;
        return handleNameType({
          ...y,
          fileFormat: DOCUMENT_FILE_FORMAT.PDF,
          characters: content?.length,
          totalLines: splitLines(content).length,
          estimatedTokens: estimateTokenCountMemoized(content),
          thumbnailBase64: t.thumbnailBase64,
          numPages: t.numPages,
        });
      }
      return handleNameType({
        ...y,
        fileFormat: DOCUMENT_FILE_FORMAT.PDF,
        thumbnailBase64: t.thumbnailBase64,
        numPages: t.numPages,
      });
    }
    if (d === DOCUMENT_FILE_FORMAT.PPTX) {
      let { pptxToText } = await import("../PowerPoint.js"),
        i = await pptxToText(await a.arrayBuffer());
      return handleNameType({
        ...y,
        fileFormat: d,
        characters: i.length,
        totalLines: splitLines(i).length,
        estimatedTokens: estimateTokenCountMemoized(i),
      });
    }
    if (d === DOCUMENT_FILE_FORMAT.DOCX)
      try {
        let { extractRawText } = await import("mammoth/mammoth.browser"),
          i = await a.arrayBuffer(),
          f = await extractRawText({
            arrayBuffer: i,
          });
        if (f?.value) {
          let value = f.value;
          return handleNameType({
            ...y,
            fileFormat: DOCUMENT_FILE_FORMAT.DOCX,
            characters: value.length,
            totalLines: splitLines(value).length,
            estimatedTokens: estimateTokenCountMemoized(value),
          });
        }
        throw Error();
      } catch (error) {
        console.error("Error on parsing .docx file", error);
        throw Error("Could not read the file.");
      }
    if (d === DOCUMENT_FILE_FORMAT.XLSX)
      try {
        let { read, utils } = await import("xlsx"),
          f = await a.arrayBuffer(),
          l = read(f),
          u = "";
        l.SheetNames.forEach((t) => {
          let e = l.Sheets[t],
            r = utils.sheet_to_txt(e);
          u += r;
        });
        return handleNameType({
          ...y,
          fileFormat: DOCUMENT_FILE_FORMAT.XLSX,
          characters: u.length,
          totalLines: splitLines(u).length,
          estimatedTokens: estimateTokenCountMemoized(u),
        });
      } catch (error) {
        console.error("Error on parsing .xlsx file", error);
        throw Error("Could not read the file.");
      }
    let m = await readFileContent(a);
    if ("string" == typeof m)
      return handleNameType({
        ...y,
        fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
        characters: m?.length,
        totalLines: splitLines(m).length,
        estimatedTokens: estimateTokenCountMemoized(m),
      });
    return handleNameType({
      ...y,
      fileFormat: "unknown",
    });
  } catch (error) {
    console.error("Error parsing attachment", error);
    if ("QuotaExceededError" === error.name)
      throw Error("Storage quota exceeded. Please free up some space.");
    throw error;
  }
};
async function readFileContent(t) {
  return new Promise(
    t.type?.startsWith("text/") ||
    p.includes(t.name.slice(t.name.lastIndexOf(".")))
      ? (e) => {
          let fileReader = new FileReader();
          fileReader.onload = function (t) {
            e(t.target.result);
          };
          fileReader.onerror = function () {
            e(null);
          };
          fileReader.readAsText(t);
        }
      : (e) => {
          let fileReader = new FileReader();
          fileReader.onload = function (t) {
            let result = t.target.result;
            try {
              let t = new TextDecoder("utf-8", {
                fatal: true,
              }).decode(result);
              e(t);
            } catch (error) {
              console.error(error);
              e(null);
            }
          };
          fileReader.onerror = function () {
            e(null);
          };
          fileReader.readAsArrayBuffer(t);
        },
  );
}
let filesToAttachments = async (t, { saveBlob }) =>
  await Promise.all(
    Array.from(t).map(
      async (t) =>
        await fileToAttachment(t, {
          saveBlob,
        }),
    ),
  );
function readFileAsDataURL(t) {
  return new Promise((e, r) => {
    var fileReader = new FileReader();
    fileReader.onload = function (t) {
      e(t.target.result);
    };
    fileReader.onerror = function (t) {
      r(t);
    };
    fileReader.readAsDataURL(t);
  });
}
let p = [
  ".docx",
  ".csv",
  ".md",
  ".txt",
  ".json",
  ".html",
  ".htm",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".xlsx",
  ".bas",
  ".cls",
  ".frm",
];
let getExtensionFromMimeType = (t) => {
  let e = Object.entries(a).find(([, e]) => e === t);
  return e?.[0];
};
const arrayBufferToBase64 = (t) => {
  let e = new Uint8Array(t),
    r = "";
  for (let t = 0; t < e.byteLength; t++) r += String.fromCharCode(e[t]);
  return btoa(r);
};
function dataUrlToFile(t, e = "") {
  let n = t.split(";base64,"),
    i = n[0].split(":")[1],
    o = atob(n[1]),
    a = o.length,
    s = i.split(";")[0].trim().toLowerCase(),
    f = getExtensionFromMimeType(s) || s.split("/")[1],
    l = `${e || uuidv4()}.${f}`,
    u = new Uint8Array(a);
  for (let t = 0; t < a; ++t) u[t] = o.charCodeAt(t);
  return new File([u], l, {
    type: i,
  });
}
const textToBase64 = (t, e = "text/plain") => {
  if (!t) throw Error("No text provided for base64 conversion");
  let r = (function (t) {
    let e = new TextEncoder().encode(t),
      r = "";
    for (let t of e) r += String.fromCharCode(t);
    return btoa(r);
  })(t);
  return `data:${e};base64,${r}`;
};
const getMimeTypeFromExtension = (t) =>
  a[(t || "").split(".").pop()?.toLowerCase()] || "application/octet-stream";
AttachmentContentBuildersApi = {
  l: arrayBufferToBase64,
  F: dataUrlToFile,
  L: readFileAsDataURL,
  e: textToBase64,
  o: handleNameType,
  r: handleNameType2,
  U: getExtensionFromMimeType,
  C: getMimeTypeFromExtension,
  i: fileToAttachment,
  E: readFileContent,
  D: filesToAttachments,
};
export { AttachmentContentBuildersApi };
export { UuidUtilitiesApi };
export {
  dataUrlToFile,
  filesToAttachments,
  readFileAsDataURL,
  getExtensionFromMimeType,
  textToBase64,
  handleNameType2,
  handleNameType,
  readFileContent,
  fileToAttachment,
  getMimeTypeFromExtension,
  arrayBufferToBase64,
};
