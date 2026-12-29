import type { Model } from "../../shared/types";
import { Row } from "../../shared/ui/Row.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.tsx";
import { MenuItem } from "@headlessui/react";
import { ModelsListBulkDeleteMenuItem } from "./ModelListElements.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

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
            <ChevronDownIcon size="5" />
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
                focus={focus}
                isConfirmingDelete={isConfirmingDelete}
                disabled={isDeleting}
              >
                <Text ps="0.5">
                  <TrashIcon size="4" aria-hidden="true" />
                </Text>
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
