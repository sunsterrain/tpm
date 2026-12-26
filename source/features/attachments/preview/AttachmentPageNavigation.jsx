import { Button } from "../../../shared/ui/Button.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { i18n } from "@lingui/core";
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
      <Button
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
        variant="tabBase"
        tabState="idle"
        w="8"
        disabledOpacity="30"
      >
        <ChevronLeftIcon size="4" />
      </Button>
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
      <Button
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
        variant="tabBase"
        tabState="idle"
        w="8"
        disabledOpacity="30"
      >
        <ChevronRightIcon size="4" />
      </Button>
    </Row>
  );
}
