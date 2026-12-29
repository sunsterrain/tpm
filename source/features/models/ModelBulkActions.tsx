import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { Model } from "../../shared/types";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.tsx";

import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.tsx";
import { Menu, MenuItem } from "@headlessui/react";

import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

interface ModelBulkActionsProps {
  selectedModelCount: number;
  listedModels: Model[];
  setSelectedModelIDs: Dispatch<SetStateAction<Set<string>>>;
  isDeleting: boolean;
  isConfirmingDelete: boolean;
  handleDeleteModels: () => void;
  setIsConfirmingDelete: Dispatch<SetStateAction<boolean>>;
  setIsSelectingMultiple: Dispatch<SetStateAction<boolean>>;
}

export function ModelBulkActions({
  selectedModelCount,
  listedModels,
  setSelectedModelIDs,
  isDeleting,
  isConfirmingDelete,
  handleDeleteModels,
  setIsConfirmingDelete,
  setIsSelectingMultiple,
}: ModelBulkActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <LabeledCheckbox
        data-element-id="models-list-select-all-checkbox"
        checked={selectedModelCount === listedModels.length}
        onChange={(event) => {
          if (event.target.checked) {
            setSelectedModelIDs(new Set(listedModels.map((item) => item.id)));
          } else {
            setSelectedModelIDs(new Set());
          }
        }}
        disabled={isDeleting}
      />
      <Menu
        as="div"
        data-element-id="models-list-bulk-action-menu"
        className="min-w-0 grow relative w-full"
        key="bulk-action-menu"
      >
        <BulkActionsTrigger
          data-element-id="models-list-bulk-action-menu-button"
          disabled={!selectedModelCount || isDeleting}
        >
          <span className="flex items-center gap-2 px-2 min-w-0">
            <span className="truncate">
              <Trans id="Bulk action" />
            </span>
            <SelectionCountBadge className="shrink-0">
              <span>{selectedModelCount}</span>
            </SelectionCountBadge>
          </span>
          <span className="p-0.5">
            <ChevronDownIcon className="w-5 h-5" />
          </span>
        </BulkActionsTrigger>
        <ScrollingMenuPanel data-element-id="models-list-bulk-action-menu-items" className="gap-2">
          <MenuItem>
            {({ focus }) => (
              <ModelsListBulkDeleteMenuItem
                data-element-id="models-list-bulk-delete-menu-item"
                onClickCapture={(event) => {
                  if (isConfirmingDelete) handleDeleteModels();
                  else {
                    event.stopPropagation();
                    setIsConfirmingDelete(true);
                  }
                }}
                focus={focus}
                isConfirmingDelete={isConfirmingDelete}
                disabled={isDeleting}
              >
                <span className="ps-0.5">
                  <TrashIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{isConfirmingDelete ? <Trans id="Sure?" /> : <Trans id="Delete" />}</span>
              </ModelsListBulkDeleteMenuItem>
            )}
          </MenuItem>
        </ScrollingMenuPanel>
      </Menu>
      <SidebarThemedIconButton
        data-element-id="models-list-bulk-action-close-button"
        onClick={() => {
          setIsSelectingMultiple(false);
          setSelectedModelIDs(new Set());
        }}
        icon={CloseIcon}
        followSidebarTheme={false}
        disabled={isDeleting}
      />
    </div>
  );
}

type ModelsListBulkDeleteMenuItemProps = Omit<
  ComponentProps<typeof IconButton>,
  "focus" | "isConfirmingDelete"
> & {
  focus: boolean;
  isConfirmingDelete: boolean;
};

function ModelsListBulkDeleteMenuItem({
  focus,
  isConfirmingDelete,
  ...props
}: ModelsListBulkDeleteMenuItemProps) {
  return (
    <IconButton
      className={joinClassNames(
        "rounded-lg flex items-center gap-2 transition-colors text-red-600 disabled:opacity-50 hover:bg-red-600 active:bg-red-600/25",
        focus ? "bg-red-600 text-white" : "text-red-500",
        isConfirmingDelete && "!bg-red-500 text-white",
      )}
      {...props}
    />
  );
}
