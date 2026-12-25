import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { AttachmentRemoveButton } from "../../components/Attachments/AttachmentRemoveButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Field } from "../../components/ui/Field.jsx";
export function AttachmentItem({
  attachmentFile,
  metadata: $10,
  fullWidth,
  isMissing,
  loading,
  hasProgress,
  ProgressNameView,
  uploadProgress,
  name,
  _,
  onViewAttachment,
  error,
  isMissing2,
  isImageAttachmentResult,
  isRenaming,
  inputRef,
  metadataName,
  setText,
  handleBlur,
  handleKeyDown,
  onRename,
  handleGlobal,
  showDownload,
  handleAppendChild,
  blobURL,
  showPasteAsText,
  onPasteAsText,
  value2: errorContent,
  fileTypeLabel,
  showEstimatedCost,
  Y10: estimatedCost,
  showError,
  onRemove,
}) {
  return (
    <Stack
      data-element-id="attachment-item"
      data-element-key={attachmentFile.id || $10.localBlobID}
      tone="strong"
      fill="glass"
      layout="row"
      align="center"
      gap="3"
      position="relative"
      padding="2"
      rounded="xl"
      bordered
      line="slateLight"
      transition="colors"
      maxWidth="full"
      isolate
      className={joinClassNames(
        "group/attachment dark:border-white/15",
        fullWidth ? "w-full" : "w-72",
        isMissing &&
          "hover:border-slate-300 hover:bg-slate-50 dark:hover:border-white/25 dark:hover:bg-white/10",
      )}
    >
      {loading && hasProgress ? (
        <ProgressNameView
          progress={uploadProgress}
          name={name}
          borderRadius={12}
        />
      ) : null}
      {isMissing ? (
        <Button
          data-element-id="attachment-view-button"
          type="button"
          aria-label={_({
            id: "9_euHO" /* View {name} */,
            values: {
              name,
            },
          })}
          onClick={() =>
            onViewAttachment({
              attachment: attachmentFile,
            })
          }
          rounded="xl"
          position="absolute"
          outlineOffset
          ring
          layer="10"
          edges="all"
          outlineColor="blueBright"
          outlineWidth="2"
        />
      ) : null}
      <Stack
        tone="soft"
        fill="slate"
        layout="row"
        align="center"
        justify="center"
        noShrink
        rounded="lg"
        overflow="hidden"
        h="11"
        w="11"
      >
        {loading ? (
          <LoadingSpinner className="h-5 w-5" />
        ) : error ? (
          <WarningTriangleIcon className="h-5 w-5 text-amber-500" />
        ) : isMissing2 ? (
          <img
            src={isMissing2}
            alt={""}
            className={joinClassNames(
              "h-full w-full",
              isImageAttachmentResult ? "object-cover" : "object-contain p-1",
            )}
          />
        ) : (
          <AttachmentTypeIcon attachment={attachmentFile} className="h-6 w-6" />
        )}
      </Stack>
      <Stack minZero grow>
        <Row minZero gap="1">
          {isRenaming ? (
            <Field
              data-element-id="attachment-name-input"
              ref={inputRef}
              value={metadataName}
              type="text"
              aria-label={_({
                id: "wjocwa" /* Attachment name */,
              })}
              onChange={(event) => setText(event.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              rounded="sm"
              fullWidth
              text="sm"
              fill="clear"
              minZero
              lineColor="slate"
              bordered
              className="px-1 py-0.5 outline-none focus:border-blue-500 dark:border-slate-600"
            />
          ) : (
            <Text truncate scale="sm" weight="medium" leading="5" title={name}>
              {name}
            </Text>
          )}
          {$10.source === "clipboard" && onRename && !isRenaming ? (
            <Button
              data-element-id="attachment-rename-button"
              type="button"
              onClick={handleGlobal}
              aria-label={_({
                id: "GHIVqM" /* Rename attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "2wxgft" /* Rename */,
              })}
              hoverFill="glassSoft"
              rounded="sm"
              padding="icon"
              noShrink
              position="relative"
              layer="20"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <EditPencilIcon className="h-3.5 w-3.5" />
            </Button>
          ) : null}
          {showDownload ? (
            <Button
              data-element-id="attachment-download-button"
              type="button"
              onClick={() =>
                handleAppendChild({
                  blobURL,
                })
              }
              aria-label={_({
                id: "ueLv9s" /* Download attachment */,
              })}
              data-tooltip-id="global"
              data-tooltip-content={_({
                id: "mzI_c-" /* Download */,
              })}
              tone="soft"
              hoverTone="body"
              transition="colors"
              noShrink
              ms="1"
            >
              <DownloadIcon className="h-4 w-4" />
            </Button>
          ) : null}
          {showPasteAsText &&
          onPasteAsText &&
          $10.source === "clipboard" &&
          !isRenaming ? (
            <LinkButton
              data-element-id="attachment-paste-as-text-button"
              type="button"
              onClick={onPasteAsText}
              variant="linkSoft"
              weight="medium"
              scale="xs"
              wrap="nowrap"
              noShrink
              position="relative"
              className="z-20"
            >
              <Trans id="U42vrt" /* Paste as text */ />
            </LinkButton>
          ) : null}
        </Row>
        <Box tone="soft" textSize="xs" mt="0.5" truncate leading="5">
          {error ? (
            errorContent
          ) : (
            <>
              <span>
                {fileTypeLabel ||
                  (isImageAttachmentResult
                    ? _({
                        id: "hG89Ed" /* Image */,
                      })
                    : _({
                        id: "J2eKUI" /* File */,
                      }))}
              </span>
              {$10.size != null ? (
                <>
                  {" · "}
                  {formatBytes($10.size)}
                </>
              ) : $10.characters != null ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="IPXOXm"
                    /* {0} characters */ values={{
                      0: $10.characters,
                    }}
                  />
                </>
              ) : null}
              {$10.numPages ? (
                <>
                  {" "}
                  {"·"}{" "}
                  <Trans
                    id="_9PDMB"
                    /* {0} pages */ values={{
                      0: $10.numPages,
                    }}
                  />
                </>
              ) : null}
            </>
          )}
          {showEstimatedCost && $10.estimatedTokens ? (
            <>
              {" "}
              {"·"}{" "}
              <Trans
                id="G1lxoh"
                /* ~{0} tokens */ values={{
                  0: $10.estimatedTokens,
                }}
              />
              {estimatedCost ? (
                <span>
                  {" ($"}
                  {estimatedCost})
                </span>
              ) : null}
            </>
          ) : null}
        </Box>
      </Stack>
      {showError ? (
        <Text
          position="relative"
          layer="20"
          noShrink
          extraClassName="text-amber-500"
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "YAbrGo" /* This attachment is not synced to the cloud */,
          })}
        >
          <WarningTriangleIcon className="h-4 w-4" />
        </Text>
      ) : isMissing ? (
        <ChevronRightIcon className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
      ) : null}
      {onRemove ? (
        <AttachmentRemoveButton
          type="button"
          onClick={onRemove}
          aria-label={_({
            id: "HLazKQ" /* Remove {name} */,
            values: {
              name,
            },
          })}
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </AttachmentRemoveButton>
      ) : null}
    </Stack>
  );
}
