import { ThemedButton } from "../ui/ThemedButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { DownloadIcon } from "../icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ArrowUpRightIcon } from "../icons/ArrowUpRightIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { TextBlobPreview } from "../DocumentPreviewParts/TextBlobPreview.jsx";
import { i18n } from "@lingui/core";
import { formatBytes } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
} from "../ui/TabButtonStyles.jsx";
import { FILE_FORMAT } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentTypeIcon } from "../attachments/AttachmentTypeIcon.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AttachmentViewerPanel({
  title,
  fileTypeLabel,
  isImageAttachmentResult,
  metadata,
  matches,
  totalPages,
  matches2,
  pageCount,
  pageNumber,
  _ViewxRef,
  isMissing,
  loadStatus,
  setFlag,
  Y10: isSourceShown,
  href,
  isMissing2,
  handleGlobal,
  value: disabled,
  onClose,
  downloadFailed,
  loading,
  matches3,
  src,
  classifyPreviewFormatResult,
  setFlag2,
  classifyPreviewFormatResult2: $10,
  onError,
  isSourceView,
  blob,
  isMarkdown,
  language,
  onLoad,
  matches4,
  BlobNameView,
  classifyPreviewFormatResult3: classifyPreviewFormatResult2,
  preview,
  DocumentPreviewView,
  handleDocumentPreviewLoad,
  handlePageChange,
  attachment,
}) {
  return (
    <section
      data-element-id="attachment-viewer-panel"
      aria-label={i18n._({
        id: "di2vMr" /* Attachment viewer */,
      })}
      className="flex h-full min-h-0 flex-col border-s border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
    >
      <Row
        noShrink
        gap="1"
        borderBottom
        line="slate"
        px="3"
        py="1"
        extraClassName="pt-safe-offset-1"
      >
        <Row minZero grow className="items-baseline" gap="2.5" align="none">
          <Heading minZero truncate scale="sm" weight="semibold" title={title}>
            {title}
          </Heading>
          <Paragraph
            className="max-w-[45%]"
            noShrink
            truncate
            scale="xs"
            extraClassName="leading-5"
            tone="soft"
          >
            {fileTypeLabel ||
              (isImageAttachmentResult
                ? i18n._({
                    id: "hG89Ed" /* Image */,
                  })
                : i18n._({
                    id: "J2eKUI" /* File */,
                  }))}
            {metadata.size != null ? (
              <>
                {" · "}
                {formatBytes(metadata.size)}
              </>
            ) : null}
            {matches && totalPages ? (
              <>
                {" "}
                {"· "}
                <Trans
                  id="NsP772"
                  /* {totalPages} pages */ values={{
                    totalPages,
                  }}
                />
              </>
            ) : null}
            {matches2 && pageCount ? (
              <>
                {" "}
                {"· "}
                <Trans
                  id="o5Fxma"
                  /* {pageCount} slides */ values={{
                    pageCount,
                  }}
                />
              </>
            ) : null}
            {isImageAttachmentResult && metadata.width && metadata.height ? (
              <>
                {" "}
                {"· "}
                {metadata.width}
                {" × "}
                {metadata.height}
              </>
            ) : null}
          </Paragraph>
        </Row>
        {pageCount ? (
          <Row
            role="group"
            aria-label={
              matches2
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
                matches2
                  ? i18n._({
                      id: "Bi9a68" /* Previous slide */,
                    })
                  : i18n._({
                      id: "aHKcKc" /* Previous page */,
                    })
              }
              disabled={pageNumber === 1}
              onClick={() => _ViewxRef.current?.scrollToPage(pageNumber - 1)}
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
                matches2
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
                matches2
                  ? i18n._({
                      id: "78JEJ2" /* Next slide */,
                    })
                  : i18n._({
                      id: "_dqduX" /* Next page */,
                    })
              }
              disabled={pageNumber === pageCount}
              onClick={() => _ViewxRef.current?.scrollToPage(pageNumber + 1)}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
                "w-8 disabled:opacity-30",
              )}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </Row>
        ) : null}
        {isMissing && loadStatus !== "error" ? (
          <button
            data-element-id="attachment-viewer-source-toggle-button"
            type="button"
            onClick={() => setFlag((wasShown) => !wasShown)}
            aria-pressed={isSourceShown}
            aria-label={
              isSourceShown
                ? i18n._({
                    id: "fsyAH8" /* Show preview */,
                  })
                : i18n._({
                    id: "Y6SK9K" /* Show source */,
                  })
            }
            data-tooltip-id="global"
            data-tooltip-content={
              isSourceShown
                ? i18n._({
                    id: "fsyAH8" /* Show preview */,
                  })
                : i18n._({
                    id: "Y6SK9K" /* Show source */,
                  })
            }
            className={joinClassNames(
              BUTTON_BASE_CLASS,
              TAB_BUTTON_HOVER_CLASS,
              "w-9 shrink-0",
            )}
          >
            {isSourceShown ? (
              <EyeIcon className="h-4 w-4" />
            ) : (
              <CodeFileIcon className="h-4 w-4" />
            )}
          </button>
        ) : null}
        {href ? (
          <>
            <Anchor
              data-element-id="attachment-viewer-open-new-tab-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={i18n._({
                id: "Alx2_L" /* Open in new tab */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "Alx2_L" /* Open in new tab */,
              })}
              noShrink
              w="9"
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
              )}
            >
              <ArrowUpRightIcon className="h-4 w-4" />
            </Anchor>
          </>
        ) : null}
        {isMissing2 ? (
          <Button
            data-element-id="attachment-viewer-download-button"
            type="button"
            onClick={handleGlobal}
            disabled={disabled}
            aria-label={i18n._({
              id: "ueLv9s" /* Download attachment */,
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "mzI_c-" /* Download */,
            })}
            noShrink
            fadedWhenDisabled
            w="9"
            className={joinClassNames(
              BUTTON_BASE_CLASS,
              TAB_BUTTON_HOVER_CLASS,
            )}
          >
            {disabled ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <DownloadIcon className="h-4 w-4" />
            )}
          </Button>
        ) : null}
        <button
          data-element-id="attachment-viewer-close-button"
          type="button"
          onClick={onClose}
          aria-label={i18n._({
            id: "UHaz0_" /* Close attachment panel */,
          })}
          className={joinClassNames(
            BUTTON_BASE_CLASS,
            TAB_BUTTON_HOVER_CLASS,
            "w-9 shrink-0",
          )}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </Row>
      {downloadFailed ? (
        <Stack role="alert" px="4" py="3" textSize="sm" tone="danger">
          <Trans
            id="08z0rD" /* Unable to load this attachment. Please try again. */
          />
        </Stack>
      ) : null}
      {loading ? (
        <Stack
          role="status"
          layout="row"
          minHeightZero
          grow
          align="center"
          justify="center"
          gap="2"
          fill="slateMist"
          textSize="sm"
          extraClassName="dark:bg-zinc-800"
        >
          <LoadingSpinner />
          <Trans id="nSgEqx" /* Loading preview… */ />
        </Stack>
      ) : isMissing2 &&
        loadStatus !== "error" &&
        (isImageAttachmentResult || matches3
          ? src
          : classifyPreviewFormatResult) ? (
        isImageAttachmentResult ? (
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            fill="slateMist"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            <img
              src={src}
              alt={metadata.alt || title}
              onError={() => setFlag2(true)}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </Stack>
        ) : matches3 ? (
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            fill="slateMist"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            {$10 === FILE_FORMAT.AUDIO ? (
              <audio
                data-element-id="attachment-viewer-audio"
                controls={true}
                src={src}
                onError={onError}
                className="w-full max-w-md"
              />
            ) : (
              <video
                data-element-id="attachment-viewer-video"
                controls={true}
                playsInline={true}
                src={src}
                onError={onError}
                className="max-h-full max-w-full rounded-lg bg-black"
              />
            )}
          </Stack>
        ) : (
          <Stack
            layout="column"
            grow
            position="relative"
            minHeightZero
            fill="slateMist"
            className="dark:bg-zinc-800"
          >
            {isSourceView && blob ? (
              <TextBlobPreview
                blob={blob}
                isMarkdown={isMarkdown}
                language={language}
                onLoad={onLoad}
                onError={onError}
                key={language || (isMarkdown ? "markdown" : "text")}
              />
            ) : null}
            {matches4 && blob ? (
              <BlobNameView blob={blob} name={title} onLoad={onLoad} />
            ) : null}
            {classifyPreviewFormatResult2 && preview ? (
              <DocumentPreviewView
                ref={_ViewxRef}
                src={preview}
                title={i18n._({
                  id: "KmmyNb" /* {name} preview */,
                  values: {
                    name: title,
                  },
                })}
                blob={blob}
                onLoad={handleDocumentPreviewLoad}
                onPageChange={handlePageChange}
                onError={onError}
                key={preview}
              />
            ) : null}
            {loadStatus === "loading" ? (
              <CenteredRow
                role="status"
                gap="2"
                position="absolute"
                textSize="sm"
                fill="slateMist"
                edges="all"
                className="dark:bg-zinc-800"
              >
                <LoadingSpinner />
                <Trans id="nSgEqx" /* Loading preview… */ />
              </CenteredRow>
            ) : null}
          </Stack>
        )
      ) : (
        <Stack
          layout="row"
          minHeightZero
          grow
          align="center"
          justify="center"
          overflow="yAuto"
          fill="slateFaint"
          padding="6"
          extraClassName="dark:bg-white/[0.02]"
        >
          <Box
            line="slateGlass"
            fill="page"
            fullWidth
            padding="6"
            rounded="2xl"
            textAlign="center"
            bordered
            maxWidth="sm"
          >
            <Stack
              tone="soft"
              fill="slate"
              box="16"
              layout="row"
              align="center"
              justify="center"
              rounded="2xl"
              mb="4"
              mx="auto"
            >
              <AttachmentTypeIcon attachment={attachment} className="h-8 w-8" />
            </Stack>
            <Heading level={3} breakWords scale="base" weight="semibold">
              {title}
            </Heading>
            <Paragraph mt="1" scale="sm" tone="soft">
              {fileTypeLabel ||
                i18n._({
                  id: "J2eKUI" /* File */,
                })}
              {metadata.size != null ? (
                <>
                  {" · "}
                  {formatBytes(metadata.size)}
                </>
              ) : null}
            </Paragraph>
            <Paragraph mt="5" scale="sm" leading="6" tone="soft">
              {isMissing2 ? (
                loadStatus === "error" ? (
                  <Trans
                    id="PCZK5_" /* Unable to preview this file. Download it to open in another app. */
                  />
                ) : (
                  <Trans
                    id="9K48yf" /* A preview isn’t available for this file type. Download it to open in another app. */
                  />
                )
              ) : (
                <Trans
                  id="qbtVHf" /* This attachment is unavailable on this device. It may have been deleted or hasn’t synced y... */
                />
              )}
            </Paragraph>
            {isMissing2 ? (
              <ThemedButton
                data-element-id="attachment-viewer-fallback-download-button"
                fullWidth
                mt="5"
                theme="light-slate"
                onClick={handleGlobal}
                disabled={disabled}
              >
                {disabled ? (
                  <LoadingSpinner className="h-4 w-4" />
                ) : (
                  <DownloadIcon className="h-4 w-4" />
                )}
                <Trans id="WcWS__" /* Download file */ />
              </ThemedButton>
            ) : null}
          </Box>
        </Stack>
      )}
    </section>
  );
}
