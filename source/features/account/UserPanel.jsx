import { useMemo, useState } from "react";
import { Trans } from "@lingui/react";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { KeyFilledIcon, UnlockSolidIcon } from "../../shared/icons/libraryIcons.js";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { getApiKeyButtonVisibility } from "../providers/providerTools.js";
import { ClearDataDialog } from "./ClearDataDialog.jsx";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { LicensePlanCard } from "./LicensePlanCard.jsx";
import { LogoutButton } from "./LogoutButton.jsx";
import { OrganizationLoginDialog } from "./OrganizationLoginDialog.jsx";
import { UserPanelAccountButton } from "./UserPanelAccountButton.jsx";
import { UserPanelCloudButton } from "./UserPanelCloudButton.jsx";
import { UserPanelAvatarButton } from "./UserPanelElements.jsx";
import { UserPanelHelpLinks } from "./UserPanelHelpLinks.jsx";
import { UserPanelLinks } from "./UserPanelLinks.jsx";
import { UserProfileImage } from "./UserProfileImage.jsx";
import { UserSummary } from "./UserSummary.jsx";

export function UserPanel({
  hostConfig,
  setIsBackupSyncDialogOpen,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
}) {
  const { showLicenseKeyButton, showAPIKeysButton } = getApiKeyButtonVisibility(hostConfig);
  const [isClearDataOpen, setIsClearDataOpen] = useState(false);
  const { user, loadUser, logout, cloudTokenPayload, logoutCloudSyncOnly, clearAllLocalData } =
    useHostedUser();
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const managed = hostConfig?.managed && !hostConfig.allowGuests;
  const canLogIn =
    !user || (user?.externalUserID === "anonymous" && hostConfig?.publicModeAllowLogin);
  const showCloudButton = !managed || cloudTokenPayload?.user;
  const currentUser = user || hostConfig?.currentUser;
  const hasUser = useMemo(
    () => !!cloudTokenPayload?.user || (!!currentUser && !hostConfig.allowGuests),
    [cloudTokenPayload, currentUser, hostConfig],
  );
  useMountEffect(() => {
    if (managed) {
      loadUser();
    }
  });
  const handleLogout = async () => {
    setIsLoggingOut(true);
    logoutCloudSyncOnly();
    if (currentUser) {
      logout();
    } else {
      setIsClearDataOpen(true);
    }
  };
  if (!hostConfig) return null;
  return (
    <div>
      <Stack padding="4">
        <SplitRow gap="4">
          <Row justify="start" gap="4">
            <UserPanelAvatarButton data-element-id="user-panel-avatar-button">
              <UserProfileImage />
              <ScreenReaderText>
                <Trans id="7PzzBU" /* User */ />
              </ScreenReaderText>
            </UserPanelAvatarButton>
            {managed ? (
              <UserSummary user={currentUser} />
            ) : (
              <LicensePlanCard
                licensePayload={licensePayload}
                cloudTokenPayload={cloudTokenPayload}
                onUpgradeClick={() => setOpenBuy(true)}
              />
            )}
          </Row>
          {hasUser ? <LogoutButton isLoggingOut={isLoggingOut} onLogout={handleLogout} /> : null}
        </SplitRow>
        <Stack space="2" mt="4">
          {managed ? (
            <UserPanelAccountButton
              currentUser={currentUser}
              canLogIn={canLogIn}
              workspaceName={hostConfig.name}
              onOpenAccount={() => setOpenAccountPopup("profile")}
              onLogin={() => setIsLoginDialogOpen(true)}
            />
          ) : null}
          {showCloudButton ? (
            <UserPanelCloudButton
              isSignedIn={!!cloudTokenPayload?.user}
              onManageSync={() => setIsBackupSyncDialogOpen(true)}
              onLogin={() => setOpenCloudLoginPopup(true)}
            />
          ) : null}
          {showLicenseKeyButton || showAPIKeysButton ? (
            <CenteredRow gap="2">
              {showLicenseKeyButton ? (
                <GlassMenuButton
                  icon={<UnlockSolidIcon className="h-4 w-4 text-orange-500" />}
                  data-element-id="user-panel-license-key-button"
                  onClick={() => setOpenBuy(true)}
                  gap="2"
                >
                  <Trans id="4o_F78" /* License Key */ />
                </GlassMenuButton>
              ) : null}
              {showAPIKeysButton ? (
                <GlassMenuButton
                  icon={<KeyFilledIcon className="h-4 w-4 text-yellow-500" />}
                  data-element-id="user-panel-api-keys-button"
                  onClick={() => setOpenAPIKeysPopup(true)}
                  gap="2"
                >
                  <Trans id="FfSJ1Y" /* API Keys */ />
                </GlassMenuButton>
              ) : null}
            </CenteredRow>
          ) : null}
          <UserPanelHelpLinks
            hostConfig={hostConfig}
            hasLicense={!!licensePayload?.payload?.plan}
            onOpenSupport={() => setOpenSupportPopup(true)}
          />
        </Stack>
      </Stack>
      <hr className="border-white/20" />
      <UserPanelLinks hostConfig={hostConfig} />
      <ClearDataDialog
        open={isClearDataOpen}
        setOpen={setIsClearDataOpen}
        clearAllLocalData={clearAllLocalData}
      />
      <OrganizationLoginDialog
        open={isLoginDialogOpen}
        setOpen={setIsLoginDialogOpen}
        hostConfig={hostConfig}
      />
    </div>
  );
}
