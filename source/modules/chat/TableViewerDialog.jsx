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
let options = {
  border: "1px solid #d1d5db",
  padding: "6px 12px",
  verticalAlign: "top",
};
let options2 = {
  ...options,
  backgroundColor: "#f3f4f6",
  fontWeight: "600",
};
function helper(value) {
  let element = value.cloneNode(true);
  element.querySelectorAll("br").forEach((item) => item.replaceWith(" "));
  return element.textContent.replace(/\s+/g, " ").trim();
}
function useCopyTable() {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    if (!flag) return;
    let setTimeoutResult = setTimeout(() => setFlag(false), 2e3);
    return () => clearTimeout(setTimeoutResult);
  }, [flag]);
  return {
    copied: flag,
    copyTable: async (value) => {
      try {
        await (function (value2) {
          let element,
            direction,
            text,
            value3 =
              ((element = value2.cloneNode(true)),
              (text =
                "rtl" === (direction = getComputedStyle(value2).direction)
                  ? "right"
                  : "left"),
              element
                .querySelectorAll("[data-source-indices], [data-file-index]")
                .forEach((item) => item.remove()),
              [element, ...element.querySelectorAll("[class]")].forEach(
                (item) => item.removeAttribute("class"),
              ),
              (element.dir = direction),
              (element.style.borderCollapse = "collapse"),
              Array.from(element.rows).forEach((item) => {
                Array.from(item.cells).forEach((item2) => {
                  let matches = "TH" === item2.tagName;
                  Object.assign(item2.style, matches ? options2 : options);
                  item2.style.textAlign || (item2.style.textAlign = text);
                });
              }),
              element),
            joined = Array.from(value3.rows, (item) =>
              Array.from(item.cells, helper).join("	"),
            ).join("\n");
          return "u" < typeof ClipboardItem
            ? navigator.clipboard.writeText(joined)
            : navigator.clipboard.write([
                new ClipboardItem({
                  "text/html": new Blob([value3.outerHTML], {
                    type: "text/html",
                  }),
                  "text/plain": new Blob([joined], {
                    type: "text/plain",
                  }),
                }),
              ]);
        })(value);
        setFlag(true);
      } catch (error) {
        console.error("Failed to copy table:", error);
        toast.error(
          _({
            id: "vWznoP",
          }),
        );
      }
    },
  };
}
import { TableViewerDialogView } from "./TableViewerDialogParts/TableViewerDialogView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
let text2 =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";
let text3 = "h-3.5 w-3.5";
function TableViewerDialog({ className, children, ...rest }) {
  let { _: _ } = useLingui(),
    tableRef = React.useRef(null),
    [flag, setFlag] = React.useState(false),
    { copied, copyTable } = useCopyTable(),
    value = _(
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
      <Stack
        layout="row"
        className="h-[1.75em]"
        align="end"
        justify="end"
        pb="1"
        extraClassName="print:invisible"
      >
        <div className="pointer-events-none flex items-center gap-0.5 opacity-0 transition-opacity group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100">
          <button
            data-element-id="table-block-copy-button"
            type="button"
            onClick={() => copyTable(tableRef.current)}
            aria-label={value}
            data-tooltip-id="global"
            data-tooltip-content={value}
            className={text2}
          >
            {copied ? (
              <CheckIcon className={text3} />
            ) : (
              <OverlappingSquaresIcon className={text3} />
            )}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => setFlag(true)}
            aria-label={_({
              id: "JGwI_a",
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "JGwI_a",
            })}
            className={text2}
          >
            <ExpandDiagonalIcon className={text3} />
          </button>
        </div>
      </Stack>
      <div className="overflow-auto tm-table">
        <table
          ref={tableRef}
          className={joinClassNames(className, "mt-0")}
          {...rest}
        >
          {children}
        </table>
      </div>
      {flag ? (
        <TableViewerDialogView onClose={() => setFlag(false)}>
          {children}
        </TableViewerDialogView>
      ) : null}
    </div>
  );
}
export { useCopyTable };
export { TableViewerDialog };
