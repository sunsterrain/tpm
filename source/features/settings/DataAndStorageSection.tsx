import type { RefObject, MouseEventHandler } from "react";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Trans } from "@lingui/react";
import { DataSettings } from "./DataSettings.tsx";
import { StorageStats } from "./StorageStats.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { ShareOutlineIcon } from "../../shared/icons/libraryIcons.ts";

interface DataAndStorageSectionProps {
  userDataStoreRef: RefObject<any>;
  onImportData: (value: { success: { data: Record<string, any> }; fail: any }) => void;
  chatFeatures: Record<string, any> | null | undefined;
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
        <div className="my-4">
          <h3 className="text-xl font-bold">
            <Trans id="Shared Data" />
          </h3>
          <ActionButton
            className="transition-colors disabled:cursor-default mt-2"
            padding="mini"
            icon={
              <ShareOutlineIcon
                className="me-2 h-5 w-5 text-white/90 group-hover:text-white"
                aria-hidden="true"
              />
            }
            data-element-id="settings-data-manage-shared-links-button"
            type="button"
            onClick={onOpenManageSharedLinks}
          >
            <Trans id="Manage Shared Links" />
          </ActionButton>
        </div>
      ) : null}
      <StorageStats />
    </div>
  );
}
