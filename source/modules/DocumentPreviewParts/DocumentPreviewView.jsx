import * as React from "react";
import { h, n, d, i, c, o, LinguiCore, m, u, handleLocaleRenderCount } from "../DocumentPreview.jsx";
export function createDocumentPreviewView() {
  return (0, React.forwardRef)(function ({
    src,
    title,
    blob,
    onLoad,
    onPageChange,
    onError
  }, w) {
    let iframeRef = (0, React.useRef)(null),
      [v, j] = (0, React.useState)(!1);
    return (0, React.useImperativeHandle)(w, () => ({
      scrollToPage(e) {
        h({
          iframe: iframeRef.current,
          message: {
            type: "tm-document-viewer-go-to-page",
            page: e
          }
        });
      }
    }), []), (0, React.useEffect)(() => {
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
    }, [onLoad, onPageChange, onError]), (0, React.useEffect)(() => {
      if (v) return;
      let e = setTimeout(onError, 15e3);
      return () => clearTimeout(e);
    }, [v, onError]), (0, React.useEffect)(() => {
      if (!v || !blob) return;
      let e = !1;
      return blob.arrayBuffer().then(t => {
        let a;
        if (!e) {
          try {
            var s;
            let e, t, r;
            e = [LinguiCore.f.locale || "en", "en"], t = new Intl.PluralRules(e).resolvedOptions().locale, r = `${LinguiCore.f.locale}:${t}`, m.has(r) || m.set(r, {
              locale: s = t,
              spreadsheetTools: LinguiCore.f._({
                id: "xwMYWT"
              }),
              findInSheet: LinguiCore.f._({
                id: "qX5q3z"
              }),
              fullCellValue: LinguiCore.f._({
                id: "lvR7lB"
              }),
              cellFormula: LinguiCore.f._({
                id: "EUynFA"
              }),
              expand: LinguiCore.f._({
                id: "1A3EXy"
              }),
              collapse: LinguiCore.f._({
                id: "H86f9p"
              }),
              gridDescription: LinguiCore.f._({
                id: "7yGU4b"
              }),
              selectAllCells: LinguiCore.f._({
                id: "hNjsIA"
              }),
              resizeHandle: LinguiCore.f._({
                id: "sFUfu4"
              }),
              calculating: LinguiCore.f._({
                id: "uXYtBt"
              }),
              countStat: LinguiCore.f._({
                id: "5hmqB9",
                values: {
                  value: u
                }
              }),
              numericCountStat: LinguiCore.f._({
                id: "J5mmsU",
                values: {
                  value: u
                }
              }),
              sumStat: LinguiCore.f._({
                id: "PolCZb",
                values: {
                  value: u
                }
              }),
              averageStat: LinguiCore.f._({
                id: "2SApZs",
                values: {
                  value: u
                }
              }),
              minimumStat: LinguiCore.f._({
                id: "lllhSi",
                values: {
                  value: u
                }
              }),
              maximumStat: LinguiCore.f._({
                id: "yMMrDS",
                values: {
                  value: u
                }
              }),
              outOfRange: LinguiCore.f._({
                id: "i3Z-_Z"
              }),
              wrapText: LinguiCore.f._({
                id: "ABs-Wx"
              }),
              matchPosition: LinguiCore.f._({
                id: "BEuwx9",
                values: {
                  current: "{current}",
                  total: "{total}"
                }
              }),
              previous: LinguiCore.f._({
                id: "DHhJ7s"
              }),
              next: LinguiCore.f._({
                id: "hXzOVo"
              }),
              searching: LinguiCore.f._({
                id: "SBTElJ"
              }),
              noMatches: LinguiCore.f._({
                id: "4TVVsS"
              }),
              close: LinguiCore.f._({
                id: "yz7wBu"
              }),
              copyTooManyCells: LinguiCore.f._({
                id: "9EZR5m"
              }),
              copyTooLarge: LinguiCore.f._({
                id: "WXTrYm"
              }),
              copyUnavailable: LinguiCore.f._({
                id: "CZgtoJ"
              }),
              selectionCopied: LinguiCore.f._({
                id: "VDCm0b"
              }),
              copy: LinguiCore.f._({
                id: "he3ygx"
              }),
              copyFailed: LinguiCore.f._({
                id: "EHtlEQ"
              }),
              copyFailedUseShortcut: LinguiCore.f._({
                id: "5KcMVi"
              }),
              viewOptions: LinguiCore.f._({
                id: "J2n2Ss"
              }),
              fitColumns: LinguiCore.f._({
                id: "2u1hAR"
              }),
              fitRows: LinguiCore.f._({
                id: "gwJHOu"
              }),
              resetSizes: LinguiCore.f._({
                id: "Lhf-QA"
              }),
              find: LinguiCore.f._({
                id: "KujtjC"
              }),
              worksheets: LinguiCore.f._({
                id: "r57Bdo"
              }),
              sheetSize: LinguiCore.f._({
                id: "EgG7qi",
                values: {
                  rows: "{rows}",
                  columns: "{columns}"
                }
              }),
              rowCount: handleLocaleRenderCount({
                locale: s,
                renderCount: e => LinguiCore.f._({
                  id: "dxKZ7P",
                  values: {
                    count: e
                  }
                })
              }),
              columnCount: handleLocaleRenderCount({
                locale: s,
                renderCount: e => LinguiCore.f._({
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
