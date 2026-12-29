import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { i18n } from "@lingui/core";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEventHandler, ReactEventHandler } from "react";
import { useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.tsx";
import {
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
} from "./FileFormatAndMimeUtilities.ts";
import type { Attachment } from "../../shared/types";

export const PREVIEW_BUILDERS: Record<string, any> = {
  [FILE_FORMAT.PDF]: () =>
    fetch("/payloads/292831.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.PPTX]: () =>
    fetch("/payloads/536132.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.DOCX]: () =>
    fetch("/payloads/752438.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
  [FILE_FORMAT.SPREADSHEET]: () =>
    fetch("/payloads/956945.json")
      .then((response) => response.json())
      .then((response) => ({
        default: response,
      })),
};

export async function buildPreviewDocument(previewSource: any) {
  const { default: renderPreview } = await PREVIEW_BUILDERS[previewSource]();
  const randomToken = Array.from(crypto.getRandomValues(new Uint8Array(16)), (item) =>
    item.toString(16).padStart(2, "0"),
  ).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${randomToken}'; worker-src blob:; style-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; base-uri 'none'; form-action 'none'"></head><body><script type="application/json" id="viewer-bundle">${JSON.stringify(renderPreview).replace(/</g, "\\u003c")}</script><script nonce="${randomToken}">{ const script = document.createElement('script'); script.nonce = '${randomToken}'; script.textContent = JSON.parse(document.getElementById('viewer-bundle').textContent); document.body.append(script); }</script></body></html>`;
}

export const previewURLs = new Map();

export const HIGHLIGHT_LANGUAGES: Record<string, any> = {
  [FILE_FORMAT.HTML]: "markup",
  [FILE_FORMAT.MARKDOWN]: "markdown",
};

export const TEXT_PREVIEW_FORMATS = new Set([
  FILE_FORMAT.TEXT,
  FILE_FORMAT.CODE,
  FILE_FORMAT.MARKDOWN,
]);

export async function fetchDocumentBlob({
  url,
  signal,
}: {
  url: string | undefined;
  signal?: AbortSignal;
}) {
  const response = await fetch(url!, {
    signal,
  });
  if (!response.ok) throw Error("Failed to load attachment");
  return await response.blob();
}

export interface GetLanguageInput {
  attachment: Attachment | undefined;
  format: any;
  isSourceView: boolean;
}

export function getLanguage({ attachment, format, isSourceView }: GetLanguageInput) {
  if (isSourceView) {
    return HIGHLIGHT_LANGUAGES[format];
  }
  if (format === FILE_FORMAT.CODE) {
    return hasCodeExtension(attachment!);
  }
  return null;
}

export function getDocumentPreviewURL(previewSource: any) {
  if (!previewURLs.has(previewSource)) {
    const previewURLPromise = buildPreviewDocument(previewSource).then((result) =>
      URL.createObjectURL(
        new Blob([result], {
          type: "text/html",
        }),
      ),
    );
    previewURLPromise.catch(() => previewURLs.delete(previewSource));
    previewURLs.set(previewSource, previewURLPromise);
  }
  return previewURLs.get(previewSource);
}

export interface DocumentPreviewProps {
  attachment?: Attachment;
  onClose?: MouseEventHandler<HTMLButtonElement>;
}

export function useDocumentPreview({ attachment }: DocumentPreviewProps) {
  const { blobURL, error, loading } = useAttachmentBlobUrl(attachment);
  const url = blobURL || attachment!.metadata?.base64;
  const pdfViewerRef = useRef<HTMLDivElement | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<any>(null);
  const [href, setHref] = useState<string | null>(null);
  const [downloadFailed, setDownloadFailed] = useState(false);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [isDownloading, setIsDownloading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const previewFormat = classifyPreviewFormat(attachment!);
  const [isSourceShown, setIsSourceShown] = useState(false);
  const isPDF = previewFormat === FILE_FORMAT.PDF;
  const isPresentation = previewFormat === FILE_FORMAT.PPTX;
  const isImage = isImageAttachment(attachment!);
  const fileTypeLabel = getFileTypeLabel(attachment!);
  const documentTitle =
    attachment!.metadata?.name || (isImage ? i18n._("Image attachment") : i18n._("Attachment"));
  const metadata = attachment!.metadata || {};
  const totalPages = pageCount || metadata.numPages;
  const isFileLoaded = !loading && !error && !!url;
  const loadedFormat = isFileLoaded ? previewFormat : null;
  const rendererFormat = Object.hasOwn(PREVIEW_BUILDERS, loadedFormat) ? loadedFormat : null;
  const isAudioOrVideo = previewFormat === FILE_FORMAT.AUDIO || previewFormat === FILE_FORMAT.VIDEO;
  const isDocument = !!loadedFormat && !isImage && !isAudioOrVideo;
  const hasSourceView = !!HIGHLIGHT_LANGUAGES[loadedFormat];
  const isSourceView = hasSourceView && isSourceShown;
  const isHtmlPreview = loadedFormat === FILE_FORMAT.HTML && !isSourceView;
  const isTextPreview = isSourceView || TEXT_PREVIEW_FORMATS.has(loadedFormat);
  const isMarkdown = loadedFormat === FILE_FORMAT.MARKDOWN && !isSourceView;
  const language = getLanguage({
    attachment,
    format: loadedFormat,
    isSourceView,
  });
  const handleDocumentPreviewLoad = useCallback((count: number | undefined) => {
    setPageCount(count!);
    setLoadStatus("loaded");
  }, []);
  const onError = useCallback(() => setLoadStatus("error"), []);
  const onLoad = useCallback(() => setLoadStatus("loaded"), []);
  const downloadAttachment = async () => {
    setIsDownloading(true);
    setDownloadFailed(false);
    try {
      const documentBlob =
        blob ||
        (await fetchDocumentBlob({
          url,
        }));
      downloadBlob({ blob: documentBlob, fileName: documentTitle });
    } catch (error) {
      console.error("Failed to download attachment:", error);
      setDownloadFailed(true);
    } finally {
      setIsDownloading(false);
    }
  };
  useEffect(() => {
    if (!rendererFormat) return;
    let isCancelled = false;
    getDocumentPreviewURL(rendererFormat).then(
      (result: any) => {
        if (!isCancelled) {
          setPreview(result);
        }
      },
      (error: any) => {
        if (!isCancelled) {
          console.error("Failed to load document viewer:", error);
          setLoadStatus("error");
        }
      },
    );
    return () => {
      isCancelled = true;
    };
  }, [rendererFormat]);
  useEffect(() => {
    let objectURL: any;
    if (!isDocument) return;
    const abortController = new AbortController();
    fetchDocumentBlob({
      url,
      signal: abortController.signal,
    })
      .then((result) => {
        if (!abortController.signal.aborted) {
          setBlob(result);
          if (isPDF) {
            objectURL = URL.createObjectURL(
              new Blob([result], {
                type: "application/pdf",
              }),
            );
            setHref(objectURL);
          }
        }
      })
      .catch((error) => {
        if (!abortController.signal.aborted) {
          console.error("Failed to load attachment:", error);
          setLoadStatus("error");
        }
      });
    return () => {
      abortController.abort();
      if (objectURL) {
        URL.revokeObjectURL(objectURL);
      }
    };
  }, [isDocument, url, isPDF]);
  return {
    title: documentTitle,
    fileTypeLabel,
    isImageAttachmentResult: isImage,
    metadata,
    isPDF,
    totalPages,
    isPresentation,
    pageCount,
    pageNumber,
    pdfViewerRef,
    hasSourceView,
    loadStatus,
    setIsSourceShown,
    isSourceShown,
    href,
    isFileLoaded,
    downloadAttachment,
    isDownloading,
    downloadFailed,
    loading,
    isAudioOrVideo,
    src: url,
    classifyPreviewFormatResult: loadedFormat,
    setDownloadFailed,
    previewFormat,
    onError,
    isSourceView: isTextPreview,
    blob,
    isMarkdown,
    language,
    onLoad,
    isHtmlPreview,
    rendererFormat,
    preview,
    handleDocumentPreviewLoad,
    handlePageChange: setPageNumber as (page: number | undefined) => void,
  };
}
