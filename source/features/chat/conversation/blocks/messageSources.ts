import { createPrefixedUrlKey } from "../MessageContent.tsx";
import { md5Hash } from "../../../../shared/utils/encryption.ts";
import type { Attachment, ContentPart } from "../../../../shared/types";

/** Adds link markers to the text where the provider reported a file or web source. */
export function annotateTextWithCitations({
  block,
  webSearchSources,
  fileAttachments,
}: {
  block: Attachment;
  webSearchSources: any[];
  fileAttachments: Attachment[];
}) {
  const text = block.text;
  const textAnnotations = block.textAnnotations || [];
  if (!textAnnotations.length) return text;
  const annotationsFromEnd = [...textAnnotations].sort(
    (left, right) => right.endIndex - left.endIndex,
  );
  let annotatedText = text;
  for (const item of annotationsFromEnd) {
    const startIndex = item.startIndex;
    const endIndex = item.endIndex;
    if (typeof endIndex == "number" && !(endIndex < 0) && !(endIndex > annotatedText!.length)) {
      if (item.type === "tm_file_attachment") {
        const fileName = item.fileName || "file";
        const fileID = item.fileID || "";
        const fileAttachmentIndex =
          Array.isArray(fileAttachments) && fileAttachments.length > 0
            ? fileAttachments.findIndex(
                (fileAttachment) =>
                  fileAttachment.fileID === fileID || fileAttachment.fileName === fileName,
              )
            : -1;
        const isInsideMarkdownLink = annotatedText!.slice(0, startIndex).endsWith("](");
        let replaceEndIndex = endIndex;
        if (isInsideMarkdownLink && annotatedText![endIndex] === ")") {
          replaceEndIndex = endIndex + 1;
        }
        const fileLink = `[file](#tm-file:${fileAttachmentIndex}%7C${encodeURIComponent(fileName)})`;
        annotatedText =
          annotatedText!.slice(0, replaceEndIndex) +
          fileLink +
          annotatedText!.slice(replaceEndIndex);
        continue;
      }
      if (item.type === "tm_web_search_source") {
        const sources = (Array.isArray(item.sources) ? item.sources : [])
          .map((source: any) => {
            const snippet = source.snippet || "";
            const webSearchSourceIndex = (webSearchSources || []).findIndex(
              (webSearchSource) =>
                webSearchSource.url === source.url && (webSearchSource.snippet || "") === snippet,
            );
            return webSearchSourceIndex >= 0 ? webSearchSourceIndex : null;
          })
          .filter((webSearchSourceIndex: number) => webSearchSourceIndex !== null);
        if (!sources.length) continue;
        const items = [
          ...new Set(
            sources
              .map((sourceIndex: number) => {
                const webSearchSource = webSearchSources[sourceIndex];
                if (webSearchSource?.faviconDomain) return webSearchSource.faviconDomain;
                try {
                  return new URL(webSearchSource.url).hostname;
                } catch {
                  return null;
                }
              })
              .filter(Boolean),
          ),
        ];
        const citationIndexes = sources.join(",");
        const hostnames = items.join(",");
        const citeLink = `[cite](#tm-cite:${citationIndexes}%7C${hostnames})`;
        const separator =
          annotatedText!.slice(Math.max(0, endIndex - 3), endIndex) === "```" ? "\n" : "";
        annotatedText =
          annotatedText!.slice(0, endIndex) + separator + citeLink + annotatedText!.slice(endIndex);
      }
    }
  }
  return annotatedText;
}

/** Every file the answer refers to, each listed once. */
export function collectFileAttachments({
  contentBlocks,
}: {
  contentBlocks: string | any[] | null | undefined;
}) {
  const blocks = Array.isArray(contentBlocks) ? contentBlocks : [];
  const filesByKey = new Map<any, any>();
  const fileItems = blocks.filter((item) => !!item?.metadata?.fileID);
  for (const item of blocks) {
    if (item?.type === "text") {
      for (const textAnnotation of Array.isArray(item?.textAnnotations)
        ? item.textAnnotations
        : []) {
        if (textAnnotation?.type !== "tm_file_attachment") continue;
        const fileID = typeof textAnnotation?.fileID == "string" ? textAnnotation.fileID : "";
        const fileName = typeof textAnnotation?.fileName == "string" ? textAnnotation.fileName : "";
        const apiType = typeof textAnnotation?.apiType == "string" ? textAnnotation.apiType : "";
        const fileKey = `${apiType}:${fileID || fileName}`;
        if (fileKey.trim()) {
          if (filesByKey.has(fileKey)) {
            const fileReference = filesByKey.get(fileKey);
            filesByKey.set(fileKey, {
              ...fileReference,
              fileID: fileReference?.fileID || fileID,
              fileName: fileReference?.fileName || fileName,
              apiType: fileReference?.apiType || apiType,
            });
          } else {
            const citedAttachment = fileItems.find(
              (attachment) =>
                attachment?.metadata?.fileID === fileID ||
                (fileName && attachment?.metadata?.name === fileName),
            );
            filesByKey.set(fileKey, {
              id: `tm_file_${md5Hash(fileKey)}`,
              fileID,
              fileName,
              apiType,
              originalAnnotation: textAnnotation?.originalAnnotation,
              attachmentFile: citedAttachment || null,
            });
          }
        }
      }
    }
  }
  return Array.from(filesByKey.values());
}

/** Every web page the answer refers to, each listed once. */
export function collectWebSearchSources({
  contentBlocks,
}: {
  contentBlocks: string | ContentPart[] | undefined | null;
}) {
  const blocks = Array.isArray(contentBlocks) ? contentBlocks : [];
  const sourcesByKey = new Map<any, any>();
  for (const item of blocks) {
    if (item?.type === "text") {
      for (const textAnnotation of Array.isArray(item?.textAnnotations)
        ? item.textAnnotations
        : []) {
        if (textAnnotation?.type === "tm_web_search_source") {
          for (const source of Array.isArray(textAnnotation?.sources)
            ? textAnnotation.sources
            : []) {
            const url = typeof source?.url == "string" ? source.url : "";
            if (!url) continue;
            const title = typeof source?.title == "string" ? source.title : undefined;
            const snippet = typeof source?.snippet == "string" ? source.snippet : undefined;
            const faviconDomain =
              typeof source?.faviconDomain == "string" ? source.faviconDomain : undefined;
            const sourceKey = `${url}::${snippet || ""}`;
            if (sourcesByKey.has(sourceKey)) continue;
            const prefixedUrlKey = createPrefixedUrlKey({
              prefix: "ws_src",
              url: sourceKey,
            });
            sourcesByKey.set(sourceKey, {
              id: prefixedUrlKey || url,
              url,
              ...(title
                ? {
                    title,
                  }
                : {}),
              ...(snippet
                ? {
                    snippet,
                  }
                : {}),
              ...(faviconDomain
                ? {
                    faviconDomain,
                  }
                : {}),
              ...(textAnnotation?.apiType
                ? {
                    provider: textAnnotation.apiType,
                  }
                : {}),
            });
          }
        }
      }
    }
  }
  return Array.from(sourcesByKey.values());
}
