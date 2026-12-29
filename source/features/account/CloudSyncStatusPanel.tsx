import {
  SyncStatusSection,
  LastSyncText,
  SyncNowSection,
  SettingsCloudSyncButton,
  SettingsCloudSyncMenu,
} from "./CloudSyncSettingsElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans, useLingui } from "@lingui/react";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.tsx";
import { MenuItem } from "@headlessui/react";
import { SyncMenuButton } from "./ui/SyncMenuButton.tsx";
import { ShuffleIcon } from "../../shared/icons/ShuffleIcon.tsx";
import { DangerMenuItem } from "./ui/DangerMenuItem.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { SyncStats } from "../../shared/types";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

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
    <SyncStatusSection>
      <Column gap="2">
        <Paragraph leading="none" scale="base" weight="medium">
          <Trans id="moZ0VP" /* Sync Status */ />
        </Paragraph>
        {syncStats ? (
          <LastSyncText>
            <SidebarIconButton size="3.5" tone="green-600 | green-400" />
            <Text hidden from="inline-block">
              <Trans id="uWx2ZP" /* Last sync */ />:
            </Text>{" "}
            <span>
              <span>{new Date(syncStats.lastSyncAt!).toLocaleString(i18nLocale)}</span>{" "}
              <Text hidden from="inline-block">
                (
                {DateTimeFormatting(new Date(syncStats.lastSyncAt!), {
                  locale: i18n.locale,
                })}
                )
              </Text>
            </span>
          </LastSyncText>
        ) : (
          <Paragraph scale="xs" tone="bodyLight" layout="start">
            <Trans id="JtXkID" /* Last sync: Never */ />
          </Paragraph>
        )}
      </Column>
      <SyncNowSection>
        <SettingsCloudSyncButton
          data-element-id="settings-cloud-sync-button"
          onClick={sync}
          disabled={loading || syncLoading}
        >
          <RefreshIcon size="4" animate={syncLoading || loading ? "spin" : undefined} />
          <Trans id="lb_UU4" /* Sync now */ />
        </SettingsCloudSyncButton>
        <Dropdown position="relative">
          <SettingsCloudSyncMenu
            data-element-id="settings-cloud-sync-menu-button"
            disabled={loading || syncLoading}
          >
            <ChevronDownIcon size="4" />
          </SettingsCloudSyncMenu>
          <AnchoredMenuPanel
            data-element-id="settings-cloud-sync-menu"
            anchor="bottom end"
            width="200"
          >
            <MenuItem>
              <SyncMenuButton
                data-element-id="settings-cloud-sync-resync-menu-item"
                onClick={reSyncEverything}
              >
                <ShuffleIcon aria-hidden="true" size="4" />
                <Trans id="Mchxz_" /* Resync everything */ />
              </SyncMenuButton>
            </MenuItem>
            <MenuItem>
              <DangerMenuItem
                data-element-id="settings-cloud-sync-clear-menu-item"
                onClick={() => setShowClearAllWarning(true)}
              >
                <TrashIcon size="4" />
                <Trans id="k_1j8x" /* Clear all storage */ />
              </DangerMenuItem>
            </MenuItem>
          </AnchoredMenuPanel>
        </Dropdown>
      </SyncNowSection>
    </SyncStatusSection>
  );
}
