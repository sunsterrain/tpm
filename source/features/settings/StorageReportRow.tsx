import { Text } from "../../shared/ui/Text.tsx";
import { exportStoredChat } from "./storageReport.ts";
import { i18n } from "@lingui/core";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { PaddedCellCompact } from "./ui/PaddedCellCompact.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { StorageKeyLabel, StorageKeyText } from "./StorageDebugElements.tsx";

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
      <TableCell tone="grayMuted" px="3" py="2">
        {position}
      </TableCell>
      <PaddedCellCompact>
        <StorageKeyText title={localItem.key}>{localItem.key}</StorageKeyText>
        <StorageKeyLabel>{localItem.label}</StorageKeyLabel>
      </PaddedCellCompact>
      <TableCell tone="grayLight" px="3" py="2">
        {LocalizedFileSizeFormatter(localItem.sizeInBytes)}
      </TableCell>
      <PaddedCellCompact>
        {localItem.isChatKey || localItem.isBlobKey ? (
          <WrappingRow gap="2">
            {localItem.isChatKey ? (
              <Button
                data-element-id="storage-report-export-chat-button"
                type="button"
                scale="xs"
                tone="accent"
                underlineOnHover
                onClick={() => exportStoredChat(localItem.data)}
              >
                {i18n._({
                  id: "GS-Mus" /* Export */,
                })}
              </Button>
            ) : null}
            <Button
              data-element-id="storage-report-delete-item-button"
              type="button"
              scale="xs"
              tone="red"
              underlineOnHover
              disabled={isDeleting!}
              onClick={() => onDelete(localItem)}
            >
              {i18n._({
                id: "cnGeoo" /* Delete */,
              })}
            </Button>
          </WrappingRow>
        ) : (
          <Text tone="grayFaint">—</Text>
        )}
      </PaddedCellCompact>
    </tr>
  );
}
