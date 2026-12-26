import { Row } from "../../shared/ui/Row.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { ModelsListBulkDeleteMenuItem } from "./ModelListElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";

export function ModelBulkActions({
  selectedModelCount,
  listedModels,
  setSelectedModelIDs,
  isDeleting,
  isConfirmingDelete,
  handleDeleteModels,
  setIsConfirmingDelete,
  setIsSelectingMultiple,
}) {
  return (
    <Row justify="end" gap="2">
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
      <Dropdown
        data-element-id="models-list-bulk-action-menu"
        grow="fillMinZero"
        position="relative"
        fullWidth
        key="bulk-action-menu"
      >
        <BulkActionsTrigger
          data-element-id="models-list-bulk-action-menu-button"
          disabled={!selectedModelCount || isDeleting}
        >
          <InlineRow gap="2" px="2" minZero>
            <Text truncate>
              <Trans id="knMzjB" /* Bulk action */ />
            </Text>
            <SelectionCountBadge noShrink>
              <span>{selectedModelCount}</span>
            </SelectionCountBadge>
          </InlineRow>
          <Text padding="0.5">
            <ChevronDownIcon className="w-5 h-5" />
          </Text>
        </BulkActionsTrigger>
        <ScrollingMenuPanel data-element-id="models-list-bulk-action-menu-items" gap="2">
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
                className={joinClassNames(
                  "hover:bg-red-600 active:bg-red-600/25",
                  focus ? "bg-red-600 text-white" : "text-red-500",
                  isConfirmingDelete && "!bg-red-500 text-white",
                )}
                disabled={isDeleting}
              >
                <span className="ps-0.5">
                  <TrashIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>
                  {isConfirmingDelete ? (
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  ) : (
                    <Trans id="cnGeoo" /* Delete */ />
                  )}
                </span>
              </ModelsListBulkDeleteMenuItem>
            )}
          </MenuItem>
        </ScrollingMenuPanel>
      </Dropdown>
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
    </Row>
  );
}
