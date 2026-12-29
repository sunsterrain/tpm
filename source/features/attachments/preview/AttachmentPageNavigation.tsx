import { Button } from "../../../shared/ui/Button.tsx";

import { i18n } from "@lingui/core";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";

import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { RefObject } from "react";

interface AttachmentPageNavigationProps {
  isPresentation: boolean;
  pageNumber: number;
  pdfViewerRef: RefObject<any>;
  pageCount: number;
}

export function AttachmentPageNavigation({
  isPresentation,
  pageNumber,
  pdfViewerRef,
  pageCount,
}: AttachmentPageNavigationProps) {
  return (
    <div
      role="group"
      aria-label={isPresentation ? i18n._("Presentation slides") : i18n._("Document pages")}
      className="flex items-center shrink-0 text-sm"
    >
      <Button
        data-element-id="attachment-viewer-previous-page-button"
        type="button"
        aria-label={isPresentation ? i18n._("Previous slide") : i18n._("Previous page")}
        disabled={pageNumber === 1}
        onClick={() => pdfViewerRef.current?.scrollToPage(pageNumber - 1)}
        variant="tabBase"
        tabState="idle"
        className="w-8 disabled:opacity-30"
      >
        <ChevronLeftIcon className="w-4 h-4" />
      </Button>
      <span
        aria-live="polite"
        aria-label={
          isPresentation
            ? i18n._("Slide {pageNumber} of {pageCount}", {
                pageNumber,
                pageCount,
              })
            : i18n._("Page {pageNumber} of {pageCount}", {
                pageNumber,
                pageCount,
              })
        }
        className="whitespace-nowrap tabular-nums px-1"
      >
        {pageNumber}
        {" / "}
        {pageCount}
      </span>
      <Button
        data-element-id="attachment-viewer-next-page-button"
        type="button"
        aria-label={isPresentation ? i18n._("Next slide") : i18n._("Next page")}
        disabled={pageNumber === pageCount}
        onClick={() => pdfViewerRef.current?.scrollToPage(pageNumber + 1)}
        variant="tabBase"
        tabState="idle"
        className="w-8 disabled:opacity-30"
      >
        <ChevronRightIcon className="w-4 h-4" />
      </Button>
    </div>
  );
}
