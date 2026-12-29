import { useLingui } from "@lingui/react";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

const CELL_STYLES = {
  border: "1px solid #d1d5db",
  padding: "6px 12px",
  verticalAlign: "top",
};

const headerCellStyle = {
  ...CELL_STYLES,
  backgroundColor: "#f3f4f6",
  fontWeight: "600",
};

function getCellText(cellElement: any) {
  const clonedCell = cellElement.cloneNode(true);
  clonedCell.querySelectorAll("br").forEach((item: any) => item.replaceWith(" "));
  return clonedCell.textContent.replace(/\s+/g, " ").trim();
}

function copyTableToClipboard(sourceTable: any) {
  const clonedTable = sourceTable.cloneNode(true);
  const direction = getComputedStyle(sourceTable).direction;
  const textAlign = direction === "rtl" ? "right" : "left";
  clonedTable
    .querySelectorAll("[data-source-indices], [data-file-index]")
    .forEach((item: any) => item.remove());
  [clonedTable, ...clonedTable.querySelectorAll("[class]")].forEach((item) =>
    item.removeAttribute("class"),
  );
  clonedTable.dir = direction;
  clonedTable.style.borderCollapse = "collapse";
  Array.from(clonedTable.rows).forEach((row: any) => {
    Array.from(row.cells).forEach((cell: any) => {
      const isHeaderCell = cell.tagName === "TH";
      Object.assign(cell.style, isHeaderCell ? headerCellStyle : CELL_STYLES);
      if (!cell.style.textAlign) {
        cell.style.textAlign = textAlign;
      }
    });
  });
  const tableCopy = clonedTable;
  const rowText = Array.from(tableCopy.rows, (item: any) =>
    Array.from(item.cells, getCellText).join("	"),
  ).join("\n");
  return typeof ClipboardItem === "undefined"
    ? navigator.clipboard.writeText(rowText)
    : navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([tableCopy.outerHTML], {
            type: "text/html",
          }),
          "text/plain": new Blob([rowText], {
            type: "text/plain",
          }),
        }),
      ]);
}

export function useCopyTable() {
  const { _ } = useLingui();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timeoutID = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeoutID);
  }, [copied]);
  return {
    copied,
    copyTable: async (tableElement: Element) => {
      try {
        await copyTableToClipboard(tableElement);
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
