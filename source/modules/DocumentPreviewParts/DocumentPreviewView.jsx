import * as React from "react";
import {
  postMessageToIframe,
  VIEWER_READY_EVENT,
  VIEWER_ERROR_EVENT,
  VIEWER_LOADED_EVENT,
  toPositivePageCount,
  VIEWER_PAGE_EVENT,
  renderCountFormatCache,
  COUNT_VALUE_PLACEHOLDER,
  handleLocaleRenderCount,
} from "../DocumentPreview.jsx";
import { i18n } from "@lingui/core";
export function createDocumentPreviewView() {
  return React.forwardRef(function (
    { src, title, blob, onLoad, onPageChange, onError },
    w,
  ) {
    let iframeRef = React.useRef(null),
      [v, j] = React.useState(!1);
    React.useImperativeHandle(
      w,
      () => ({
        scrollToPage(e) {
          postMessageToIframe({
            iframe: iframeRef.current,
            message: {
              type: "tm-document-viewer-go-to-page",
              page: e,
            },
          });
        },
      }),
      [],
    );
    React.useEffect(() => {
      let e = (e) => {
        if (!iframeRef.current || e.source !== iframeRef.current.contentWindow)
          return;
        let t = (function (e) {
          switch (e?.type) {
            case VIEWER_READY_EVENT:
            case VIEWER_ERROR_EVENT:
              return {
                type: e.type,
              };
            case VIEWER_LOADED_EVENT:
              return {
                type: e.type,
                pageCount: toPositivePageCount(e.pageCount) || 0,
              };
            case VIEWER_PAGE_EVENT: {
              let t = toPositivePageCount(e.page);
              return t
                ? {
                    type: e.type,
                    page: t,
                  }
                : null;
            }
            default:
              return null;
          }
        })(e.data);
        t?.type === VIEWER_READY_EVENT
          ? j(!0)
          : t?.type === VIEWER_LOADED_EVENT
            ? onLoad(t.pageCount)
            : t?.type === VIEWER_PAGE_EVENT
              ? onPageChange(t.page)
              : t?.type === VIEWER_ERROR_EVENT && onError();
      };
      window.addEventListener("message", e);
      return () => window.removeEventListener("message", e);
    }, [onLoad, onPageChange, onError]);
    React.useEffect(() => {
      if (v) return;
      let e = setTimeout(onError, 15e3);
      return () => clearTimeout(e);
    }, [v, onError]);
    React.useEffect(() => {
      if (!v || !blob) return;
      let e = !1;
      blob.arrayBuffer().then((t) => {
        let a;
        if (!e) {
          try {
            var s;
            let e, t, r;
            e = [i18n.locale || "en", "en"];
            t = new Intl.PluralRules(e).resolvedOptions().locale;
            r = `${i18n.locale}:${t}`;
            renderCountFormatCache.has(r) ||
              renderCountFormatCache.set(r, {
                locale: (s = t),
                spreadsheetTools: i18n._({
                  id: "xwMYWT",
                }),
                findInSheet: i18n._({
                  id: "qX5q3z",
                }),
                fullCellValue: i18n._({
                  id: "lvR7lB",
                }),
                cellFormula: i18n._({
                  id: "EUynFA",
                }),
                expand: i18n._({
                  id: "1A3EXy",
                }),
                collapse: i18n._({
                  id: "H86f9p",
                }),
                gridDescription: i18n._({
                  id: "7yGU4b",
                }),
                selectAllCells: i18n._({
                  id: "hNjsIA",
                }),
                resizeHandle: i18n._({
                  id: "sFUfu4",
                }),
                calculating: i18n._({
                  id: "uXYtBt",
                }),
                countStat: i18n._({
                  id: "5hmqB9",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                numericCountStat: i18n._({
                  id: "J5mmsU",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                sumStat: i18n._({
                  id: "PolCZb",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                averageStat: i18n._({
                  id: "2SApZs",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                minimumStat: i18n._({
                  id: "lllhSi",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                maximumStat: i18n._({
                  id: "yMMrDS",
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                outOfRange: i18n._({
                  id: "i3Z-_Z",
                }),
                wrapText: i18n._({
                  id: "ABs-Wx",
                }),
                matchPosition: i18n._({
                  id: "BEuwx9",
                  values: {
                    current: "{current}",
                    total: "{total}",
                  },
                }),
                previous: i18n._({
                  id: "DHhJ7s",
                }),
                next: i18n._({
                  id: "hXzOVo",
                }),
                searching: i18n._({
                  id: "SBTElJ",
                }),
                noMatches: i18n._({
                  id: "4TVVsS",
                }),
                close: i18n._({
                  id: "yz7wBu",
                }),
                copyTooManyCells: i18n._({
                  id: "9EZR5m",
                }),
                copyTooLarge: i18n._({
                  id: "WXTrYm",
                }),
                copyUnavailable: i18n._({
                  id: "CZgtoJ",
                }),
                selectionCopied: i18n._({
                  id: "VDCm0b",
                }),
                copy: i18n._({
                  id: "he3ygx",
                }),
                copyFailed: i18n._({
                  id: "EHtlEQ",
                }),
                copyFailedUseShortcut: i18n._({
                  id: "5KcMVi",
                }),
                viewOptions: i18n._({
                  id: "J2n2Ss",
                }),
                fitColumns: i18n._({
                  id: "2u1hAR",
                }),
                fitRows: i18n._({
                  id: "gwJHOu",
                }),
                resetSizes: i18n._({
                  id: "Lhf-QA",
                }),
                find: i18n._({
                  id: "KujtjC",
                }),
                worksheets: i18n._({
                  id: "r57Bdo",
                }),
                sheetSize: i18n._({
                  id: "EgG7qi",
                  values: {
                    rows: "{rows}",
                    columns: "{columns}",
                  },
                }),
                rowCount: handleLocaleRenderCount({
                  locale: s,
                  renderCount: (e) =>
                    i18n._({
                      id: "dxKZ7P",
                      values: {
                        count: e,
                      },
                    }),
                }),
                columnCount: handleLocaleRenderCount({
                  locale: s,
                  renderCount: (e) =>
                    i18n._({
                      id: "OODJK9",
                      values: {
                        count: e,
                      },
                    }),
                }),
              });
            a = renderCountFormatCache.get(r);
          } catch (error) {
            console.error(error);
            onError();
            return;
          }
          postMessageToIframe({
            iframe: iframeRef.current,
            message: {
              type: "tm-document-viewer-file",
              data: t,
              labels: a,
              theme: document.documentElement.classList.contains("dark")
                ? "dark"
                : "light",
            },
            transfer: [t],
          });
        }
      }, onError);
      return () => {
        e = !0;
      };
    }, [v, blob, onError]);
    return (
      <iframe
        ref={iframeRef}
        title={title}
        sandbox="allow-scripts"
        src={src}
        className="min-h-0 w-full flex-1 border-0"
      />
    );
  });
}
