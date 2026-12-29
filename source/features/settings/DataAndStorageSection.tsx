import type { RefObject } from "react"; import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Trans } from "@lingui/react";
import { DataSettings } from "./DataSettings.tsx";
import { StorageStats } from "./StorageStats.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import {
  SettingsDataManageSharedLinksButton,
  SettingsShareIcon,
} from "./SettingsPanelContentElements.tsx";
import type { MouseEventHandler } from "react";

interface DataAndStorageSectionProps {
  userDataStoreRef: RefObject<any>;
  onImportData: (value: { success: { data: Record<string, any> }; fail: any }) => void;
  chatFeatures: any;
  onViewArchivedChats: () => void;
  showManageSharedLinks: boolean | undefined;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
}

/** "App Data & Storage": import and export, shared links and the storage used. */
export function DataAndStorageSection({
  userDataStoreRef,
  onImportData,
  chatFeatures,
  onViewArchivedChats,
  showManageSharedLinks,
  onOpenManageSharedLinks,
}: DataAndStorageSectionProps) {
  return (
    <div>
      <DataSettings
        userDataStoreRef={userDataStoreRef}
        title={""}
        onImportData={onImportData}
        allowImportFromOpenAI={isChatFeatureEnabled("importFromOpenAI", chatFeatures)}
        onViewArchivedChats={onViewArchivedChats}
      />
      {showManageSharedLinks ? (
        <Stack my="4">
          <Heading level={3} scale="xl" weight="bold">
            <Trans id="xMp08Q" /* Shared Data */ />
          </Heading>
          <SettingsDataManageSharedLinksButton
            icon={<SettingsShareIcon aria-hidden="true" />}
            data-element-id="settings-data-manage-shared-links-button"
            type="button"
            onClick={onOpenManageSharedLinks}
          >
            <Trans id="2Q43sq" /* Manage Shared Links */ />
          </SettingsDataManageSharedLinksButton>
        </Stack>
      ) : null}
      <StorageStats />
    </div>
  );
}
