import type { Translate } from "../../shared/types";
import type { ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { Row } from "../../shared/ui/Row.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Trans } from "@lingui/react";
import {
  ModelsDetailMultiDefaultMenu,
  ModelsDetailMultiDefaultMenuItems,
  ModelsDetailMultiDefaultToggleMenuItem,
} from "./ModelDetailsCardElements.tsx";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Fragment } from "react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

function SetDefaultButton({
  joinedToMenu,
  ...props
}: Omit<ThemedButtonProps, "joinedToMenu"> & { joinedToMenu: boolean }) {
  return (
    <ThemedButton
      theme="slate"
      size="size10"
      nowrap
      fitWidth
      className={joinedToMenu ? "!rounded-e-none !px-3" : ""}
      {...props}
    />
  );
}

interface SetDefaultModelButtonsProps {
  canSetAsDefault: boolean;
  onSetDefault: (event: MouseEvent<any>) => void;
  showAddMultipleModelsAsDefault: boolean;
  isDuplicating: boolean;
  updateModelSettingLoading: boolean;
  translate: Translate;
  multiModelsSelected: boolean;
  onToggleMultiDefault: MouseEventHandler<HTMLButtonElement>;
  isDefault: boolean;
}

export function SetDefaultModelButtons({
  canSetAsDefault,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  isDuplicating,
  updateModelSettingLoading,
  translate,
  multiModelsSelected,
  onToggleMultiDefault,
  isDefault,
}: SetDefaultModelButtonsProps) {
  return (
    <Row align="none">
      {canSetAsDefault ? (
        <SetDefaultButton
          data-element-id="models-detail-set-default-button"
          onClick={onSetDefault}
          joinedToMenu={showAddMultipleModelsAsDefault}
          disabled={isDuplicating || updateModelSettingLoading}
          {...tooltip(
            translate({
              id: "5ofznM" /* Set this as the only default model */,
            }),
          )}
        >
          <CheckIcon size="5" noShrink />
          {multiModelsSelected ? (
            <Trans id="IRsEme" /* Set as single default */ />
          ) : (
            <Trans id="PPcets" /* Set as default */ />
          )}
        </SetDefaultButton>
      ) : null}
      {canSetAsDefault && showAddMultipleModelsAsDefault ? (
        <ModelsDetailMultiDefaultMenu data-element-id="models-detail-multi-default-menu">
          <MenuButton data-element-id="models-detail-multi-default-menu-button" as={Fragment}>
            <ThemedButton
              data-element-id="models-detail-multi-default-menu-button"
              disabled={isDuplicating || updateModelSettingLoading}
              theme="slate"
              size="size10"
              px="3"
              nowrap
              fitWidth
              joined="end"
            >
              <ScreenReaderText>
                <Trans id="2Tlx3a" /* Open default model actions */ />
              </ScreenReaderText>
              <ChevronDownIcon size="5" />
            </ThemedButton>
          </MenuButton>
          <ModelsDetailMultiDefaultMenuItems
            data-element-id="models-detail-multi-default-menu-items"
            anchor="bottom end"
          >
            <MenuItem as={Fragment}>
              <ModelsDetailMultiDefaultToggleMenuItem
                data-element-id="models-detail-multi-default-toggle-menu-item"
                onClick={onToggleMultiDefault}
              >
                {isDefault ? (
                  <>
                    <MinusIcon size="4" />
                    <span>
                      <Trans id="nBSNmR" /* Remove from default multi-model */ />
                    </span>{" "}
                  </>
                ) : (
                  <>
                    <PlusIcon size="4" />
                    <span>
                      <Trans id="YWFuGJ" /* Add to default multi-model */ />
                    </span>
                  </>
                )}
              </ModelsDetailMultiDefaultToggleMenuItem>
            </MenuItem>
          </ModelsDetailMultiDefaultMenuItems>
        </ModelsDetailMultiDefaultMenu>
      ) : null}
    </Row>
  );
}
