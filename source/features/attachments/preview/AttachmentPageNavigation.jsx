import { Row } from "../../../shared/ui/Row.jsx";
import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { BUTTON_BASE_CLASS, TAB_BUTTON_HOVER_CLASS } from "../../../shared/ui/TabButtonStyles.ts";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

export function AttachmentPageNavigation({ isPresentation, pageNumber, pdfViewerRef, pageCount }) {
  return (
    <Row
      role="group"
      aria-label={
        isPresentation
          ? i18n._({
              id: "h_BvdS" /* Presentation slides */,
            })
          : i18n._({
              id: "UqpbFs" /* Document pages */,
            })
      }
      noShrink
      textSize="sm"
    >
      <button
        data-element-id="attachment-viewer-previous-page-button"
        type="button"
        aria-label={
          isPresentation
            ? i18n._({
                id: "Bi9a68" /* Previous slide */,
              })
            : i18n._({
                id: "aHKcKc" /* Previous page */,
              })
        }
        disabled={pageNumber === 1}
        onClick={() => pdfViewerRef.current?.scrollToPage(pageNumber - 1)}
        className={joinClassNames(
          BUTTON_BASE_CLASS,
          TAB_BUTTON_HOVER_CLASS,
          "w-8 disabled:opacity-30",
        )}
      >
        <ChevronLeftIcon className="h-4 w-4" />
      </button>
      <Text
        aria-live="polite"
        aria-label={
          isPresentation
            ? i18n._({
                id: "SDtLi0" /* Slide {pageNumber} of {pageCount} */,
                values: {
                  pageNumber,
                  pageCount,
                },
              })
            : i18n._({
                id: "h8AO0f" /* Page {pageNumber} of {pageCount} */,
                values: {
                  pageNumber,
                  pageCount,
                },
              })
        }
        nowrap
        tabular
        px="1"
      >
        {pageNumber}
        {" / "}
        {pageCount}
      </Text>
      <button
        data-element-id="attachment-viewer-next-page-button"
        type="button"
        aria-label={
          isPresentation
            ? i18n._({
                id: "78JEJ2" /* Next slide */,
              })
            : i18n._({
                id: "_dqduX" /* Next page */,
              })
        }
        disabled={pageNumber === pageCount}
        onClick={() => pdfViewerRef.current?.scrollToPage(pageNumber + 1)}
        className={joinClassNames(
          BUTTON_BASE_CLASS,
          TAB_BUTTON_HOVER_CLASS,
          "w-8 disabled:opacity-30",
        )}
      >
        <ChevronRightIcon className="h-4 w-4" />
      </button>
    </Row>
  );
}
