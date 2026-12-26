import { tooltip } from "../../shared/ui/tooltip.js";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { Trans } from "@lingui/react";
import {
  ModelsDetailMultiDefaultMenu,
  ModelsDetailMultiDefaultMenuItems,
  ModelsDetailMultiDefaultToggleMenuItem,
} from "./ModelDetailsCardElements.jsx";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Fragment } from "react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";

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
}) {
  return (
    <Row align="none">
      {canSetAsDefault ? (
        <ThemedButton
          data-element-id="models-detail-set-default-button"
          onClick={onSetDefault}
          theme="slate"
          size="size10"
          nowrap
          fitWidth
          className={showAddMultipleModelsAsDefault ? "!rounded-e-none !px-3" : ""}
          disabled={isDuplicating || updateModelSettingLoading}
          {...tooltip(
            translate({
              id: "5ofznM" /* Set this as the only default model */,
            }),
          )}
        >
          <CheckIcon className="w-5 h-5 shrink-0" />
          {multiModelsSelected ? (
            <Trans id="IRsEme" /* Set as single default */ />
          ) : (
            <Trans id="PPcets" /* Set as default */ />
          )}
        </ThemedButton>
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
              <ChevronDownIcon className="w-5 h-5" />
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
                    <MinusIcon className="w-4 h-4" />
                    <span>
                      <Trans id="nBSNmR" /* Remove from default multi-model */ />
                    </span>{" "}
                  </>
                ) : (
                  <>
                    <PlusIcon className="w-4 h-4" />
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
