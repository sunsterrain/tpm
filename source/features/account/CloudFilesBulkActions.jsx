import { tooltip } from "../../shared/ui/tooltip.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrailingMutedText } from "./ui/TrailingMutedText.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { CloudFilesBulkActionsMenu } from "./CloudFilesToolbarElements.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { DangerMenuItem } from "./ui/DangerMenuItem.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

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
}) {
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
            <ChevronDownIcon className="w-4 h-4" />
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
                <TrashIcon className="w-4 h-4" />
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
