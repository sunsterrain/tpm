import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { ShareAgentDialog } from "./ShareAgentDialog.tsx";
import { APIKeysDialog } from "./APIKeysDialog.tsx";
import { DataModeDialog } from "./DataModeDialog.tsx";
import { CloudLoginDialog } from "./CloudLoginDialog.tsx";
import { ForkChatDialog } from "./ForkChatDialog.tsx";

import { ShareChatDialog } from "../chat/sharing/ShareChatDialog.tsx";
import { KbWelcomeDialog } from "../chat/composer/KbWelcomeDialog.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Tooltip } from "react-tooltip";
import { PluginsDialog } from "../plugins/PluginsDialog.tsx";
import { AccountDialog } from "../account/AccountDialog.tsx";
import { BackupReminder } from "../backup/BackupReminder.tsx";
import { FirstSyncDialog } from "../backup/FirstSyncDialog.tsx";
import { FirstSyncScreen } from "../backup/FirstSyncScreen.tsx";
import { FeedbackSupportList } from "./FeedbackSupportList.tsx";
import { ProjectSettingsDialog } from "../chat/sidebar/ProjectSettingsDialog.tsx";
import { ImportAgentsDialog } from "../agents/ImportAgentsDialog.tsx";
import { OauthCallbackDialog } from "../plugins/OauthCallbackDialog.tsx";
import { ExitIntentDialog } from "../marketing/ExitIntentDialog.tsx";
import { UnsyncedChatsDialog } from "../backup/UnsyncedChatsDialog.tsx";
import { SyncErrorDialog } from "../backup/SyncErrorDialog.tsx";
import { AdminSessionExpiredDialog } from "../authentication/AdminSessionExpiredDialog.tsx";

/** Every dialog of the chat workspace; each one shows itself when its own open flag is set. */
export function WorkspaceDialogList({ workspace }: { workspace: ChatWorkspaceView }) {
  const {
    character,
    chatIDToShare,
    cloudTokenPayload,
    currentOpenProjectSettingsPopup,
    isSyncScreenOpen,
    workspaceActions,
    workspaceSession,
    hostConfig,
    isOpen: isPluginsDialogOpen,
    isUnsyncedChatsDialogOpen,
    isKbWelcomeDialogOpen,
    isForkingChat,
    isBackupReminderOpen,
    isInitialSyncPending,
    openSupportPopup,
    openAPIKeysPopup,
    isDataModeDialogOpen,
    openCloudLoginPopup,
    isImportAgentsDialogOpen,
    isExitIntentDialogOpen,
    licenseKey,
    licensePayload,
    loadCloudSyncTokenFromCookie,
    plugin,
    requiresManagedProvider,
    scheduleSync,
    serverHostConfig,
    setCharacter,
    setChatIDToShare,
    setCurrentOpenProjectSettingsPopup,
    setOpenBuy,
    setIsSyncScreenOpen,
    setIsBackupSyncDialogOpen,
    setIsOpen,
    setIsUnsyncedChatsDialogOpen,
    setIsKbWelcomeDialogOpen,
    setIsForkingChat,
    setIsBackupReminderOpen,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    setIsDataModeDialogOpen,
    setOpenCloudLoginPopup,
    setIsImportAgentsDialogOpen,
    setIsExitIntentDialogOpen,
    setTarget,
    setForkError,
    setSyncInitiatedOnDevice,
    target,
    forkError,
    user,
  } = workspace;
  return (
    <>
      <PluginsDialog open={isPluginsDialogOpen} setOpen={setIsOpen} plugin={plugin} />
      {serverHostConfig?.managed ? (
        <AccountDialog
          target={isInitialSyncPending ? null : target}
          setTarget={setTarget}
          opensAfterLogin={true}
        />
      ) : null}
      <BackupReminder
        open={isBackupReminderOpen}
        setOpen={setIsBackupReminderOpen}
        setIsBackupSyncDialogOpen={setIsBackupSyncDialogOpen}
      />
      <ForkChatDialog
        isForkingChat={isForkingChat}
        forkError={forkError}
        setIsForkingChat={setIsForkingChat}
        setForkError={setForkError}
      />
      <FirstSyncDialog
        open={isSyncScreenOpen && user?.externalUserID !== "anonymous" && !isInitialSyncPending}
        onClose={() => setIsSyncScreenOpen(false)}
        onPutToBackground={() => {
          setIsSyncScreenOpen(false);
          setSyncInitiatedOnDevice(true);
        }}
      />
      <FirstSyncScreen open={isInitialSyncPending} />
      <Tooltip
        className="hidden sm:block"
        id="global"
        // @ts-expect-error an option of an older tooltip version, kept as it was
        effect="solid"
        style={{
          zIndex: 9999,
          fontSize: "13px",
          borderRadius: "7px",
          padding: "5px 10px",
        }}
      />
      <ShareAgentDialog
        character={character}
        onClose={() => setCharacter(null)}
        onOpenManageSharedLinks={workspaceActions.handleOpenManageSharedLinks}
      />
      <AppDialog
        data-element-id="support-dialog"
        open={openSupportPopup}
        setOpen={setOpenSupportPopup}
        size="lg"
      >
        <FeedbackSupportList />
      </AppDialog>
      <APIKeysDialog
        open={openAPIKeysPopup}
        setOpen={setOpenAPIKeysPopup}
        isAPIKeyOptional={hostConfig?.isAPIKeyOptional}
      />
      <DataModeDialog
        open={isDataModeDialogOpen}
        onClose={() => setIsDataModeDialogOpen(false)}
        licensePayload={licensePayload}
        licenseKey={licenseKey}
        onCloudLogin={() => {
          loadCloudSyncTokenFromCookie();
          scheduleSync();
        }}
      />
      <CloudLoginDialog
        open={openCloudLoginPopup}
        setOpen={setOpenCloudLoginPopup}
        defaultEmail={licensePayload?.payload?.email}
        onLoggedIn={() => {
          loadCloudSyncTokenFromCookie();
          scheduleSync({ debounceMs: 200 });
        }}
      />
      {isChatFeatureEnabled("useProjectSettings", hostConfig.chatFeatures) ? (
        <ProjectSettingsDialog
          currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup}
          setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup}
        />
      ) : null}
      <ImportAgentsDialog
        open={isImportAgentsDialogOpen}
        setOpen={setIsImportAgentsDialogOpen}
        selectCharacter={(character) =>
          workspaceSession.chatActions.handleNewChatRequested({
            character,
          })
        }
      />
      <OauthCallbackDialog />
      <ExitIntentDialog
        open={isExitIntentDialogOpen}
        setOpen={setIsExitIntentDialogOpen}
        setOpenBuy={setOpenBuy}
      />
      <ShareChatDialog
        chatID={chatIDToShare}
        open={!!chatIDToShare}
        setOpen={() => setChatIDToShare(null)}
        onOpenManageSharedLinks={workspaceActions.handleOpenManageSharedLinks}
      />
      <UnsyncedChatsDialog
        open={isUnsyncedChatsDialogOpen}
        setOpen={setIsUnsyncedChatsDialogOpen}
        onChatSelected={(event) => {
          workspaceSession.chatActions.updateCurrentTab("chat");
          workspaceSession.openChat(event);
        }}
        onExportChats={workspaceActions.handleExportChats}
      />
      <KbWelcomeDialog
        open={isKbWelcomeDialogOpen}
        setOpen={setIsKbWelcomeDialogOpen}
        onGotoKBClicked={() => workspaceSession.chatActions.updateCurrentTab("files")}
      />
      <SyncErrorDialog
        onOpenSync={() => {
          setIsBackupSyncDialogOpen(true);
        }}
      />
      {requiresManagedProvider ? (
        <AdminSessionExpiredDialog
          open={workspaceSession.isCloudLoginOpen}
          setOpen={() => {}}
          email={cloudTokenPayload?.user?.email}
        />
      ) : null}
    </>
  );
}
