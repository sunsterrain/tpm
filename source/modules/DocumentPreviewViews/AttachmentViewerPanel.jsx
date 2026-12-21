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
export function renderAttachmentViewerPanel({
  el,
  ea,
  et,
  es,
  Q,
  er,
  ee,
  V,
  W,
  _ViewxRef,
  eu,
  I,
  G,
  Y,
  href,
  en,
  ev,
  q,
  onClose,
  B,
  loading,
  ed,
  c,
  ei,
  H,
  $,
  ew,
  eh,
  blob,
  ex,
  eb,
  eg,
  ef,
  BlobNameView,
  eo,
  h,
  DocumentPreviewView,
  ep,
  X,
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
      <div className="flex shrink-0 items-center gap-1 border-b border-slate-200 dark:border-slate-700 px-3 py-1 pt-safe-offset-1">
        <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
          <h2 className="min-w-0 truncate text-sm font-semibold" title={el}>
            {el}
          </h2>
          <p className="max-w-[45%] shrink-0 truncate text-xs leading-5 text-slate-500 dark:text-slate-400">
            {ea ||
              (et
                ? i18n._({
                    id: "hG89Ed",
                  })
                : i18n._({
                    id: "J2eKUI",
                  }))}
            {null != es.size ? (
              <ReactJsxRuntime.Fragment>
                {" · "}
                {formatBytes(es.size)}
              </ReactJsxRuntime.Fragment>
            ) : null}
            {Q && er ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                <Trans
                  id="NsP772"
                  values={{
                    totalPages: er,
                  }}
                />
              </ReactJsxRuntime.Fragment>
            ) : null}
            {ee && V ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                <Trans
                  id="o5Fxma"
                  values={{
                    pageCount: V,
                  }}
                />
              </ReactJsxRuntime.Fragment>
            ) : null}
            {et && es.width && es.height ? (
              <ReactJsxRuntime.Fragment>
                {" "}
                {"· "}
                {es.width}
                {" × "}
                {es.height}
              </ReactJsxRuntime.Fragment>
            ) : null}
          </p>
        </div>
        {V ? (
          <div
            role="group"
            aria-label={
              ee
                ? i18n._({
                    id: "h_BvdS",
                  })
                : i18n._({
                    id: "UqpbFs",
                  })
            }
            className="flex shrink-0 items-center text-sm"
          >
            <button
              data-element-id="attachment-viewer-previous-page-button"
              type="button"
              aria-label={
                ee
                  ? i18n._({
                      id: "Bi9a68",
                    })
                  : i18n._({
                      id: "aHKcKc",
                    })
              }
              disabled={1 === W}
              onClick={() => _ViewxRef.current?.scrollToPage(W - 1)}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
                "w-8 disabled:opacity-30",
              )}
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <span
              aria-live="polite"
              aria-label={
                ee
                  ? i18n._({
                      id: "SDtLi0",
                      values: {
                        pageNumber: W,
                        pageCount: V,
                      },
                    })
                  : i18n._({
                      id: "h8AO0f",
                      values: {
                        pageNumber: W,
                        pageCount: V,
                      },
                    })
              }
              className="whitespace-nowrap tabular-nums px-1"
            >
              {W}
              {" / "}
              {V}
            </span>
            <button
              data-element-id="attachment-viewer-next-page-button"
              type="button"
              aria-label={
                ee
                  ? i18n._({
                      id: "78JEJ2",
                    })
                  : i18n._({
                      id: "_dqduX",
                    })
              }
              disabled={W === V}
              onClick={() => _ViewxRef.current?.scrollToPage(W + 1)}
              className={joinClassNames(
                BUTTON_BASE_CLASS,
                TAB_BUTTON_HOVER_CLASS,
                "w-8 disabled:opacity-30",
              )}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        ) : null}
        {eu && "error" !== I ? (
          <button
            data-element-id="attachment-viewer-source-toggle-button"
            type="button"
            onClick={() => G((e) => !e)}
            aria-pressed={Y}
            aria-label={
              Y
                ? i18n._({
                    id: "fsyAH8",
                  })
                : i18n._({
                    id: "Y6SK9K",
                  })
            }
            data-tooltip-id="global"
            data-tooltip-content={
              Y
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
            {Y ? (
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
        {en ? (
          <button
            data-element-id="attachment-viewer-download-button"
            type="button"
            onClick={ev}
            disabled={q}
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
            {q ? (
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
      </div>
      {B ? (
        <div
          role="alert"
          className="px-4 py-3 text-sm text-red-600 dark:text-red-400"
        >
          <Trans id="08z0rD" />
        </div>
      ) : null}
      {loading ? (
        <div
          role="status"
          className="flex min-h-0 flex-1 items-center justify-center gap-2 bg-slate-100 text-sm dark:bg-zinc-800"
        >
          <LoadingSpinner />
          <Trans id="nSgEqx" />
        </div>
      ) : en && "error" !== I && (et || ed ? c : ei) ? (
        et ? (
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-zinc-800">
            <img
              src={c}
              alt={es.alt || el}
              onError={() => H(true)}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </div>
        ) : ed ? (
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-zinc-800">
            {$ === FILE_FORMAT.AUDIO ? (
              <audio
                data-element-id="attachment-viewer-audio"
                controls={true}
                src={c}
                onError={ew}
                className="w-full max-w-md"
              />
            ) : (
              <video
                data-element-id="attachment-viewer-video"
                controls={true}
                playsInline={true}
                src={c}
                onError={ew}
                className="max-h-full max-w-full rounded-lg bg-black"
              />
            )}
          </div>
        ) : (
          <div className="relative flex min-h-0 flex-1 flex-col bg-slate-100 dark:bg-zinc-800">
            {eh && blob ? (
              <BlobIsMarkdownView
                blob={blob}
                isMarkdown={ex}
                language={eb}
                onLoad={eg}
                onError={ew}
                key={eb || (ex ? "markdown" : "text")}
              />
            ) : null}
            {ef && blob ? (
              <BlobNameView blob={blob} name={el} onLoad={eg} />
            ) : null}
            {eo && h ? (
              <DocumentPreviewView
                ref={_ViewxRef}
                src={h}
                title={i18n._({
                  id: "KmmyNb",
                  values: {
                    name: el,
                  },
                })}
                blob={blob}
                onLoad={ep}
                onPageChange={X}
                onError={ew}
                key={h}
              />
            ) : null}
            {"loading" === I ? (
              <div
                role="status"
                className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-100 text-sm dark:bg-zinc-800"
              >
                <LoadingSpinner />
                <Trans id="nSgEqx" />
              </div>
            ) : null}
          </div>
        )
      ) : (
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto bg-slate-50 p-6 dark:bg-white/[0.02]">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-zinc-900">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400">
              <AttachmentTypeIcon attachment={attachment} className="h-8 w-8" />
            </div>
            <h3 className="break-words text-base font-semibold">{el}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {ea ||
                i18n._({
                  id: "J2eKUI",
                })}
              {null != es.size ? (
                <ReactJsxRuntime.Fragment>
                  {" · "}
                  {formatBytes(es.size)}
                </ReactJsxRuntime.Fragment>
              ) : null}
            </p>
            <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {en ? (
                "error" === I ? (
                  <Trans id="PCZK5_" />
                ) : (
                  <Trans id="9K48yf" />
                )
              ) : (
                <Trans id="qbtVHf" />
              )}
            </p>
            {en ? (
              <ThemedButton
                data-element-id="attachment-viewer-fallback-download-button"
                className="mt-5 w-full"
                theme="light-slate"
                onClick={ev}
                disabled={q}
              >
                {q ? (
                  <LoadingSpinner className="h-4 w-4" />
                ) : (
                  <DownloadIcon className="h-4 w-4" />
                )}
                <Trans id="WcWS__" />
              </ThemedButton>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
