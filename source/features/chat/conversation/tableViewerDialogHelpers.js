import { useLingui } from "@lingui/react";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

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

function copyTableToClipboard(sourceTable) {
  const element = sourceTable.cloneNode(true);
  const direction = getComputedStyle(sourceTable).direction;
  const text = direction === "rtl" ? "right" : "left";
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
}

export function useCopyTable() {
  const { _ } = useLingui();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timeoutID = setTimeout(() => setCopied(false), 2e3);
    return () => clearTimeout(timeoutID);
  }, [copied]);
  return {
    copied,
    copyTable: async (tableElement) => {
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
