import { ThemedButton } from "../ui/ThemedButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { DownloadIcon } from "../icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ArrowUpRightIcon } from "../icons/ArrowUpRightIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { BlobIsMarkdownView } from "../DocumentPreviewParts/BlobIsMarkdownView.jsx";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { formatBytes, joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import {
  BUTTON_BASE_CLASS,
  TAB_BUTTON_HOVER_CLASS,
} from "../ui/TabButtonStyles.jsx";
import { FILE_FORMAT } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentTypeIcon } from "../attachments/AttachmentTypeIcon.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function AttachmentViewerPanel({
  el,
  ea: ea2,
  et: et2,
  es: es2,
  Q: Q10,
  er: er2,
  ee: ee2,
  V: V10,
  W: W10,
  _ViewxRef,
  eu: eu2,
  I: I10,
  G: G10,
  Y: Y10,
  href,
  en: en2,
  ev: ev2,
  q: value,
  onClose,
  B: B10,
  loading,
  ed: ed2,
  c: value2,
  ei: ei2,
  H: H10,
  $: $10,
  ew: ew2,
  eh: eh2,
  blob,
  ex: ex2,
  eb: eb2,
  eg: eg2,
  ef: ef2,
  BlobNameView,
  eo: eo2,
  h: value3,
  DocumentPreviewView,
  ep: ep2,
  X: X10,
  attachment,
}) {
  return (
    <section
      data-element-id="attachment-viewer-panel"
      aria-label={i18n._({
        id: "di2vMr",
      })}
      className="flex h-full min-h-0 flex-col border-s border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
    >
      <Stack
        layout="row"
        noShrink
        align="center"
        gap="1"
        borderBottom
        className="border-slate-200 dark:border-slate-700"
        px="3"
        py="1"
        extraClassName="pt-safe-offset-1"
      >
        <Stack layout="row" minZero grow className="items-baseline" gap="2.5">
          <Text
            as="h2"
            minZero
            truncate
            scale="sm"
            weight="semibold"
            title={el}
          >
            {el}
          </Text>
          <Text
            as="p"
            className="max-w-[45%]"
            noShrink
            truncate
            scale="xs"
            extraClassName="leading-5"
            tone="soft"
          >
            {ea2 ||
              (et2
                ? i18n._({
                    id: "hG89Ed",
                  })
                : i18n._({
                    id: "J2eKUI",
                  }))}
            {es2.size != null ? (
              <ReactJsxRuntime.Fragment>
                {" · "}
                {formatBytes(es2.size)}
              </ReactJsxRuntime.Fragment>
            ) : null}
            {Q10 && er2 ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                <Trans
                  id="NsP772"
                  values={{
                    totalPages: er2,
                  }}
                />
              </ReactJsxRuntime.Fragment>
            ) : null}
            {ee2 && V10 ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                <Trans
                  id="o5Fxma"
                  values={{
                    pageCount: V10,
                  }}
                />
              </ReactJsxRuntime.Fragment>
            ) : null}
            {et2 && es2.width && es2.height ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                {es2.width}
                {" × "}
                {es2.height}
              </ReactJsxRuntime.Fragment>
            ) : null}
          </Text>
        </Stack>
        {V10 ? (
          <Stack
            role="group"
            aria-label={
              ee2
                ? i18n._({
                    id: "h_BvdS",
                  })
                : i18n._({
                    id: "UqpbFs",
                  })
            }
            layout="row"
            noShrink
            align="center"
            textSize="sm"
          >
            <button
              data-element-id="attachment-viewer-previous-page-button"
              type="button"
              aria-label={
                ee2
                  ? i18n._({
                      id: "Bi9a68",
                    })
                  : i18n._({
                      id: "aHKcKc",
                    })
              }
              disabled={W10 === 1}
              onClick={() => _ViewxRef.current?.scrollToPage(W10 - 1)}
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
                ee2
                  ? i18n._({
                      id: "SDtLi0",
                      values: {
                        pageNumber: W10,
                        pageCount: V10,
                      },
                    })
                  : i18n._({
                      id: "h8AO0f",
                      values: {
                        pageNumber: W10,
                        pageCount: V10,
                      },
                    })
              }
              nowrap
              className="tabular-nums"
              px="1"
            >
              {W10}
              {" / "}
              {V10}
            </Text>
            <button
              data-element-id="attachment-viewer-next-page-button"
              type="button"
              aria-label={
                ee2
                  ? i18n._({
                      id: "78JEJ2",
                    })
                  : i18n._({
                      id: "_dqduX",
                    })
              }
              disabled={W10 === V10}
              onClick={() => _ViewxRef.current?.scrollToPage(W10 + 1)}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
                "w-8 disabled:opacity-30",
              )}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </Stack>
        ) : null}
        {eu2 && I10 !== "error" ? (
          <button
            data-element-id="attachment-viewer-source-toggle-button"
            type="button"
            onClick={() => G10((value4) => !value4)}
            aria-pressed={Y10}
            aria-label={
              Y10
                ? i18n._({
                    id: "fsyAH8",
                  })
                : i18n._({
                    id: "Y6SK9K",
                  })
            }
            data-tooltip-id="global"
            data-tooltip-content={
              Y10
                ? i18n._({
                    id: "fsyAH8",
                  })
                : i18n._({
                    id: "Y6SK9K",
                  })
            }
            className={joinClassNames(
              BUTTON_BASE_CLASS,
              TAB_BUTTON_HOVER_CLASS,
              "w-9 shrink-0",
            )}
          >
            {Y10 ? (
              <EyeIcon className="h-4 w-4" />
            ) : (
              <CodeFileIcon className="h-4 w-4" />
            )}
          </button>
        ) : null}
        {href ? (
          <ReactJsxRuntime.Fragment>
            <a
              data-element-id="attachment-viewer-open-new-tab-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={i18n._({
                id: "Alx2_L",
              })}
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "Alx2_L",
              })}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
                "w-9 shrink-0",
              )}
            >
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </ReactJsxRuntime.Fragment>
        ) : null}
        {en2 ? (
          <button
            data-element-id="attachment-viewer-download-button"
            type="button"
            onClick={ev2}
            disabled={value}
            aria-label={i18n._({
              id: "ueLv9s",
            })}
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "mzI_c-",
            })}
            className={joinClassNames(
              BUTTON_BASE_CLASS,
              TAB_BUTTON_HOVER_CLASS,
              "w-9 shrink-0 disabled:opacity-50",
            )}
          >
            {value ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <DownloadIcon className="h-4 w-4" />
            )}
          </button>
        ) : null}
        <button
          data-element-id="attachment-viewer-close-button"
          type="button"
          onClick={onClose}
          aria-label={i18n._({
            id: "UHaz0_",
          })}
          className={joinClassNames(
            BUTTON_BASE_CLASS,
            TAB_BUTTON_HOVER_CLASS,
            "w-9 shrink-0",
          )}
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </Stack>
      {B10 ? (
        <Stack
          role="alert"
          px="4"
          py="3"
          textSize="sm"
          className="text-red-600 dark:text-red-400"
        >
          <Trans id="08z0rD" />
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
          className="bg-slate-100"
          textSize="sm"
          extraClassName="dark:bg-zinc-800"
        >
          <LoadingSpinner />
          <Trans id="nSgEqx" />
        </Stack>
      ) : en2 && I10 !== "error" && (et2 || ed2 ? value2 : ei2) ? (
        et2 ? (
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            className="bg-slate-100"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            <img
              src={value2}
              alt={es2.alt || el}
              onError={() => H10(true)}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </Stack>
        ) : ed2 ? (
          <Stack
            layout="row"
            minHeightZero
            grow
            align="center"
            justify="center"
            overflow="auto"
            className="bg-slate-100"
            padding="4"
            extraClassName="dark:bg-zinc-800"
          >
            {$10 === FILE_FORMAT.AUDIO ? (
              <audio
                data-element-id="attachment-viewer-audio"
                controls={true}
                src={value2}
                onError={ew2}
                className="w-full max-w-md"
              />
            ) : (
              <video
                data-element-id="attachment-viewer-video"
                controls={true}
                playsInline={true}
                src={value2}
                onError={ew2}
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
            className="bg-slate-100 dark:bg-zinc-800"
          >
            {eh2 && blob ? (
              <BlobIsMarkdownView
                blob={blob}
                isMarkdown={ex2}
                language={eb2}
                onLoad={eg2}
                onError={ew2}
                key={eb2 || (ex2 ? "markdown" : "text")}
              />
            ) : null}
            {ef2 && blob ? (
              <BlobNameView blob={blob} name={el} onLoad={eg2} />
            ) : null}
            {eo2 && value3 ? (
              <DocumentPreviewView
                ref={_ViewxRef}
                src={value3}
                title={i18n._({
                  id: "KmmyNb",
                  values: {
                    name: el,
                  },
                })}
                blob={blob}
                onLoad={ep2}
                onPageChange={X10}
                onError={ew2}
                key={value3}
              />
            ) : null}
            {I10 === "loading" ? (
              <Stack
                role="status"
                layout="row"
                align="center"
                justify="center"
                gap="2"
                position="absolute"
                textSize="sm"
                className="inset-0 bg-slate-100 dark:bg-zinc-800"
              >
                <LoadingSpinner />
                <Trans id="nSgEqx" />
              </Stack>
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
          className="bg-slate-50"
          padding="6"
          extraClassName="dark:bg-white/[0.02]"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-zinc-900">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
              <AttachmentTypeIcon attachment={attachment} className="h-8 w-8" />
            </div>
            <Text
              as="h3"
              className="break-words"
              scale="base"
              weight="semibold"
            >
              {el}
            </Text>
            <Text as="p" mt="1" scale="sm" tone="soft">
              {ea2 ||
                i18n._({
                  id: "J2eKUI",
                })}
              {es2.size != null ? (
                <ReactJsxRuntime.Fragment>
                  {" · "}
                  {formatBytes(es2.size)}
                </ReactJsxRuntime.Fragment>
              ) : null}
            </Text>
            <Text as="p" mt="5" scale="sm" className="leading-6" tone="soft">
              {en2 ? (
                I10 === "error" ? (
                  <Trans id="PCZK5_" />
                ) : (
                  <Trans id="9K48yf" />
                )
              ) : (
                <Trans id="qbtVHf" />
              )}
            </Text>
            {en2 ? (
              <ThemedButton
                data-element-id="attachment-viewer-fallback-download-button"
                className="mt-5 w-full"
                theme="light-slate"
                onClick={ev2}
                disabled={value}
              >
                {value ? (
                  <LoadingSpinner className="h-4 w-4" />
                ) : (
                  <DownloadIcon className="h-4 w-4" />
                )}
                <Trans id="WcWS__" />
              </ThemedButton>
            ) : null}
          </div>
        </Stack>
      )}
    </section>
  );
}
