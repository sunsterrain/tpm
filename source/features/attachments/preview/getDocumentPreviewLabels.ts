import { i18n } from "@lingui/core";
import {
  countFormatCache,
  COUNT_VALUE_PLACEHOLDER,
  createCountTemplates,
} from "../documentPreviewHelpers.ts";

/** The texts of the document viewer in the current language, worked out once per language. */
export function getDocumentPreviewLabels() {
  const candidateLocales = [i18n.locale || "en", "en"];
  const locale = new Intl.PluralRules(candidateLocales).resolvedOptions().locale;
  const cacheKey = `${i18n.locale}:${locale}`;
  if (!countFormatCache.has(cacheKey)) {
    countFormatCache.set(cacheKey, {
      locale,
      spreadsheetTools: i18n._("Spreadsheet tools"),
      findInSheet: i18n._("Find in this sheet"),
      fullCellValue: i18n._("Full cell value"),
      cellFormula: i18n._("Cell formula"),
      expand: i18n._("Expand"),
      collapse: i18n._("Collapse"),
      gridDescription: i18n._(
        "Spreadsheet. Use arrow keys to navigate, Shift to select, and Control or Command C to copy.",
      ),
      selectAllCells: i18n._("Select all cells"),
      resizeHandle: i18n._("Drag to resize; double-click to fit contents"),
      calculating: i18n._("Calculating…"),
      countStat: i18n._("Count {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      numericCountStat: i18n._("Nums {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      sumStat: i18n._("Sum {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      averageStat: i18n._("Avg {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      minimumStat: i18n._("Min {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      maximumStat: i18n._("Max {value}", {
        value: COUNT_VALUE_PLACEHOLDER,
      }),
      outOfRange: i18n._("Out of range"),
      wrapText: i18n._("Wrap text"),
      matchPosition: i18n._("{current} of {total}", {
        current: "{current}",
        total: "{total}",
      }),
      previous: i18n._("Previous"),
      next: i18n._("Next"),
      searching: i18n._("Searching…"),
      noMatches: i18n._("No matches"),
      close: i18n._("Close"),
      copyTooManyCells: i18n._(
        "Selection is too large to copy. Select fewer than 1,000,000 cells.",
      ),
      copyTooLarge: i18n._("Selection is too large to copy. Select a smaller range."),
      copyUnavailable: i18n._("Copy unavailable. Copy a value from the full cell value field."),
      selectionCopied: i18n._("Selection copied"),
      copy: i18n._("Copy"),
      copyFailed: i18n._("Could not copy. Copy from the full cell value field."),
      copyFailedUseShortcut: i18n._(
        "Could not copy. Use Control/Command+C, or copy from the full cell value field.",
      ),
      viewOptions: i18n._("View options"),
      fitColumns: i18n._("Fit columns"),
      fitRows: i18n._("Fit rows"),
      resetSizes: i18n._("Reset sizes"),
      find: i18n._("Find"),
      worksheets: i18n._("Worksheets"),
      sheetSize: i18n._("{rows} · {columns}", {
        rows: "{rows}",
        columns: "{columns}",
      }),
      rowCount: createCountTemplates({
        locale,
        renderCount: (count: number) =>
          i18n._("{count, plural, one {# row} other {# rows}}", {
            count,
          }),
      }),
      columnCount: createCountTemplates({
        locale,
        renderCount: (count: number) =>
          i18n._("{count, plural, one {# column} other {# columns}}", {
            count,
          }),
      }),
    });
  }
  return countFormatCache.get(cacheKey);
}
