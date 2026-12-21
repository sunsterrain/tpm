import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import "react/jsx-runtime";
import { useLingui } from "@lingui/react";
import "./AttachmentAndImageViewer.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import "../icons/CloseIcon.jsx";
import { ExpandDiagonalIcon } from "../MermaidView.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
let l = {
  border: "1px solid #d1d5db",
  padding: "6px 12px",
  verticalAlign: "top",
};
let s = {
  ...l,
  backgroundColor: "#f3f4f6",
  fontWeight: "600",
};
function u(e) {
  let t = e.cloneNode(true);
  t.querySelectorAll("br").forEach((e) => e.replaceWith(" "));
  return t.textContent.replace(/\s+/g, " ").trim();
}
function useCopyTable() {
  let { _: e } = useLingui(),
    [t, r] = React.useState(false);
  React.useEffect(() => {
    if (!t) return;
    let e = setTimeout(() => r(false), 2e3);
    return () => clearTimeout(e);
  }, [t]);
  return {
    copied: t,
    copyTable: async (t) => {
      try {
        await (function (e) {
          let t,
            n,
            r,
            a =
              ((t = e.cloneNode(true)),
              (r =
                "rtl" === (n = getComputedStyle(e).direction)
                  ? "right"
                  : "left"),
              t
                .querySelectorAll("[data-source-indices], [data-file-index]")
                .forEach((e) => e.remove()),
              [t, ...t.querySelectorAll("[class]")].forEach((e) =>
                e.removeAttribute("class"),
              ),
              (t.dir = n),
              (t.style.borderCollapse = "collapse"),
              Array.from(t.rows).forEach((e) => {
                Array.from(e.cells).forEach((e) => {
                  let t = "TH" === e.tagName;
                  Object.assign(e.style, t ? s : l);
                  e.style.textAlign || (e.style.textAlign = r);
                });
              }),
              t),
            o = Array.from(a.rows, (e) => Array.from(e.cells, u).join("	")).join(
              "\n",
            );
          return "u" < typeof ClipboardItem
            ? navigator.clipboard.writeText(o)
            : navigator.clipboard.write([
                new ClipboardItem({
                  "text/html": new Blob([a.outerHTML], {
                    type: "text/html",
                  }),
                  "text/plain": new Blob([o], {
                    type: "text/plain",
                  }),
                }),
              ]);
        })(t);
        r(true);
      } catch (error) {
        console.error("Failed to copy table:", error);
        toast.error(
          e({
            id: "vWznoP",
          }),
        );
      }
    },
  };
}
import { TableViewerDialogView } from "./TableViewerDialogParts/TableViewerDialogView.jsx";
let N =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";
let E = "h-3.5 w-3.5";
function TableViewerDialog({ className, children, ...a }) {
  let { _: o } = useLingui(),
    tableRef = React.useRef(null),
    [l, s] = React.useState(false),
    { copied, copyTable } = useCopyTable(),
    S = o(
      copied
        ? {
            id: "PiH3UR",
          }
        : {
            id: "Q-T9qu",
          },
    );
  return (
    <div data-element-id="table-block-panel" className="group/table">
      <div className="flex h-[1.75em] items-end justify-end pb-1 print:invisible">
        <div className="pointer-events-none flex items-center gap-0.5 opacity-0 transition-opacity group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100">
          <button
            data-element-id="table-block-copy-button"
            type="button"
            onClick={() => copyTable(tableRef.current)}
            aria-label={S}
            data-tooltip-id="global"
            data-tooltip-content={S}
            className={N}
          >
            {copied ? (
              <CheckIcon className={E} />
            ) : (
              <OverlappingSquaresIcon className={E} />
            )}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => s(true)}
            aria-label={o({
              id: "JGwI_a",
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={o({
              id: "JGwI_a",
            })}
            className={N}
          >
            <ExpandDiagonalIcon className={E} />
          </button>
        </div>
      </div>
      <div className="overflow-auto tm-table">
        <table
          ref={tableRef}
          className={joinClassNames(className, "mt-0")}
          {...a}
        >
          {children}
        </table>
      </div>
      {l ? (
        <TableViewerDialogView onClose={() => s(false)}>
          {children}
        </TableViewerDialogView>
      ) : null}
    </div>
  );
}
export { useCopyTable };
export { TableViewerDialog };
