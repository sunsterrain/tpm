import { tooltip } from "../../shared/ui/tooltip.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrailingMutedText } from "./ui/TrailingMutedText.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { CloudFilesBulkActionsMenu } from "./CloudFilesToolbarElements.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { MenuItem } from "@headlessui/react";
import { DangerMenuItem } from "./ui/DangerMenuItem.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface CloudFilesBulkActionsProps {
  deleteFiles: (files: File[]) => void;
  files: any[];
  selectedFiles: Record<string, any>;
  selectedFileCount: number;
  isBusy: boolean;
  deletingFileID: string | null;
  isDeletingEveryFile: boolean;
  isDeleting: boolean;
  setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
  totalCount: number;
}

export function CloudFilesBulkActions({
  deleteFiles,
  files,
  selectedFiles,
  selectedFileCount,
  isBusy,
  deletingFileID,
  isDeletingEveryFile,
  isDeleting,
  setIsDeleteDialogOpen,
  totalCount,
}: CloudFilesBulkActionsProps) {
  return (
    <Stack layout="inline" rounded="md" align="stretch">
      <ConfirmationButton
        icon={
          isBusy && !deletingFileID && selectedFileCount > 0 ? (
            <TrailingMutedText>
              <LoadingSpinner />
            </TrailingMutedText>
          ) : (
            <SmallTrashIcon />
          )
        }
        data-element-id="cloud-files-bulk-delete-button"
        onConfirmed={() => {
          deleteFiles(files.filter((item) => selectedFiles[item.id]));
        }}
        disabled={selectedFileCount === 0 || isBusy || deletingFileID}
        variant="red"
        greyWhenDisabled="light"
        layout="inlineCenter"
        padding="cozy"
        rounded="lg"
        weight="medium"
        gap="1.5"
        transition="colors"
        scale="sm"
        align="center"
        wrap="nowrap"
        position="relative"
        overflowHidden
        outlineOffset
        joined={isDeletingEveryFile ? "start" : undefined}
        confirmText={() => (
          <Text
            {...tooltip(
              i18n._({
                id: "GdhD7H" /* Click again to confirm */,
              }),
            )}
            tone="white"
            weight="medium"
            px="2.5"
          >
            <Trans id="Aqw8Kb" /* Sure? */ />
          </Text>
        )}
      >
        <Trans id="cnGeoo" /* Delete */ />
      </ConfirmationButton>
      {isDeletingEveryFile ? (
        <Dropdown position="relative">
          <CloudFilesBulkActionsMenu
            data-element-id="cloud-files-bulk-actions-menu-button"
            disabled={isBusy || isDeleting || deletingFileID}
          >
            <ChevronDownIcon size="4" />
          </CloudFilesBulkActionsMenu>
          <AnchoredMenuPanel
            data-element-id="cloud-files-bulk-actions-menu"
            anchor="bottom end"
            width="200"
          >
            <MenuItem>
              <DangerMenuItem
                data-element-id="cloud-files-delete-all-menu-item"
                onClick={() => setIsDeleteDialogOpen(true)}
              >
                <TrashIcon size="4" />
                <Trans
                  id="YfacLa"
                  /* Delete all ({totalResult}) */ values={{
                    totalResult: totalCount,
                  }}
                />
              </DangerMenuItem>
            </MenuItem>
          </AnchoredMenuPanel>
        </Dropdown>
      ) : null}
    </Stack>
  );
}
