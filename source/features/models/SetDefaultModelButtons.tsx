import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import type { Translate } from "../../shared/types";
import { type ThemedButtonProps, ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Trans } from "@lingui/react";

import { Menu, MenuButton, MenuItem } from "@headlessui/react";
import { Fragment, type MouseEvent, type MouseEventHandler } from "react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";

function SetDefaultButton({
  joinedToMenu,
  ...props
}: Omit<ThemedButtonProps, "joinedToMenu"> & { joinedToMenu: boolean }) {
  return (
    <ThemedButton
      theme="slate"
      size="size10"
      className={`whitespace-nowrap w-fit ${joinedToMenu ? "!rounded-e-none !px-3" : ""}`}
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
    <div className="flex">
      {canSetAsDefault ? (
        <SetDefaultButton
          data-element-id="models-detail-set-default-button"
          onClick={onSetDefault}
          joinedToMenu={showAddMultipleModelsAsDefault}
          disabled={isDuplicating || updateModelSettingLoading}
          {...tooltip(translate("Set this as the only default model"))}
        >
          <CheckIcon className="w-5 h-5 shrink-0" />
          {multiModelsSelected ? (
            <Trans id="Set as single default" />
          ) : (
            <Trans id="Set as default" />
          )}
        </SetDefaultButton>
      ) : null}
      {canSetAsDefault && showAddMultipleModelsAsDefault ? (
        <Menu
          as="div"
          className="relative flex border-s border-gray-200"
          data-element-id="models-detail-multi-default-menu"
        >
          <MenuButton data-element-id="models-detail-multi-default-menu-button" as={Fragment}>
            <ThemedButton
              data-element-id="models-detail-multi-default-menu-button"
              disabled={isDuplicating || updateModelSettingLoading}
              theme="slate"
              size="size10"
              className="!px-3 whitespace-nowrap w-fit rounded-s-none"
            >
              <ScreenReaderText>
                <Trans id="Open default model actions" />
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
                      <Trans id="Remove from default multi-model" />
                    </span>{" "}
                  </>
                ) : (
                  <>
                    <PlusIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Add to default multi-model" />
                    </span>
                  </>
                )}
              </ModelsDetailMultiDefaultToggleMenuItem>
            </MenuItem>
          </ModelsDetailMultiDefaultMenuItems>
        </Menu>
      ) : null}
    </div>
  );
}

function ModelsDetailMultiDefaultMenuItems(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      className="flex flex-col rounded-xl p-1 mt-1 z-50 gap-1"
      {...props}
    />
  );
}

function ModelsDetailMultiDefaultToggleMenuItem(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg flex items-center gap-2 transition-colors text-sm px-3 py-2 text-start antialiased text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20"
      {...props}
    />
  );
}
