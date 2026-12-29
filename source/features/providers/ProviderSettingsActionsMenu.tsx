import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.tsx";
import { Fragment, useEffect, useState } from "react";
import { secretEditButtonClasses } from "./providerSettingsConstants.ts";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { ComponentProps } from "react";

function ProviderSettingsActionsMenuList(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      rounded="xl"
      padding="1"
      offset="1"
      layer="20"
      className="min-w-52"
      {...props}
    />
  );
}

function ProviderActionsIcon(props: ComponentProps<typeof LightningBoltIcon>) {
  return (
    <LightningBoltIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" {...props} />
  );
}

const menuItemClassName =
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-start text-base transition-colors disabled:opacity-50";

interface ProviderSettingsActionsMenuProps {
  disabled?: boolean;
  canTestConnection?: boolean;
  canClearSettings?: boolean;
  onTestConnection?: () => void;
  onClearSettings: () => void;
}

export function ProviderSettingsActionsMenu({
  disabled = false,
  canTestConnection = false,
  canClearSettings = false,
  onTestConnection,
  onClearSettings,
}: ProviderSettingsActionsMenuProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  useEffect(() => {
    if (isConfirming) {
      const timeoutID = setTimeout(() => {
        setIsConfirming(false);
      }, 3000);
      return () => clearTimeout(timeoutID);
    }
  }, [isConfirming]);
  if (!canTestConnection && !canClearSettings) return null;
  return (
    <Dropdown data-element-id="provider-settings-actions-menu" position="relative" layout="row">
      <MenuButton
        data-element-id="provider-settings-actions-menu-button"
        className={secretEditButtonClasses}
        disabled={disabled}
      >
        <ScreenReaderText>
          <Trans id="cMq8Ah" /* Open provider setting actions */ />
        </ScreenReaderText>
        <MoreVerticalIcon size="5" />
      </MenuButton>
      <ProviderSettingsActionsMenuList
        data-element-id="provider-settings-actions-menu-list"
        anchor="bottom end"
        modal={false}
      >
        {canTestConnection ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <Button
                data-element-id="provider-settings-test-connection-menu-item"
                type="button"
                disabled={disabled}
                onClick={() => {
                  onTestConnection?.();
                  setIsConfirming(false);
                  close();
                }}
                tone="strong"
                focusRow={disabled ? undefined : "glass"}
                layout="row"
                padding="cozy"
                rounded="lg"
                gap="2.5"
                fullWidth
                transition="colors"
                scale="base"
                align="start"
                fadedWhenDisabled
              >
                <ProviderActionsIcon />
                <Trans id="e2zZ3E" /* Test connection */ />
              </Button>
            )}
          </MenuItem>
        ) : null}
        {canClearSettings ? (
          <MenuItem as={Fragment}>
            {({ close }) => (
              <Button
                data-element-id="provider-settings-clear-menu-item"
                type="button"
                disabled={disabled}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (isConfirming) {
                    onClearSettings?.();
                    setIsConfirming(false);
                    close();
                    return;
                  }
                  setIsConfirming(true);
                }}
                layout="row"
                padding="cozy"
                tone="danger"
                rounded="lg"
                gap="2.5"
                fullWidth
                transition="colors"
                scale="base"
                align="start"
                fadedWhenDisabled
                focusRow={disabled ? undefined : "red-500/10 | red-500/20"}
              >
                <TrashIcon size="5" noShrink />
                {isConfirming ? (
                  <Trans id="Aqw8Kb" /* Sure? */ />
                ) : (
                  <Trans id="dKyuDO" /* Clear settings */ />
                )}
              </Button>
            )}
          </MenuItem>
        ) : null}
      </ProviderSettingsActionsMenuList>
    </Dropdown>
  );
}
