import { Trans } from "@lingui/react";
import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.jsx";
import { WorkspaceQuickSyncButton } from "../backup/WorkspaceQuickSyncButton.jsx";
import { SyncedCloudIcon } from "./ui/SyncedCloudIcon.jsx";
import { UserPanelMenuButton } from "./UserPanelMenuButton.jsx";
import {
  ManageCloudSyncRow,
  QuickSyncSlot,
  UserPanelBackupSyncButton,
} from "./UserPanelElements.jsx";

// Cloud sync settings for someone signed in to TypingMind Cloud, the cloud login for everyone else.
export function UserPanelCloudButton({ isSignedIn, onManageSync, onLogin }) {
  if (!isSignedIn)
    return (
      <UserPanelMenuButton
        data-element-id="user-panel-cloud-login-button"
        icon={<SyncedCloudIcon />}
        trailing={<SyncStatusIndicator />}
        onClick={onLogin}
      >
        <Trans id="5z2_lU" /* Login to TypingMind Cloud */ />
      </UserPanelMenuButton>
    );
  return (
    <ManageCloudSyncRow>
      <UserPanelBackupSyncButton
        icon={<SyncedCloudIcon />}
        data-element-id="user-panel-backup-sync-button"
        onClick={onManageSync}
      >
        <Trans id="l51yT8" /* Manage Cloud Sync */ />
      </UserPanelBackupSyncButton>
      <QuickSyncSlot>
        <WorkspaceQuickSyncButton />
        <SyncStatusIndicator />
      </QuickSyncSlot>
    </ManageCloudSyncRow>
  );
}
