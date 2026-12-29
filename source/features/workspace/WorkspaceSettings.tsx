import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { LazySettingsPanel } from "./lazyWorkspaceTabs.tsx";

/** The settings screen, wired to the workspace state. */
export function WorkspaceSettings({ workspace }: { workspace: ChatWorkspaceView }) {
  const {
    hostConfig,
    workspaceActions,
    workspaceSession,
    setOpenBuy,
    licensePayload,
    setViewArchivedChats,
    cloudTokenPayload,
    chatStoreRef,
    isLazySettingsPanelOpen,
    setIsLazySettingsPanelOpen,
    setImportedData,
    setIsSidebarColorDialogOpen,
    licenseError,
  } = workspace;
  return (
    <LazySettingsPanel
      userDataStoreRef={chatStoreRef}
      hostConfig={hostConfig}
      open={isLazySettingsPanelOpen}
      setOpen={setIsLazySettingsPanelOpen}
      onImportData={(event: any) => {
        setIsLazySettingsPanelOpen(false);
        setImportedData(event);
      }}
      setIsSidebarColorDialogOpen={setIsSidebarColorDialogOpen}
      onOpenManageSharedLinks={() => {
        setIsLazySettingsPanelOpen(false);
        workspaceActions.handleOpenManageSharedLinks();
      }}
      showManageSharedLinks={!!(licensePayload && cloudTokenPayload)}
      licensePayload={licensePayload}
      allowCloudSubscription={
        !hostConfig.managed || hostConfig?.externalAuthConfig?.type === "setapp"
      }
      licenseError={licenseError}
      verifyLicenseKey={workspaceSession.verifyLicense}
      onBuyOrUpgrade={() => {
        setOpenBuy(true);
      }}
      onViewArchivedChats={() => {
        setViewArchivedChats(true);
        workspaceSession.chatActions.updateCurrentTab("chat");
        workspaceSession.workspaceData.refreshChats({
          withArchived: true,
        });
        workspaceSession.chatActions.handleNewChatRequested();
      }}
      onPluginShortcutClick={() => {
        workspaceSession.chatActions.updateCurrentTab("plugins");
      }}
      onNavigateToKB={() => workspaceSession.chatActions.updateCurrentTab("files")}
    />
  );
}
