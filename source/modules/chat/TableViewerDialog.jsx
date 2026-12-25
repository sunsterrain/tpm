import { OverlappingSquaresIcon } from "../icons/OverlappingSquaresIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { useLingui } from "@lingui/react";
import "./AttachmentAndImageViewer.jsx";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import "../icons/CloseIcon.jsx";
import { ExpandDiagonalIcon } from "../CodeBlock.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
const options = {
  border: "1px solid #d1d5db",
  padding: "6px 12px",
  verticalAlign: "top",
};
const headerCellStyle = {
  ...options,
  backgroundColor: "#f3f4f6",
  fontWeight: "600",
};
function getCellText(cellElement) {
  const element = cellElement.cloneNode(true);
  element.querySelectorAll("br").forEach((item) => item.replaceWith(" "));
  return element.textContent.replace(/\s+/g, " ").trim();
}
function useCopyTable() {
  const { _ } = useLingui();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const setTimeoutResult = setTimeout(() => setCopied(false), 2e3);
    return () => clearTimeout(setTimeoutResult);
  }, [copied]);
  return {
    copied,
    copyTable: async (tableElement) => {
      try {
        await (function (sourceTable) {
          let direction;
          const element = sourceTable.cloneNode(true);
          const text =
            (direction = getComputedStyle(sourceTable).direction) === "rtl"
              ? "right"
              : "left";
          element
            .querySelectorAll("[data-source-indices], [data-file-index]")
            .forEach((item) => item.remove());
          [element, ...element.querySelectorAll("[class]")].forEach((item) =>
            item.removeAttribute("class"),
          );
          element.dir = direction;
          element.style.borderCollapse = "collapse";
          Array.from(element.rows).forEach((row) => {
            Array.from(row.cells).forEach((cell) => {
              const matches = cell.tagName === "TH";
              Object.assign(cell.style, matches ? headerCellStyle : options);
              if (!cell.style.textAlign) {
                cell.style.textAlign = text;
              }
            });
          });
          const tableCopy = element;
          const joined = Array.from(tableCopy.rows, (item) =>
            Array.from(item.cells, getCellText).join("	"),
          ).join("\n");
          return typeof ClipboardItem === "undefined"
            ? navigator.clipboard.writeText(joined)
            : navigator.clipboard.write([
                new ClipboardItem({
                  "text/html": new Blob([tableCopy.outerHTML], {
                    type: "text/html",
                  }),
                  "text/plain": new Blob([joined], {
                    type: "text/plain",
                  }),
                }),
              ]);
        })(tableElement);
        setCopied(true);
      } catch (error) {
        console.error("Failed to copy table:", error);
        toast.error(
          _({
            id: "vWznoP" /* Failed to copy table */,
          }),
        );
      }
    },
  };
}
import { TableViewerDialogView } from "./TableViewerDialogParts/TableViewerDialogView.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
const buttonClassName =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white";
const className2 = "h-3.5 w-3.5";
function TableViewerDialog({ className, children, ...rest }) {
  const { _ } = useLingui();
  const tableRef = useRef(null);
  const [showTableViewerDialog, setShowTableViewerDialog] = useState(false);
  const { copied, copyTable } = useCopyTable();
  const copyLabel = _(
    copied
      ? {
          id: "PiH3UR" /* Copied! */,
        }
      : {
          id: "Q-T9qu" /* Copy table */,
        },
  );
  return (
    <div data-element-id="table-block-panel" className="group/table">
      <Row
        className="h-[1.75em]"
        align="end"
        justify="end"
        pb="1"
        extraClassName="print:invisible"
      >
        <Stack
          layout="row"
          align="center"
          gap="0.5"
          transition="opacity"
          clickThrough
          opacity="none"
          className="group-hover/table:pointer-events-auto group-hover/table:opacity-100 group-focus-within/table:pointer-events-auto group-focus-within/table:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
        >
          <button
            data-element-id="table-block-copy-button"
            type="button"
            onClick={() => copyTable(tableRef.current)}
            aria-label={copyLabel}
            data-tooltip-id="global"
            data-tooltip-content={copyLabel}
            className={buttonClassName}
          >
            {copied ? (
              <CheckIcon className={className2} />
            ) : (
              <OverlappingSquaresIcon className={className2} />
            )}
          </button>
          <button
            data-element-id="table-block-expand-button"
            type="button"
            onClick={() => setShowTableViewerDialog(true)}
            aria-label={_({
              id: "JGwI_a" /* Expand table */,
            })}
            aria-haspopup="dialog"
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "JGwI_a" /* Expand table */,
            })}
            className={buttonClassName}
          >
            <ExpandDiagonalIcon className={className2} />
          </button>
        </Stack>
      </Row>
      <div className="overflow-auto tm-table">
        <table
          ref={tableRef}
          className={joinClassNames(className, "mt-0")}
          {...rest}
        >
          {children}
        </table>
      </div>
      {showTableViewerDialog ? (
        <TableViewerDialogView onClose={() => setShowTableViewerDialog(false)}>
          {children}
        </TableViewerDialogView>
      ) : null}
    </div>
  );
}
export { useCopyTable };
export { TableViewerDialog };
