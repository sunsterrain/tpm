import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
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
  return forwardRef(function (
    { src, title, blob, onLoad, onPageChange, onError },
    value,
  ) {
    const iframeRef = useRef(null);
    const [flag, setFlag] = useState(false);
    useImperativeHandle(
      value,
      () => ({
        scrollToPage(page) {
          postMessageToIframe({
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
      const handleMessage = (value2) => {
        if (
          !iframeRef.current ||
          value2.source !== iframeRef.current.contentWindow
        )
          return;
        const value3 = (function (value4) {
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
              const positivePageCount = toPositivePageCount(value4.page);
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
        if (value3?.type === VIEWER_READY_EVENT) {
          setFlag(true);
        } else if (value3?.type === VIEWER_LOADED_EVENT) {
          onLoad(value3.pageCount);
        } else if (value3?.type === VIEWER_PAGE_EVENT) {
          onPageChange(value3.page);
        } else if (value3?.type === VIEWER_ERROR_EVENT) {
          onError();
        }
      };
      window.addEventListener("message", handleMessage);
      return () => window.removeEventListener("message", handleMessage);
    }, [onLoad, onPageChange, onError]);
    useEffect(() => {
      if (flag) return;
      const setTimeoutResult = setTimeout(onError, 15e3);
      return () => clearTimeout(setTimeoutResult);
    }, [flag, onError]);
    useEffect(() => {
      if (!flag || !blob) return;
      let flag2 = false;
      blob.arrayBuffer().then((result) => {
        let labels;
        if (!flag2) {
          try {
            var locale2;
            let locale;
            const items = [i18n.locale || "en", "en"];
            locale = new Intl.PluralRules(items).resolvedOptions().locale;
            const text = `${i18n.locale}:${locale}`;
            if (!renderCountFormatCache.has(text)) {
              renderCountFormatCache.set(text, {
                locale: (locale2 = locale),
                spreadsheetTools: i18n._({
                  id: "xwMYWT" /* Spreadsheet tools */,
                }),
                findInSheet: i18n._({
                  id: "qX5q3z" /* Find in this sheet */,
                }),
                fullCellValue: i18n._({
                  id: "lvR7lB" /* Full cell value */,
                }),
                cellFormula: i18n._({
                  id: "EUynFA" /* Cell formula */,
                }),
                expand: i18n._({
                  id: "1A3EXy" /* Expand */,
                }),
                collapse: i18n._({
                  id: "H86f9p" /* Collapse */,
                }),
                gridDescription: i18n._({
                  id: "7yGU4b" /* Spreadsheet. Use arrow keys to navigate, Shift to select, and Control or Command C to copy... */,
                }),
                selectAllCells: i18n._({
                  id: "hNjsIA" /* Select all cells */,
                }),
                resizeHandle: i18n._({
                  id: "sFUfu4" /* Drag to resize; double-click to fit contents */,
                }),
                calculating: i18n._({
                  id: "uXYtBt" /* Calculating… */,
                }),
                countStat: i18n._({
                  id: "5hmqB9" /* Count {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                numericCountStat: i18n._({
                  id: "J5mmsU" /* Nums {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                sumStat: i18n._({
                  id: "PolCZb" /* Sum {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                averageStat: i18n._({
                  id: "2SApZs" /* Avg {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                minimumStat: i18n._({
                  id: "lllhSi" /* Min {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                maximumStat: i18n._({
                  id: "yMMrDS" /* Max {value} */,
                  values: {
                    value: COUNT_VALUE_PLACEHOLDER,
                  },
                }),
                outOfRange: i18n._({
                  id: "i3Z-_Z" /* Out of range */,
                }),
                wrapText: i18n._({
                  id: "ABs-Wx" /* Wrap text */,
                }),
                matchPosition: i18n._({
                  id: "BEuwx9" /* {current} of {total} */,
                  values: {
                    current: "{current}",
                    total: "{total}",
                  },
                }),
                previous: i18n._({
                  id: "DHhJ7s" /* Previous */,
                }),
                next: i18n._({
                  id: "hXzOVo" /* Next */,
                }),
                searching: i18n._({
                  id: "SBTElJ" /* Searching… */,
                }),
                noMatches: i18n._({
                  id: "4TVVsS" /* No matches */,
                }),
                close: i18n._({
                  id: "yz7wBu" /* Close */,
                }),
                copyTooManyCells: i18n._({
                  id: "9EZR5m" /* Selection is too large to copy. Select fewer than 1,000,000 cells. */,
                }),
                copyTooLarge: i18n._({
                  id: "WXTrYm" /* Selection is too large to copy. Select a smaller range. */,
                }),
                copyUnavailable: i18n._({
                  id: "CZgtoJ" /* Copy unavailable. Copy a value from the full cell value field. */,
                }),
                selectionCopied: i18n._({
                  id: "VDCm0b" /* Selection copied */,
                }),
                copy: i18n._({
                  id: "he3ygx" /* Copy */,
                }),
                copyFailed: i18n._({
                  id: "EHtlEQ" /* Could not copy. Copy from the full cell value field. */,
                }),
                copyFailedUseShortcut: i18n._({
                  id: "5KcMVi" /* Could not copy. Use Control/Command+C, or copy from the full cell value field. */,
                }),
                viewOptions: i18n._({
                  id: "J2n2Ss" /* View options */,
                }),
                fitColumns: i18n._({
                  id: "2u1hAR" /* Fit columns */,
                }),
                fitRows: i18n._({
                  id: "gwJHOu" /* Fit rows */,
                }),
                resetSizes: i18n._({
                  id: "Lhf-QA" /* Reset sizes */,
                }),
                find: i18n._({
                  id: "KujtjC" /* Find */,
                }),
                worksheets: i18n._({
                  id: "r57Bdo" /* Worksheets */,
                }),
                sheetSize: i18n._({
                  id: "EgG7qi" /* {rows} · {columns} */,
                  values: {
                    rows: "{rows}",
                    columns: "{columns}",
                  },
                }),
                rowCount: handleLocaleRenderCount({
                  locale: locale2,
                  renderCount: (count) =>
                    i18n._({
                      id: "dxKZ7P" /* {count} rows */,
                      values: {
                        count,
                      },
                    }),
                }),
                columnCount: handleLocaleRenderCount({
                  locale: locale2,
                  renderCount: (count) =>
                    i18n._({
                      id: "OODJK9" /* {count} columns */,
                      values: {
                        count,
                      },
                    }),
                }),
              });
            }
            labels = renderCountFormatCache.get(text);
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
              labels,
              theme: document.documentElement.classList.contains("dark")
                ? "dark"
                : "light",
            },
            transfer: [result],
          });
        }
      }, onError);
      return () => {
        flag2 = true;
      };
    }, [flag, blob, onError]);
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
