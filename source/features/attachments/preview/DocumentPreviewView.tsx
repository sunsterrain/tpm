import { Box } from "../../../shared/ui/Box.tsx";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import {
  postMessageToIframe,
  VIEWER_READY_EVENT,
  VIEWER_ERROR_EVENT,
  VIEWER_LOADED_EVENT,
  toPositivePageCount,
  VIEWER_PAGE_EVENT,
} from "../documentPreviewHelpers.ts";
import { getDocumentPreviewLabels } from "./getDocumentPreviewLabels.ts";
import type { RefObject, Ref } from "react";

function getViewerMessage(messageData: any) {
  switch (messageData?.type) {
    case VIEWER_READY_EVENT:
    case VIEWER_ERROR_EVENT:
      return {
        type: messageData.type,
      };
    case VIEWER_LOADED_EVENT:
      return {
        type: messageData.type,
        pageCount: toPositivePageCount(messageData.pageCount) || 0,
      };
    case VIEWER_PAGE_EVENT: {
      const positivePageCount = toPositivePageCount(messageData.page);
      return positivePageCount
        ? {
            type: messageData.type,
            page: positivePageCount,
          }
        : null;
    }
    default:
      return null;
  }
}

interface DocumentPreviewViewProps {
  src?: string;
  title?: string;
  blob?: any;
  onLoad?: (pageCount: number | undefined) => void;
  onPageChange?: (page: number | undefined) => void;
  onError?: () => void;
}

export const DocumentPreviewView = forwardRef(function DocumentPreviewView(
  { src, title, blob, onLoad, onPageChange, onError }: DocumentPreviewViewProps,
  ref: Ref<any>,
) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isViewerReady, setIsViewerReady] = useState(false);
  useImperativeHandle(
    ref,
    () => ({
      scrollToPage(page: any) {
        (postMessageToIframe as any)({
          iframe: iframeRef.current,
          message: {
            type: "tm-document-viewer-go-to-page",
            page,
          },
        });
      },
    }),
    [],
  );
  useEffect(() => {
    const handleMessage = (messageEvent: MessageEvent<any>) => {
      if (!iframeRef.current || messageEvent.source !== iframeRef.current.contentWindow) return;
      const viewerMessage = getViewerMessage(messageEvent.data);
      if (viewerMessage?.type === VIEWER_READY_EVENT) {
        setIsViewerReady(true);
      } else if (viewerMessage?.type === VIEWER_LOADED_EVENT) {
        onLoad!(viewerMessage.pageCount);
      } else if (viewerMessage?.type === VIEWER_PAGE_EVENT) {
        onPageChange!(viewerMessage.page);
      } else if (viewerMessage?.type === VIEWER_ERROR_EVENT) {
        onError!();
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onLoad, onPageChange, onError]);
  useEffect(() => {
    if (isViewerReady) return;
    const timeoutID = setTimeout(onError!, 15_000);
    return () => clearTimeout(timeoutID);
  }, [isViewerReady, onError]);
  useEffect(() => {
    if (!isViewerReady || !blob) return;
    let isCancelled = false;
    blob.arrayBuffer().then((result: any) => {
      let labels;
      if (!isCancelled) {
        try {
          labels = getDocumentPreviewLabels();
        } catch (error) {
          console.error(error);
          onError!();
          return;
        }
        (postMessageToIframe as any)({
          iframe: iframeRef.current,
          message: {
            type: "tm-document-viewer-file",
            data: result,
            labels,
            theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
          },
          transfer: [result],
        });
      }
    }, onError);
    return () => {
      isCancelled = true;
    };
  }, [isViewerReady, blob, onError]);
  return (
    <Box
      as="iframe"
      ref={iframeRef}
      title={title}
      sandbox="allow-scripts"
      src={src}
      fullWidth
      grow
      minHeightZero
      borderWidth="0"
    />
  );
});
