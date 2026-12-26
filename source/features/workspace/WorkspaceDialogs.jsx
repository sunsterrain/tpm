import { FirstMessageSuccessCard } from "./FirstMessageSuccessCard.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { BuyLicenseDialogView } from "../account/BuyLicenseDialog.jsx";
import { BackupSyncDialog } from "../backup/BackupSyncDialog.jsx";
import { SpeechSettingsDialog } from "../settings/SpeechSettingsDialog.jsx";
import { setPendingInstallSkillUrl } from "../agents/setPendingInstallSkillUrl.js";
import { parseGithubSkillUrl } from "../agents/parseGithubSkillUrl.js";
import { PluginImportDialog } from "../plugins/PluginImportDialog.jsx";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.jsx";
import { LinkedDeviceManagement } from "../account/LinkedDeviceManagement.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { LandingPage } from "../marketing/LandingPage.jsx";
import { PurchaseConfirmation } from "../account/PurchaseConfirmation.jsx";
import { CustomLicenseBuyDialog } from "../account/CustomLicenseBuyDialog.jsx";
import { CustomLicenseReminderDialog } from "../account/CustomLicenseReminderDialog.jsx";
import { LicenseReminderDialog } from "../account/LicenseReminderDialog.jsx";
import { MacAppDialog } from "../account/MacAppDialog.jsx";
import { ManageSharedLinks } from "../chat/sharing/ManageSharedLinks.jsx";
import { ImportDataDialog } from "../backup/ImportDataDialog.jsx";
import { CloudStorageLimitDialog } from "../backup/CloudStorageLimitDialog.jsx";
import { ExampleChatsLoader } from "../chat/sidebar/ExampleChatsLoader.js";
import { InitializeDefaultPlugins } from "../plugins/InitializeDefaultPlugins.js";
import { DecryptKeysDialog } from "../providers/DecryptKeysDialog.jsx";
import { AdminAuthDialog } from "../authentication/AdminAuthDialog.jsx";
import { UnsupportedBrowserDialog } from "./UnsupportedBrowserDialog.jsx";
import { ProfileSettings } from "../account/ProfileSettings.jsx";
import { SidebarColorDialog } from "../settings/SidebarColorDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { ChangelogSection } from "./WorkspaceLayoutElements.jsx";
import { Trans } from "@lingui/react";

/** Every dialog and popup that can open on top of the workspace. */
export function WorkspaceDialogs({ workspace }) {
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
        verifyLicenseKey={workspaceSession.interval}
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
      <AppDialog
        data-element-id="license-key-dialog"
        open={isLicenseKeyDialogOpen}
        setOpen={setIsLicenseKeyDialogOpen}
        showCloseButton={false}
        customZ="z-[110]"
      >
        <Heading scale="xl" weight="semibold" tone="strong">
          <Trans id="x2eJEV" /* License key */ />
        </Heading>
        {isLicenseKeyDialogOpen ? (
          <LinkedDeviceManagement
            licenseError={licenseError}
            verifyLicenseKey={workspaceSession.interval}
            licensePayload={licensePayload}
            onActivated={() => {
              setIsLicenseKeyDialogOpen(false);
              setIsLandingPageOpen(false);
            }}
            onBuyOrUpgrade={() => {
              setIsLicenseKeyDialogOpen(false);
              setTimeout(() => {
                setOpenBuy(true);
              }, 500);
            }}
          />
        ) : null}
      </AppDialog>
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
        onImportDone={workspaceSession.recordResult.refreshChats}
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
      <ExampleChatsLoader onLoaded={workspaceSession.recordResult.refreshChats} />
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
      <AppDialog
        data-element-id="changelog-dialog"
        size="xl"
        open={isChangelogOpen}
        setOpen={setIsChangelogOpen}
      >
        <Stack mb="4" textAlign="center">
          <ChangelogSection>
            <Trans id="CWe7wB" /* Changelog */ />
          </ChangelogSection>
          <Text as="div" scale="sm" tone="captionGray">
            <Trans id="5sQUqJ" /* New features, improvements, and bug fixes. */ />
          </Text>
        </Stack>
        <Stack textAlign="end" mb="2">
          <TextLink
            data-element-id="changelog-full-page-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.typingmind.com/changelog"
            variant="link"
          >
            <Trans id="wc9o2P" /* Open Full Page → */ />
          </TextLink>
        </Stack>
        {isChangelogOpen ? (
          <iframe
            src="https://www.typingmind.com/changelog"
            style={{
              height: 600,
            }}
            className="w-full"
          />
        ) : null}
      </AppDialog>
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
