import * as React from "react";
import { h, n, d, i, c, o, m, u, handleLocaleRenderCount } from "../DocumentPreview.jsx";
import { i18n } from "@lingui/core";
export function createDocumentPreviewView() {
  return React.forwardRef(function ({
    src,
    title,
    blob,
    onLoad,
    onPageChange,
    onError
  }, w) {
    let iframeRef = React.useRef(null),
      [v, j] = React.useState(!1);
    return React.useImperativeHandle(w, () => ({
      scrollToPage(e) {
        h({
          iframe: iframeRef.current,
          message: {
            type: "tm-document-viewer-go-to-page",
            page: e
          }
        });
      }
    }), []), React.useEffect(() => {
      let e = e => {
        if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) return;
        let t = function (e) {
          switch (e?.type) {
            case n:
            case d:
              return {
                type: e.type
              };
            case i:
              return {
                type: e.type,
                pageCount: c(e.pageCount) || 0
              };
            case o:
              {
                let t = c(e.page);
                return t ? {
                  type: e.type,
                  page: t
                } : null;
              }
            default:
              return null;
          }
        }(e.data);
        t?.type === n ? j(!0) : t?.type === i ? onLoad(t.pageCount) : t?.type === o ? onPageChange(t.page) : t?.type === d && onError();
      };
      return window.addEventListener("message", e), () => window.removeEventListener("message", e);
    }, [onLoad, onPageChange, onError]), React.useEffect(() => {
      if (v) return;
      let e = setTimeout(onError, 15e3);
      return () => clearTimeout(e);
    }, [v, onError]), React.useEffect(() => {
      if (!v || !blob) return;
      let e = !1;
      return blob.arrayBuffer().then(t => {
        let a;
        if (!e) {
          try {
            var s;
            let e, t, r;
            e = [i18n.locale || "en", "en"], t = new Intl.PluralRules(e).resolvedOptions().locale, r = `${i18n.locale}:${t}`, m.has(r) || m.set(r, {
              locale: s = t,
              spreadsheetTools: i18n._({
                id: "xwMYWT"
              }),
              findInSheet: i18n._({
                id: "qX5q3z"
              }),
              fullCellValue: i18n._({
                id: "lvR7lB"
              }),
              cellFormula: i18n._({
                id: "EUynFA"
              }),
              expand: i18n._({
                id: "1A3EXy"
              }),
              collapse: i18n._({
                id: "H86f9p"
              }),
              gridDescription: i18n._({
                id: "7yGU4b"
              }),
              selectAllCells: i18n._({
                id: "hNjsIA"
              }),
              resizeHandle: i18n._({
                id: "sFUfu4"
              }),
              calculating: i18n._({
                id: "uXYtBt"
              }),
              countStat: i18n._({
                id: "5hmqB9",
                values: {
                  value: u
                }
              }),
              numericCountStat: i18n._({
                id: "J5mmsU",
                values: {
                  value: u
                }
              }),
              sumStat: i18n._({
                id: "PolCZb",
                values: {
                  value: u
                }
              }),
              averageStat: i18n._({
                id: "2SApZs",
                values: {
                  value: u
                }
              }),
              minimumStat: i18n._({
                id: "lllhSi",
                values: {
                  value: u
                }
              }),
              maximumStat: i18n._({
                id: "yMMrDS",
                values: {
                  value: u
                }
              }),
              outOfRange: i18n._({
                id: "i3Z-_Z"
              }),
              wrapText: i18n._({
                id: "ABs-Wx"
              }),
              matchPosition: i18n._({
                id: "BEuwx9",
                values: {
                  current: "{current}",
                  total: "{total}"
                }
              }),
              previous: i18n._({
                id: "DHhJ7s"
              }),
              next: i18n._({
                id: "hXzOVo"
              }),
              searching: i18n._({
                id: "SBTElJ"
              }),
              noMatches: i18n._({
                id: "4TVVsS"
              }),
              close: i18n._({
                id: "yz7wBu"
              }),
              copyTooManyCells: i18n._({
                id: "9EZR5m"
              }),
              copyTooLarge: i18n._({
                id: "WXTrYm"
              }),
              copyUnavailable: i18n._({
                id: "CZgtoJ"
              }),
              selectionCopied: i18n._({
                id: "VDCm0b"
              }),
              copy: i18n._({
                id: "he3ygx"
              }),
              copyFailed: i18n._({
                id: "EHtlEQ"
              }),
              copyFailedUseShortcut: i18n._({
                id: "5KcMVi"
              }),
              viewOptions: i18n._({
                id: "J2n2Ss"
              }),
              fitColumns: i18n._({
                id: "2u1hAR"
              }),
              fitRows: i18n._({
                id: "gwJHOu"
              }),
              resetSizes: i18n._({
                id: "Lhf-QA"
              }),
              find: i18n._({
                id: "KujtjC"
              }),
              worksheets: i18n._({
                id: "r57Bdo"
              }),
              sheetSize: i18n._({
                id: "EgG7qi",
                values: {
                  rows: "{rows}",
                  columns: "{columns}"
                }
              }),
              rowCount: handleLocaleRenderCount({
                locale: s,
                renderCount: e => i18n._({
                  id: "dxKZ7P",
                  values: {
                    count: e
                  }
                })
              }),
              columnCount: handleLocaleRenderCount({
                locale: s,
                renderCount: e => i18n._({
                  id: "OODJK9",
                  values: {
                    count: e
                  }
                })
              })
            }), a = m.get(r);
          } catch (error) {
            console.error(error), onError();
            return;
          }
          h({
            iframe: iframeRef.current,
            message: {
              type: "tm-document-viewer-file",
              data: t,
              labels: a,
              theme: document.documentElement.classList.contains("dark") ? "dark" : "light"
            },
            transfer: [t]
          });
        }
      }, onError), () => {
        e = !0;
      };
    }, [v, blob, onError]), <iframe ref={iframeRef} title={title} sandbox={"allow-scripts"} src={src} className={"min-h-0 w-full flex-1 border-0"} />;
  });
}
