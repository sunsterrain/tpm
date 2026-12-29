import { exportStoredChat } from "./storageReport.ts";
import { i18n } from "@lingui/core";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";

import { PaddedCellCompact } from "./ui/PaddedCellCompact.tsx";
import { Button } from "../../shared/ui/Button.tsx";

interface StorageReportRowProps {
  localItem: any;
  position: number;
  isDeleting: boolean | null;
  onDelete: (localItem: any) => Promise<void>;
}

/** One stored item: its name, size and, for chats and files, what can be done with it. */
export function StorageReportRow({
  localItem,
  position,
  isDeleting,
  onDelete,
}: StorageReportRowProps) {
  return (
    <tr
      data-element-id="storage-report-item"
      data-element-key={localItem.key}
      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
    >
      <td className="text-gray-500 dark:text-gray-400 px-3 py-2">{position}</td>
      <PaddedCellCompact>
        <div
          className="text-gray-700 dark:text-gray-200 font-medium truncate max-w-[220px]"
          title={localItem.key}
        >
          {localItem.key}
        </div>
        <div className="text-[11px] truncate text-gray-400 max-w-[220px]">{localItem.label}</div>
      </PaddedCellCompact>
      <td className="text-gray-600 dark:text-gray-300 px-3 py-2">
        {LocalizedFileSizeFormatter(localItem.sizeInBytes)}
      </td>
      <PaddedCellCompact>
        {localItem.isChatKey || localItem.isBlobKey ? (
          <div className="flex flex-wrap gap-2">
            {localItem.isChatKey ? (
              <Button
                data-element-id="storage-report-export-chat-button"
                type="button"
                className="text-xs text-blue-600 hover:underline"
                onClick={() => exportStoredChat(localItem.data)}
              >
                {i18n._("Export")}
              </Button>
            ) : null}
            <Button
              data-element-id="storage-report-delete-item-button"
              type="button"
              className="text-xs text-red-600 hover:underline"
              disabled={isDeleting!}
              onClick={() => onDelete(localItem)}
            >
              {i18n._("Delete")}
            </Button>
          </div>
        ) : (
          <span className="text-gray-400">—</span>
        )}
      </PaddedCellCompact>
    </tr>
  );
}
