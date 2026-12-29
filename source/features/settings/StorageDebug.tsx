import { i18n } from "@lingui/core";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";

import { CompactTableHeaderCell } from "./ui/CompactTableHeaderCell.tsx";

import { describeEnvironment, measureLocalStorage } from "./storageReport.ts";
import { StorageEnvironmentRow } from "./StorageEnvironmentRow.tsx";
import { StorageReportRow } from "./StorageReportRow.tsx";

export const StorageDebug = () => {
  const [storageReport, setStorageReport] = useState<ReturnType<typeof measureLocalStorage> | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [environment, setEnvironment] = useState<Awaited<
    ReturnType<typeof describeEnvironment>
  > | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean | null>(null);
  const loadReport = useCallback(async () => {
    try {
      setIsLoading(true);
      const nextEnvironment = await describeEnvironment();
      setEnvironment(nextEnvironment);
      setStorageReport(measureLocalStorage(nextEnvironment));
    } catch (error) {
      console.error("Error analyzing storage:", error);
      setStorageReport(null);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const deleteItem = useCallback(
    async (localItem: any) => {
      if (localItem?.key) {
        try {
          setIsDeleting(true);
          localStorage.removeItem(localItem.key);
          toast.success(i18n._("Item deleted."));
          await loadReport();
        } catch (error) {
          console.error(error);
          toast.error(i18n._("Failed to delete item."));
        } finally {
          setIsDeleting(false);
        }
      }
    },
    [loadReport],
  );
  useEffect(() => {
    loadReport();
  }, [loadReport]);
  if (isLoading)
    return (
      <div className="flex items-center justify-center h-48">
        <div className="h-8 w-8 rounded-full border-blue-500 animate-spin border-b-2 dark:border-blue-400" />
      </div>
    );
  if (!storageReport)
    return (
      <div className="text-red-700 dark:text-red-400 p-2 rounded text-sm bg-red-100 dark:bg-red-900/30">
        {i18n._("Error loading localStorage data")}
      </div>
    );
  const totalSizeLabel = LocalizedFileSizeFormatter(storageReport.totalLocalBytes);
  return (
    <div className="max-w-4xl mx-auto p-2 space-y-4">
      {environment ? <StorageEnvironmentRow environment={environment} /> : null}
      <div className="rounded bg-white shadow-sm dark:bg-gray-900">
        <div className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
          <div>
            <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200">
              {i18n._("Top 15 localStorage Items")}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {i18n._("Total: {totalLocalSize}", {
                totalLocalSize: totalSizeLabel,
              })}
            </p>
          </div>
          <div className="text-gray-500 dark:text-gray-400 text-xs">
            {i18n._("{localItemCount, plural, one {# item} other {# items}}", {
              localItemCount: storageReport.localItems.length,
            })}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800">
                <CompactTableHeaderCell>#</CompactTableHeaderCell>
                <CompactTableHeaderCell>{i18n._("Key")}</CompactTableHeaderCell>
                <CompactTableHeaderCell>{i18n._("Size")}</CompactTableHeaderCell>
                <CompactTableHeaderCell>{i18n._("Actions")}</CompactTableHeaderCell>
              </tr>
            </thead>
            <tbody
              data-element-id="storage-report-item-list"
              className="divide-y divide-gray-100 dark:divide-gray-700"
            >
              {storageReport.localItems.map((localItem, index) => (
                <StorageReportRow
                  localItem={localItem}
                  position={index + 1}
                  isDeleting={isDeleting}
                  onDelete={deleteItem}
                  key={localItem.key}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
