import {
  SyncStatusSection,
  LastSyncText,
  SyncNowSection,
  SettingsCloudSyncButton,
  SettingsCloudSyncMenu,
} from "./CloudSyncSettingsElements.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans, useLingui } from "@lingui/react";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { AnchoredMenuPanel } from "./ui/AnchoredMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { SyncMenuButton } from "./ui/SyncMenuButton.jsx";
import { ShuffleIcon } from "../../shared/icons/ShuffleIcon.jsx";
import { DangerMenuItem } from "./ui/DangerMenuItem.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function CloudSyncStatusPanel({
  syncStats,
  i18nLocale,
  sync,
  loading,
  syncLoading,
  reSyncEverything,
  setShowClearAllWarning,
}) {
  const { i18n } = useLingui();
  return (
    <SyncStatusSection>
      <Column gap="2">
        <Paragraph leading="none" scale="base" weight="medium">
          <Trans id="moZ0VP" /* Sync Status */ />
        </Paragraph>
        {syncStats ? (
          <LastSyncText>
            <SidebarIconButton className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
            <Text hidden className="sm:inline-block">
              <Trans id="uWx2ZP" /* Last sync */ />:
            </Text>{" "}
            <span>
              <span>{new Date(syncStats.lastSyncAt).toLocaleString(i18nLocale)}</span>{" "}
              <Text hidden className="sm:inline-block">
                (
                {DateTimeFormatting(new Date(syncStats.lastSyncAt), {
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
          <RefreshIcon
            className={joinClassNames(syncLoading || loading ? "animate-spin" : "", "w-4 h-4")}
          />
          <Trans id="lb_UU4" /* Sync now */ />
        </SettingsCloudSyncButton>
        <Dropdown position="relative">
          <SettingsCloudSyncMenu
            data-element-id="settings-cloud-sync-menu-button"
            disabled={loading || syncLoading}
          >
            <ChevronDownIcon className="w-4 h-4" />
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
                <ShuffleIcon aria-hidden="true" className="w-4 h-4" />
                <Trans id="Mchxz_" /* Resync everything */ />
              </SyncMenuButton>
            </MenuItem>
            <MenuItem>
              <DangerMenuItem
                data-element-id="settings-cloud-sync-clear-menu-item"
                onClick={() => setShowClearAllWarning(true)}
              >
                <TrashIcon className="w-4 h-4" />
                <Trans id="k_1j8x" /* Clear all storage */ />
              </DangerMenuItem>
            </MenuItem>
          </AnchoredMenuPanel>
        </Dropdown>
      </SyncNowSection>
    </SyncStatusSection>
  );
}
