import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { UserSummary } from "./UserSummary.jsx";
import { WorkspaceQuickSyncButton } from "../backup/WorkspaceQuickSyncButton.jsx";
import { SyncStatusIndicator } from "../backup/SyncStatusIndicator.jsx";
import { AdminSupportButton } from "../organization/AdminSupportButton.jsx";
import { SendFeedbackButton } from "../workspace/SendFeedbackButton.jsx";
import { DarkModeButton } from "../settings/DarkModeButton.jsx";
import { AppDialog, InstallDesktopIcon } from "../../shared/ui/Dialog.jsx";
import { InfoCircleIcon } from "../../shared/icons/ReactIconsFiveGlyphPack.js";
import { KeyIcon } from "./Account.jsx";
import { UnlockIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { SignInIcon } from "../../shared/icons/ReactIconsStrokePack.js";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { getApiKeyButtonVisibility } from "../providers/providerTools.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { UserProfileImage } from "./UserProfileImage.jsx";
import { LicenseUserUpgradeButton } from "./LicenseUserUpgradeButton.jsx";
import { LanguageButton } from "../settings/LanguageButton.jsx";
import { OrganizationLogin } from "../organization/OrganizationLogin.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { SyncedCloudIcon } from "../../shared/ui/icons/SyncedCloudIcon.jsx";
import { UserPanelLink } from "../../shared/ui/text/UserPanelLink.jsx";
import {
  LogoutText,
  ManageCloudSyncRow,
  QuickSyncSlot,
  UserPanelAvatarButton,
  UserPanelBackupSyncButton,
} from "./UserPanelElements.jsx";

export function UserPanel({
  hostConfig,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
}) {
  const { showLicenseKeyButton, showAPIKeysButton } =
    getApiKeyButtonVisibility(hostConfig);
  const [isOpen, setIsOpen] = useState(false);
  const {
    user,
    loadUser,
    logout,
    cloudTokenPayload,
    logoutCloudSyncOnly,
    clearAllLocalData,
  } = useHostedUser();
  const [isOrganizationLoginOpen, setIsOrganizationLoginOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const managed = hostConfig?.managed && !hostConfig.allowGuests;
  const _ =
    !user ||
    (user?.externalUserID === "anonymous" && hostConfig?.publicModeAllowLogin);
  const isMissing = !managed || cloudTokenPayload?.user;
  const user2 = user || hostConfig?.currentUser;
  const hasUser = useMemo(
    () => !!cloudTokenPayload?.user || (!!user2 && !hostConfig.allowGuests),
    [cloudTokenPayload, user2, hostConfig],
  );
  useMountEffect(() => {
    if (managed) {
      loadUser();
    }
  });
  const handleConfirmed = async () => {
    setIsLoggingOut(true);
    logoutCloudSyncOnly();
    if (user2) {
      logout();
    } else {
      setIsOpen(true);
    }
  };
  const name = hostConfig?.name;
  if (hostConfig) {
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
                <UserSummary user={user2} />
              ) : (
                <LicenseUserUpgradeButton
                  licensePayload={licensePayload}
                  cloudTokenPayload={cloudTokenPayload}
                  onUpgradeClick={() => setOpenBuy(true)}
                />
              )}
            </Row>
            {hasUser ? (
              isLoggingOut ? (
                <span className="text-white/50">
                  <LoadingSpinner />
                </span>
              ) : (
                <ConfirmationButton
                  data-element-id="user-panel-logout-button"
                  cursor="default"
                  className="text-red-400"
                  onConfirmed={handleConfirmed}
                >
                  <LogoutText
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "nOhz3x" /* Logout */,
                    })}
                  >
                    <SignInIcon className="w-5 h-5 -ms-1" />
                  </LogoutText>
                </ConfirmationButton>
              )
            ) : null}
          </SplitRow>
          <Stack space="2" mt="4">
            {managed ? (
              user2 ? (
                <GlassMenuButton
                  data-element-id="user-panel-account-button"
                  onClick={() => setOpenAccountPopup("profile")}
                  layout="rowBetween"
                  gap="2"
                >
                  <Text layout="rowStart" gap="2">
                    <UserOutlineIcon className="h-4 w-4 text-gray-300" />
                    <span>
                      <Trans id="AeXO77" /* Account */ />
                    </span>
                  </Text>
                </GlassMenuButton>
              ) : _ ? (
                <GlassMenuButton
                  data-element-id="user-panel-org-login-button"
                  onClick={() => setIsOrganizationLoginOpen(true)}
                  layout="rowBetween"
                  gap="2"
                >
                  <Text layout="rowStart" gap="2">
                    <span>→</span>
                    <span>
                      <Trans
                        id="BmQS0i"
                        /* Login to {workspaceName} */ values={{
                          workspaceName: name,
                        }}
                      />
                    </span>
                  </Text>
                </GlassMenuButton>
              ) : null
            ) : null}
            {isMissing ? (
              cloudTokenPayload?.user ? (
                <ManageCloudSyncRow>
                  <UserPanelBackupSyncButton
                    data-element-id="user-panel-backup-sync-button"
                    onClick={() => setOpenBackupSync(true)}
                  >
                    <SyncedCloudIcon />
                    <span>
                      <Trans id="l51yT8" /* Manage Cloud Sync */ />
                    </span>
                  </UserPanelBackupSyncButton>
                  <QuickSyncSlot>
                    <WorkspaceQuickSyncButton />
                    <SyncStatusIndicator />
                  </QuickSyncSlot>
                </ManageCloudSyncRow>
              ) : (
                <GlassMenuButton
                  data-element-id="user-panel-cloud-login-button"
                  onClick={() => setOpenCloudLoginPopup(true)}
                  layout="rowBetween"
                  gap="2"
                >
                  <Text layout="rowStart" gap="2">
                    <SyncedCloudIcon />
                    <span>
                      <Trans id="5z2_lU" /* Login to TypingMind Cloud */ />
                    </span>
                  </Text>
                  <SyncStatusIndicator />
                </GlassMenuButton>
              )
            ) : null}
            {showLicenseKeyButton || showAPIKeysButton ? (
              <CenteredRow gap="2">
                {showLicenseKeyButton ? (
                  <GlassMenuButton
                    data-element-id="user-panel-license-key-button"
                    onClick={() => setOpenBuy(true)}
                    gap="2"
                  >
                    <UnlockIcon className="h-4 w-4 text-orange-500" />
                    <span>
                      <Trans id="4o_F78" /* License Key */ />
                    </span>
                  </GlassMenuButton>
                ) : null}
                {showAPIKeysButton ? (
                  <GlassMenuButton
                    data-element-id="user-panel-api-keys-button"
                    onClick={() => setOpenAPIKeysPopup(true)}
                    gap="2"
                  >
                    <KeyIcon className="h-4 w-4 text-yellow-500" />
                    <span>
                      <Trans id="FfSJ1Y" /* API Keys */ />
                    </span>
                  </GlassMenuButton>
                ) : null}
              </CenteredRow>
            ) : null}
            {hostConfig.hosted || hostConfig.managed ? null : (
              <Row gap="2">
                <GlassMenuButton
                  data-element-id="user-panel-support-button"
                  onClick={() => setOpenSupportPopup(true)}
                  gap="2"
                >
                  <InfoCircleIcon className="h-4 w-4 text-gray-300 shrink-0" />
                  <span>
                    {licensePayload?.payload?.plan ? (
                      <Trans id="UyvU3-" /* Help & Info */ />
                    ) : (
                      <Trans id="kYLxGT" /* Help & Information */ />
                    )}
                  </span>
                </GlassMenuButton>
                {licensePayload?.payload?.plan && (
                  <UserPanelLink
                    data-element-id="user-panel-apps-link"
                    href="/apps"
                    target="_blank"
                  >
                    <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
                    <Trans id="n4vt3Q" /* Download app */ />
                  </UserPanelLink>
                )}
              </Row>
            )}
            {hostConfig.hosted || hostConfig.managed ? null : (
              <Row gap="2">
                <UserPanelLink
                  data-element-id="user-panel-teams-link"
                  href="https://custom.typingmind.com?utm_source=tm_for_team"
                  target="_blank"
                >
                  <img src="/logo.png" className="h-4 w-4 rounded-sm" />
                  <span>
                    <Trans id="qKkQ0P" /* TypingMind for Teams */ />
                  </span>
                </UserPanelLink>
              </Row>
            )}
            {hostConfig.hosted ? (
              hostConfig?.links?.supportIframeURL ? (
                <AdminSupportButton
                  link={hostConfig?.links?.supportIframeURL}
                />
              ) : hostConfig?.links?.feedback ? (
                <SendFeedbackButton link={hostConfig?.links?.feedback} />
              ) : null
            ) : null}
          </Stack>
        </Stack>
        <hr className="border-white/20" />
        <Stack padding="4">
          <SplitRow gap="2">
            <div className="text-[11px] leading-4">
              <Stack tone="whiteFaint" weight="normal" textAlign="start">
                {hostConfig.hosted ? (
                  hostConfig.brand
                ) : (
                  <a
                    data-element-id="user-panel-home-link"
                    href="https://typingmind.com"
                  >
                    TypingMind.com
                  </a>
                )}{" "}
                {"© "}
                <span>{new Date().getFullYear()}</span>
                {hostConfig.hosted ? null : (
                  <>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-contact-link"
                      variant="hoverUnderline"
                      className="font-normal"
                      href="/contact"
                      target="_blank"
                    >
                      <Trans id="jfC_xh" /* Contact */ />
                    </TextLink>
                  </>
                )}
              </Stack>
              {hostConfig.hosted ? (
                <div className="text-white/50">
                  <TextLink
                    data-element-id="user-panel-privacy-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.privacy || "#"}
                    target="_blank"
                  >
                    <Trans id="rjGI_Q" /* Privacy */ />
                  </TextLink>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-terms-link"
                    variant="hoverUnderline"
                    href={hostConfig?.links?.terms || "#"}
                    target="_blank"
                  >
                    <Trans id="4Y5H-g" /* Terms */ />
                  </TextLink>
                  {hostConfig?.links?.faqs ? (
                    <>
                      {" | "}
                      <TextLink
                        data-element-id="user-panel-faqs-link"
                        variant="hoverUnderline"
                        href={hostConfig?.links?.faqs || "#"}
                        target="_blank"
                      >
                        <Trans id="aJ4pMe" /* FAQs */ />
                      </TextLink>
                    </>
                  ) : null}
                  {hostConfig?.links?.docs ? (
                    <>
                      {" | "}
                      <TextLink
                        data-element-id="user-panel-docs-link"
                        variant="hoverUnderline"
                        href={hostConfig?.links?.docs || "#"}
                        target="_blank"
                      >
                        <Trans id="TbjyhA" /* Docs */ />
                      </TextLink>
                    </>
                  ) : null}
                  {hostConfig?.links?.contact ? (
                    <>
                      {" | "}
                      <TextLink
                        data-element-id="user-panel-contact-link"
                        variant="hoverUnderline"
                        href={hostConfig?.links?.contact || "#"}
                        target="_blank"
                      >
                        <Trans id="jfC_xh" /* Contact */ />
                      </TextLink>
                    </>
                  ) : null}
                  {hostConfig?.links?.about ? (
                    <>
                      {" | "}
                      <TextLink
                        data-element-id="user-panel-about-link"
                        variant="hoverUnderline"
                        href={hostConfig?.links?.about || "#"}
                        target="_blank"
                      >
                        <Trans id="uyJsf6" /* About */ />
                      </TextLink>
                    </>
                  ) : null}
                  {hostConfig.managed ? (
                    hostConfig?.links?.admin === false ? null : (
                      <>
                        {" | "}
                        <TextLink
                          data-element-id="user-panel-admin-link"
                          variant="hoverUnderline"
                          href="/admin"
                          target="_blank"
                        >
                          <Trans id="U3pytU" /* Admin */ />
                        </TextLink>
                      </>
                    )
                  ) : null}
                </div>
              ) : (
                <Stack tone="whiteFaint" textAlign="start" weight="normal">
                  <TextLink
                    data-element-id="user-panel-privacy-link"
                    variant="hoverUnderline"
                    href="/privacy"
                    target="_blank"
                  >
                    <Trans id="rjGI_Q" /* Privacy */ />
                  </TextLink>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-terms-link"
                    variant="hoverUnderline"
                    href="/terms"
                    target="_blank"
                  >
                    <Trans id="4Y5H-g" /* Terms */ />
                  </TextLink>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-faqs-link"
                    variant="hoverUnderline"
                    href="/faqs"
                    target="_blank"
                  >
                    <Trans id="aJ4pMe" /* FAQs */ />
                  </TextLink>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-docs-link"
                    variant="hoverUnderline"
                    href="https://docs.typingmind.com"
                    target="_blank"
                  >
                    <Trans id="TbjyhA" /* Docs */ />
                  </TextLink>
                </Stack>
              )}
            </div>
            <CenteredRow gap="2">
              {isChatFeatureEnabled(
                "changeUILanguage",
                hostConfig.chatFeatures,
              ) ? (
                <LanguageButton />
              ) : null}
              <DarkModeButton />
            </CenteredRow>
          </SplitRow>
        </Stack>
        <AppDialog
          data-element-id="user-panel-clear-data-dialog"
          open={isOpen}
          setOpen={setIsOpen}
          showCloseButton={false}
        >
          <Stack textSize="xl" weight="bold" mb="4">
            <Trans id="KTs2EY" /* Clear All Data? */ />
          </Stack>
          <Stack my="4">
            <Trans
              id="LjgHYd" /* You have logged out of Cloud Sync. Do you want to clear all your data in the current devic... */
            />
          </Stack>
          <CenteredRow gap="2" wrapItems>
            <ActionButton
              data-element-id="user-panel-clear-data-confirm-button"
              onClick={async () => {
                await clearAllLocalData();
                window.location.reload();
              }}
              type="submit"
              variant="danger"
              gap="2"
              padding="compact"
            >
              <span>
                <Trans id="DmiLNr" /* Delete all data on this device */ />
              </span>
            </ActionButton>
            <ActionButton
              data-element-id="user-panel-clear-data-cancel-button"
              onClick={() => {
                setIsOpen(false);
              }}
              type="submit"
              gap="2"
              padding="compact"
            >
              <span>
                <Trans id="15ZLRx" /* Keep the data */ />
              </span>
            </ActionButton>
          </CenteredRow>
        </AppDialog>
        <AppDialog
          data-element-id="user-panel-org-login-dialog"
          open={isOrganizationLoginOpen}
          setOpen={setIsOrganizationLoginOpen}
          showCloseButton={false}
        >
          <DialogHeading scale="lg" mb="4">
            <Trans
              id="BmQS0i"
              /* Login to {workspaceName} */ values={{
                workspaceName: name,
              }}
            />
          </DialogHeading>
          <OrganizationLogin
            hostConfig={hostConfig}
            onLoggedIn={() => {
              window.location.reload();
            }}
          />
        </AppDialog>
      </div>
    );
  }
  return null;
}
