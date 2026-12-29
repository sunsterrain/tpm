import { type ComponentProps, useMemo, useState } from "react";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { Trans } from "@lingui/react";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { KeyFilledIcon, UnlockSolidIcon } from "../../shared/icons/libraryIcons.ts";

import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";

import { getApiKeyButtonVisibility } from "../providers/providerTools.ts";
import { ClearDataDialog } from "./ClearDataDialog.tsx";
import { useHostedUser } from "./HostedUserProvider.tsx";
import { LicensePlanCard } from "./LicensePlanCard.tsx";
import { LogoutButton } from "./LogoutButton.tsx";
import { OrganizationLoginDialog } from "./OrganizationLoginDialog.tsx";
import { UserPanelAccountButton } from "./UserPanelAccountButton.tsx";
import { UserPanelCloudButton } from "./UserPanelCloudButton.tsx";

import { UserPanelHelpLinks } from "./UserPanelHelpLinks.tsx";
import { UserPanelLinks } from "./UserPanelLinks.tsx";
import { UserProfileImage } from "./UserProfileImage.tsx";
import { UserSummary } from "./UserSummary.tsx";
import type { HostConfig, LicensePayload } from "../../shared/types";

interface UserPanelProps {
  hostConfig: HostConfig;
  setIsBackupSyncDialogOpen: (value: boolean) => void;
  setOpenCloudLoginPopup: (value: boolean) => void;
  setOpenAccountPopup: (value: string) => void;
  setOpenBuy: (value: boolean) => void;
  licensePayload: LicensePayload;
  setOpenSupportPopup: (value: boolean) => void;
  setOpenAPIKeysPopup: (value: boolean) => void;
}

export function UserPanel({
  hostConfig,
  setIsBackupSyncDialogOpen,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
}: UserPanelProps) {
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
      <div className="p-4">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center justify-start gap-4">
            <UserPanelAvatarButton data-element-id="user-panel-avatar-button">
              <UserProfileImage />
              <ScreenReaderText>
                <Trans id="User" />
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
          </div>
          {hasUser ? <LogoutButton isLoggingOut={isLoggingOut} onLogout={handleLogout} /> : null}
        </div>
        <div className="space-y-2 mt-4">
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
            <div className="flex items-center justify-center gap-2">
              {showLicenseKeyButton ? (
                <GlassMenuButton
                  icon={<UnlockSolidIcon className="h-4 w-4 text-orange-500" />}
                  data-element-id="user-panel-license-key-button"
                  onClick={() => setOpenBuy(true)}
                  className="gap-2"
                >
                  <Trans id="License Key" />
                </GlassMenuButton>
              ) : null}
              {showAPIKeysButton ? (
                <GlassMenuButton
                  icon={<KeyFilledIcon className="h-4 w-4 text-yellow-500" />}
                  data-element-id="user-panel-api-keys-button"
                  onClick={() => setOpenAPIKeysPopup(true)}
                  className="gap-2"
                >
                  <Trans id="API Keys" />
                </GlassMenuButton>
              ) : null}
            </div>
          ) : null}
          <UserPanelHelpLinks
            hostConfig={hostConfig}
            hasLicense={!!licensePayload?.payload?.plan}
            onOpenSupport={() => setOpenSupportPopup(true)}
          />
        </div>
      </div>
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

function UserPanelAvatarButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="rounded-xl inline-flex items-center justify-center gap-1.5 aspect-square cursor-default bg-white/20 h-11 focus:outline-0 md:h-14 px-0.5 md:py-2 flex-col"
      padding="icon"
      {...props}
    />
  );
}
