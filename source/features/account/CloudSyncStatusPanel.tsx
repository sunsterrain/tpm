import type { ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";

import { Trans, useLingui } from "@lingui/react";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";

import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { SyncMenuButton } from "./ui/SyncMenuButton.tsx";
import { ShuffleIcon } from "../../shared/icons/ShuffleIcon.tsx";
import { DangerMenuItem } from "./ui/DangerMenuItem.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { SyncStats } from "../../shared/types";

interface CloudSyncStatusPanelProps {
  syncStats: SyncStats | null;
  i18nLocale: string;
  sync: MouseEventHandler<HTMLButtonElement>;
  loading: boolean;
  syncLoading: boolean;
  reSyncEverything: MouseEventHandler<HTMLButtonElement>;
  setShowClearAllWarning: Dispatch<SetStateAction<boolean>>;
}

export function CloudSyncStatusPanel({
  syncStats,
  i18nLocale,
  sync,
  loading,
  syncLoading,
  reSyncEverything,
  setShowClearAllWarning,
}: CloudSyncStatusPanelProps) {
  const { i18n } = useLingui();
  return (
    <div className="flex gap-4 sm:items-center sm:justify-between flex-row">
      <div className="flex flex-col gap-2">
        <p className="leading-none text-base font-medium">
          <Trans id="Sync Status" />
        </p>
        {syncStats ? (
          <LastSyncText>
            <SidebarIconButton className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
            <span className="hidden sm:inline-block">
              <Trans id="Last sync" />:
            </span>{" "}
            <span>
              <span>{new Date(syncStats.lastSyncAt!).toLocaleString(i18nLocale)}</span>{" "}
              <span className="hidden sm:inline-block">
                (
                {DateTimeFormatting(new Date(syncStats.lastSyncAt!), {
                  locale: i18n.locale,
                })}
                )
              </span>
            </span>
          </LastSyncText>
        ) : (
          <p className="text-xs text-slate-600 dark:text-slate-300 text-start">
            <Trans id="Last sync: Never" />
          </p>
        )}
      </div>
      <div className="ms-auto inline-flex rounded-md items-stretch">
        <SettingsCloudSyncButton
          data-element-id="settings-cloud-sync-button"
          onClick={sync}
          disabled={loading || syncLoading}
        >
          <RefreshIcon className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`} />
          <Trans id="Sync now" />
        </SettingsCloudSyncButton>
        <Menu as="div" className="relative">
          <SettingsCloudSyncMenu
            data-element-id="settings-cloud-sync-menu-button"
            disabled={loading || syncLoading}
          >
            <ChevronDownIcon className="w-4 h-4" />
          </SettingsCloudSyncMenu>
          <AnchoredMenuPanel
            data-element-id="settings-cloud-sync-menu"
            anchor="bottom end"
            className="w-[200px]"
          >
            <MenuItem>
              <SyncMenuButton
                data-element-id="settings-cloud-sync-resync-menu-item"
                onClick={reSyncEverything}
              >
                <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="Resync everything" />
              </SyncMenuButton>
            </MenuItem>
            <MenuItem>
              <DangerMenuItem
                data-element-id="settings-cloud-sync-clear-menu-item"
                onClick={() => setShowClearAllWarning(true)}
              >
                <TrashIcon className="w-4 h-4" />
                <Trans id="Clear all storage" />
              </DangerMenuItem>
            </MenuItem>
          </AnchoredMenuPanel>
        </Menu>
      </div>
    </div>
  );
}

function LastSyncText(props: ComponentProps<"p">) {
  return (
    <p
      className="flex items-center flex-wrap gap-1 text-xs text-slate-600 dark:text-slate-300 text-start"
      {...props}
    />
  );
}

function SettingsCloudSyncButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      className="rounded-lg font-semibold inline-flex items-center justify-center gap-1.5 transition-colors text-sm px-3 text-center truncate antialiased focus-visible:outline-offset-2 h-9 leading-5 rounded-e-none sm:px-3.5"
      {...props}
    />
  );
}

function SettingsCloudSyncMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="solid"
      className="inline-flex items-center justify-center h-9 w-9 rounded-lg font-semibold gap-1.5 transition-colors text-sm text-center antialiased focus-visible:outline-offset-2 leading-5 rounded-s-none aspect-square border-s data-[open]:bg-blue-600/75 border-black/40 disabled:border-black/5"
      {...props}
    />
  );
}
