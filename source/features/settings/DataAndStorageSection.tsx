import type { RefObject } from "react";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Trans } from "@lingui/react";
import { DataSettings } from "./DataSettings.tsx";
import { StorageStats } from "./StorageStats.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { ShareOutlineIcon } from "../../shared/icons/libraryIcons.ts";
import type { MouseEventHandler, ComponentProps } from "react";

function SettingsDataManageSharedLinksButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton transition="colors" padding="mini" disabledCursor className="mt-2" {...props} />
  );
}

function SettingsShareIcon(props: { "aria-hidden"?: boolean | "true" | "false" }) {
  return (
    <ShareOutlineIcon className="me-2 h-5 w-5 text-white/90 group-hover:text-white" {...props} />
  );
}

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
