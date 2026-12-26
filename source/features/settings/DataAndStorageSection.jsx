import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { Trans } from "@lingui/react";
import { DataSettings } from "./DataSettings.jsx";
import { StorageStats } from "./StorageStats.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import {
  SettingsDataManageSharedLinksButton,
  SettingsShareIcon,
} from "./SettingsPanelContentElements.jsx";

/** "App Data & Storage": import and export, shared links and the storage used. */
export function DataAndStorageSection({
  userDataStoreRef,
  onImportData,
  chatFeatures,
  onViewArchivedChats,
  showManageSharedLinks,
  onOpenManageSharedLinks,
}) {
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
