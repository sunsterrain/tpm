import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import { FirstMessageSuccessCard } from "./FirstMessageSuccessCard.tsx";
import { BuyLicenseDialogView } from "../account/BuyLicenseDialog.tsx";
import { BackupSyncDialog } from "../backup/BackupSyncDialog.tsx";
import { SpeechSettingsDialog } from "../settings/SpeechSettingsDialog.tsx";
import { setPendingInstallSkillUrl } from "../agents/setPendingInstallSkillUrl.ts";
import { parseGithubSkillUrl } from "../agents/parseGithubSkillUrl.ts";
import { PluginImportDialog } from "../plugins/PluginImportDialog.tsx";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { LandingPage } from "../marketing/LandingPage.tsx";
import { PurchaseConfirmation } from "../account/PurchaseConfirmation.tsx";
import { CustomLicenseBuyDialog } from "../account/CustomLicenseBuyDialog.tsx";
import { CustomLicenseReminderDialog } from "../account/CustomLicenseReminderDialog.tsx";
import { LicenseReminderDialog } from "../account/LicenseReminderDialog.tsx";
import { MacAppDialog } from "../account/MacAppDialog.tsx";
import { ManageSharedLinks } from "../chat/sharing/ManageSharedLinks.tsx";
import { ImportDataDialog } from "../backup/ImportDataDialog.tsx";
import { CloudStorageLimitDialog } from "../backup/CloudStorageLimitDialog.tsx";
import { ExampleChatsLoader } from "../chat/sidebar/ExampleChatsLoader.ts";
import { InitializeDefaultPlugins } from "../plugins/InitializeDefaultPlugins.ts";
import { DecryptKeysDialog } from "../providers/DecryptKeysDialog.tsx";
import { AdminAuthDialog } from "../authentication/AdminAuthDialog.tsx";
import { UnsupportedBrowserDialog } from "./UnsupportedBrowserDialog.tsx";
import { ProfileSettings } from "../account/ProfileSettings.tsx";
import { SidebarColorDialog } from "../settings/SidebarColorDialog.tsx";
import { LicenseKeyDialog } from "./dialogs/LicenseKeyDialog.tsx";
import { ChangelogDialog } from "./dialogs/ChangelogDialog.tsx";

/** Every dialog and popup that can open on top of the workspace. */
export function WorkspaceDialogs({ workspace }: { workspace: ChatWorkspaceView }) {
  const {
    hostConfig,
    isWorkspaceReady,
    workspaceSession,
    setIsBackupSyncDialogOpen,
    setOpenCloudLoginPopup,
    setOpenBuy,
    licensePayload,
    setIsDecryptKeysDialogOpen,
    licenseVerified,
    cloudTokenPayload,
    serverHostConfig,
    setCloudStorageExceededData,
    setImportedData,
    setIsSidebarColorDialogOpen,
    licenseError,
    isWellDoneCardVisible,
    setIsWellDoneCardVisible,
    isLandingPageOpen,
    setIsLandingPageOpen,
    setIsSkillUploaderOpen,
    setIsDataModeDialogOpen,
    setIsLicenseKeyDialogOpen,
    openBuy,
    isLicenseKeyDialogOpen,
    isLicenseReminderDialogOpen,
    setIsLicenseReminderDialogOpen,
    isManageSharedLinksOpen,
    setIsManageSharedLinksOpen,
    initialType,
    sharedLinksKey,
    importedData,
    isBackupSyncDialogOpen,
    cloudStorageExceededData,
    isSpeechSettingsDialogOpen,
    setIsSpeechSettingsDialogOpen,
    isDecryptKeysDialogOpen,
    setDecryptPassword,
    isAdminAuthDialogOpen,
    setIsAdminAuthDialogOpen,
    initialGithubUrl,
    isSkillUploaderOpen,
    setInitialGithubUrl,
    cloudSessionKey,
    isPluginImportDialogOpen,
    setIsPluginImportDialogOpen,
    isChangelogOpen,
    setIsChangelogOpen,
    isProfileSettingsOpen,
    setIsProfileSettingsOpen,
    isSidebarColorDialogOpen,
  } = workspace;
  return (
    <>
      {isWellDoneCardVisible ? (
        <FirstMessageSuccessCard setIsWellDoneCardVisible={setIsWellDoneCardVisible} />
      ) : null}
      <LandingPage
        withBanner={true}
        open={isLandingPageOpen}
        setOpen={setIsLandingPageOpen}
        onTryNow={() => {
          setIsLandingPageOpen(false);
        }}
        setOpenBuy={setOpenBuy}
        onClosed={() => setIsSkillUploaderOpen(true)}
      />
      <PurchaseConfirmation
        licenseVerified={licenseVerified}
        verifyLicenseKey={workspaceSession.verifyLicense}
        onActivated={() => {
          if (cloudTokenPayload?.user) {
            const parsedURL = new URL(window.location.href);
            parsedURL.searchParams.delete("paddle_transaction_id");
            window.history.replaceState({}, document.title, parsedURL);
          } else
            setTimeout(() => {
              setIsDataModeDialogOpen(true);
            }, 300);
        }}
      />
      {serverHostConfig.requireLicenseKey ? (
        <CustomLicenseBuyDialog
          licensePayload={licensePayload}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          open={openBuy}
          setOpen={setOpenBuy}
        />
      ) : (
        <BuyLicenseDialogView
          licensePayload={licensePayload}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          open={openBuy}
          setOpen={setOpenBuy}
          showAlreadyHasLicense={true}
        />
      )}
      <LicenseKeyDialog
        isLicenseKeyDialogOpen={isLicenseKeyDialogOpen}
        setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
        licenseError={licenseError}
        workspaceSession={workspaceSession}
        licensePayload={licensePayload}
        setIsLandingPageOpen={setIsLandingPageOpen}
        setOpenBuy={setOpenBuy}
      />
      {serverHostConfig.requireLicenseKey ? (
        <CustomLicenseReminderDialog
          open={isLicenseReminderDialogOpen}
          setOpen={setIsLicenseReminderDialogOpen}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          setOpenBuy={setOpenBuy}
        />
      ) : (
        <LicenseReminderDialog
          open={isLicenseReminderDialogOpen}
          setOpen={setIsLicenseReminderDialogOpen}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          setOpenBuy={setOpenBuy}
        />
      )}
      {isWorkspaceReady ? <MacAppDialog /> : null}
      {licensePayload && cloudTokenPayload ? (
        <ManageSharedLinks
          open={isManageSharedLinksOpen}
          setOpen={setIsManageSharedLinksOpen}
          initialType={initialType}
          key={initialType ? `${initialType}-${sharedLinksKey}` : "default"}
        />
      ) : null}
      <ImportDataDialog
        open={!!importedData}
        setOpen={() => {
          setImportedData(null);
        }}
        data={importedData}
        onImportDone={workspaceSession.workspaceData.refreshChats}
      />
      <BackupSyncDialog
        allowCloudSubscription={
          !hostConfig.managed || hostConfig?.externalAuthConfig?.type === "setapp"
        }
        open={isBackupSyncDialogOpen}
        setOpen={setIsBackupSyncDialogOpen}
        licensePayload={licensePayload}
        onNavigateToKB={() => {
          setIsBackupSyncDialogOpen(false);
          workspaceSession.chatActions.updateCurrentTab("files");
        }}
      />
      <CloudStorageLimitDialog
        data={cloudStorageExceededData}
        setData={setCloudStorageExceededData}
        onReviewStorage={() => {
          setIsBackupSyncDialogOpen(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialog
          open={isSpeechSettingsDialogOpen}
          setOpen={setIsSpeechSettingsDialogOpen}
        />
      ) : null}
      <ExampleChatsLoader onLoaded={workspaceSession.workspaceData.refreshChats} />
      <InitializeDefaultPlugins />
      <DecryptKeysDialog
        open={isDecryptKeysDialogOpen}
        setOpen={setIsDecryptKeysDialogOpen}
        setDecryptPassword={setDecryptPassword}
      />
      {hostConfig.managed ? (
        <AdminAuthDialog
          open={isAdminAuthDialogOpen}
          setOpen={setIsAdminAuthDialogOpen}
          hostConfig={hostConfig}
          orgActive={hostConfig.orgActive}
        />
      ) : null}
      {initialGithubUrl ? (
        <SkillArchiveUploader
          open={isSkillUploaderOpen && !isLandingPageOpen}
          setOpen={(open) => {
            if (!open) {
              setPendingInstallSkillUrl(null);
              setInitialGithubUrl(null);
            }
          }}
          initialGithubUrl={initialGithubUrl}
          signInSessionKey={cloudSessionKey}
          onSignIn={() => {
            setPendingInstallSkillUrl(parseGithubSkillUrl(initialGithubUrl));
            setOpenCloudLoginPopup(true);
          }}
        />
      ) : null}
      <PluginImportDialog
        open={isPluginImportDialogOpen}
        setOpen={setIsPluginImportDialogOpen}
        orgPlugins={serverHostConfig?.plugins}
      />
      <UnsupportedBrowserDialog />
      <ChangelogDialog isChangelogOpen={isChangelogOpen} setIsChangelogOpen={setIsChangelogOpen} />
      <AppDialog
        data-element-id="profile-picture-dialog"
        size="xl"
        open={isProfileSettingsOpen}
        setOpen={setIsProfileSettingsOpen}
        showCloseButton={false}
      >
        <ProfileSettings hostConfig={hostConfig} onDone={() => setIsProfileSettingsOpen(false)} />
      </AppDialog>
      <SidebarColorDialog open={isSidebarColorDialogOpen} setOpen={setIsSidebarColorDialogOpen} />
    </>
  );
}
