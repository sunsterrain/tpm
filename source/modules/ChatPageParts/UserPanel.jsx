import { CloudFilledIcon } from "../icons/CloudFilledIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import {
  UserSummary,
  WorkspaceQuickSyncButton,
  SyncStatusIndicator,
  AdminSupportButton,
  SendFeedbackButton,
  DarkModeButton,
} from "../ChatPage.jsx";
import { AppDialog, InstallDesktopIcon } from "../Dialog.jsx";
import { InfoCircleIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { KeyIcon } from "../Account.jsx";
import { UnlockIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { SignInIcon } from "../icons/ReactIconsStrokePack.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import {
  getApiKeyButtonVisibility,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { UserProfileImage } from "./UserProfileImage.jsx";
import { LicenseUserUpgradeButton } from "./LicenseUserUpgradeButton.jsx";
import { LanguageButton } from "./LanguageButton.jsx";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { GlassMenuButton } from "../components/ui/GlassMenuButton.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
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
  const [isOpen2, setIsOpen2] = useState(false);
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
              <IconButton
                data-element-id="user-panel-avatar-button"
                rounded="xl"
                layout="inlineCenter"
                gap="1.5"
                padding="icon"
                box="square"
                cursor="default"
                fill="whiteGlassStrong"
                h="11"
                noOutline
                className="md:h-14 px-0.5 md:py-2 flex-col"
              >
                <UserProfileImage />
                <ScreenReaderText>
                  <Trans id="7PzzBU" /* User */ />
                </ScreenReaderText>
              </IconButton>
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
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "nOhz3x" /* Logout */,
                    })}
                    layout="row"
                    box="10"
                    tone="whiteFaint"
                    rounded="full"
                    transition="some"
                    justify="center"
                    cursor="default"
                    hoverFill="whiteGlassPlain"
                    className="hover:text-red-500"
                  >
                    <SignInIcon className="w-5 h-5 -ms-1" />
                  </Text>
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
                  onClick={() => setIsOpen2(true)}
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
                <SplitRow
                  fullWidth
                  tone="whiteSoft"
                  rounded="md"
                  extraClassName="bg-white/10"
                  gap="0"
                >
                  <Button
                    data-element-id="user-panel-backup-sync-button"
                    onClick={() => setOpenBackupSync(true)}
                    cursor="default"
                    padding="md"
                    grow
                    align="start"
                    hoverFill="white"
                    transition="colors"
                    rounded="md"
                    layout="rowStart"
                    gap="2"
                  >
                    <CloudFilledIcon className="h-4 w-4 text-blue-500" />
                    <span>
                      <Trans id="l51yT8" /* Manage Cloud Sync */ />
                    </span>
                  </Button>
                  <InlineRow gap="1" h="8" w="10" justify="center">
                    <WorkspaceQuickSyncButton />
                    <SyncStatusIndicator />
                  </InlineRow>
                </SplitRow>
              ) : (
                <GlassMenuButton
                  data-element-id="user-panel-cloud-login-button"
                  onClick={() => setOpenCloudLoginPopup(true)}
                  layout="rowBetween"
                  gap="2"
                >
                  <Text layout="rowStart" gap="2">
                    <CloudFilledIcon className="h-4 w-4 text-blue-500" />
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
                  <Anchor
                    data-element-id="user-panel-apps-link"
                    href="/apps"
                    target="_blank"
                    layout="rowStart"
                    tone="whiteSoft"
                    gap="2"
                    rounded="md"
                    px="4"
                    py="2"
                    fullWidth
                    fill="whiteGlass"
                    transition="colors"
                    align="start"
                    cursor="default"
                    hoverFill="whiteGlassPlain"
                  >
                    <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
                    <Trans id="n4vt3Q" /* Download app */ />
                  </Anchor>
                )}
              </Row>
            )}
            {hostConfig.hosted || hostConfig.managed ? null : (
              <Row gap="2">
                <Anchor
                  data-element-id="user-panel-teams-link"
                  href="https://custom.typingmind.com?utm_source=tm_for_team"
                  target="_blank"
                  layout="rowStart"
                  tone="whiteSoft"
                  gap="2"
                  rounded="md"
                  px="4"
                  py="2"
                  fullWidth
                  fill="whiteGlass"
                  transition="colors"
                  align="start"
                  cursor="default"
                  hoverFill="whiteGlassPlain"
                >
                  <img src="/logo.png" className="h-4 w-4 rounded-sm" />
                  <span>
                    <Trans id="qKkQ0P" /* TypingMind for Teams */ />
                  </span>
                </Anchor>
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
          open={isOpen2}
          setOpen={setIsOpen2}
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
