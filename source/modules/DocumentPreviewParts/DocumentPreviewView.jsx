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
    value,
  ) {
    let iframeRef = React.useRef(null),
      [state, setState] = React.useState(!1);
    React.useImperativeHandle(
      value,
      () => ({
        scrollToPage(value2) {
          postMessageToIframe({
            iframe: iframeRef.current,
            message: {
              type: "tm-document-viewer-go-to-page",
              page: value2,
            },
          });
        },
      }),
      [],
    );
    React.useEffect(() => {
      let handleMessage = (value2) => {
        if (
          !iframeRef.current ||
          value2.source !== iframeRef.current.contentWindow
        )
          return;
        let value3 = (function (value4) {
          switch (value4?.type) {
            case VIEWER_READY_EVENT:
            case VIEWER_ERROR_EVENT:
              return {
                type: value4.type,
              };
            case VIEWER_LOADED_EVENT:
              return {
                type: value4.type,
                pageCount: toPositivePageCount(value4.pageCount) || 0,
              };
            case VIEWER_PAGE_EVENT: {
              let positivePageCount = toPositivePageCount(value4.page);
              return positivePageCount
                ? {
                    type: value4.type,
                    page: positivePageCount,
                  }
                : null;
            }
            default:
              return null;
          }
        })(value2.data);
        value3?.type === VIEWER_READY_EVENT
          ? setState(!0)
          : value3?.type === VIEWER_LOADED_EVENT
            ? onLoad(value3.pageCount)
            : value3?.type === VIEWER_PAGE_EVENT
              ? onPageChange(value3.page)
              : value3?.type === VIEWER_ERROR_EVENT && onError();
      };
      window.addEventListener("message", handleMessage);
      return () => window.removeEventListener("message", handleMessage);
    }, [onLoad, onPageChange, onError]);
    React.useEffect(() => {
      if (state) return;
      let setTimeoutResult = setTimeout(onError, 15e3);
      return () => clearTimeout(setTimeoutResult);
    }, [state, onError]);
    React.useEffect(() => {
      if (!state || !blob) return;
      let isMissing = !1;
      blob.arrayBuffer().then((result) => {
        let value2;
        if (!isMissing) {
          try {
            var value3;
            let items, locale, text;
            items = [i18n.locale || "en", "en"];
            locale = new Intl.PluralRules(items).resolvedOptions().locale;
            text = `${i18n.locale}:${locale}`;
            renderCountFormatCache.has(text) ||
              renderCountFormatCache.set(text, {
                locale: (value3 = locale),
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
                  locale: value3,
                  renderCount: (value4) =>
                    i18n._({
                      id: "dxKZ7P",
                      values: {
                        count: value4,
                      },
                    }),
                }),
                columnCount: handleLocaleRenderCount({
                  locale: value3,
                  renderCount: (value4) =>
                    i18n._({
                      id: "OODJK9",
                      values: {
                        count: value4,
                      },
                    }),
                }),
              });
            value2 = renderCountFormatCache.get(text);
          } catch (error) {
            console.error(error);
            onError();
            return;
          }
          postMessageToIframe({
            iframe: iframeRef.current,
            message: {
              type: "tm-document-viewer-file",
              data: result,
              labels: value2,
              theme: document.documentElement.classList.contains("dark")
                ? "dark"
                : "light",
            },
            transfer: [result],
          });
        }
      }, onError);
      return () => {
        isMissing = !0;
      };
    }, [state, blob, onError]);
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
