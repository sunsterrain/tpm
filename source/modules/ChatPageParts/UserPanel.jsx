import { CloudFilledIcon } from "../icons/CloudFilledIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  UserView,
  WorkspaceQuickSyncButtonView,
  SyncStatusIndicator,
  AdminSupportButtonView,
  SendFeedbackButtonView,
  DarkModeButtonView,
} from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { InstallDesktopIcon } from "../Dialog.jsx";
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
import * as React from "react";
import { UserProfileImageView } from "./UserProfileImageView.jsx";
import { LicenseUserUpgradeButtonView } from "./LicenseUserUpgradeButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LanguageButtonView } from "./LanguageButtonView.jsx";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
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
  let { showLicenseKeyButton, showAPIKeysButton } =
      getApiKeyButtonVisibility(hostConfig),
    [isOpen, setIsOpen] = React.useState(false),
    {
      user,
      loadUser,
      logout,
      cloudTokenPayload,
      logoutCloudSyncOnly,
      clearAllLocalData,
    } = useHostedUser(),
    [isOpen2, setIsOpen2] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    managed = hostConfig?.managed && !hostConfig.allowGuests,
    _ =
      !user ||
      (user?.externalUserID === "anonymous" &&
        hostConfig?.publicModeAllowLogin),
    isMissing = !managed || cloudTokenPayload?.user,
    user2 = user || hostConfig?.currentUser,
    value = React.useMemo(
      () => !!cloudTokenPayload?.user || (!!user2 && !hostConfig.allowGuests),
      [cloudTokenPayload, user2, hostConfig],
    );
  MountEffectHook(() => {
    managed && loadUser();
  });
  let handleConfirmed = async () => {
      setFlag(true);
      logoutCloudSyncOnly();
      user2 ? logout() : setIsOpen(true);
    },
    name = hostConfig?.name;
  return hostConfig ? (
    <div>
      <Stack padding="4">
        <Stack layout="row" align="center" justify="between" gap="4">
          <Stack layout="row" align="center" justify="start" gap="4">
            <Button
              data-element-id="user-panel-avatar-button"
              rounded="xl"
              layout="inlineCenter"
              gap="1.5"
              padding="icon"
              box="square"
              cursor="default"
              className="h-11 md:h-14 px-0.5 md:py-2 flex-col bg-white/20 focus:outline-0"
            >
              <UserProfileImageView />
              <Text srOnly>
                <Trans id="7PzzBU" />
              </Text>
            </Button>
            {managed ? (
              <UserView user={user2} />
            ) : (
              <LicenseUserUpgradeButtonView
                licensePayload={licensePayload}
                cloudTokenPayload={cloudTokenPayload}
                onUpgradeClick={() => setOpenBuy(true)}
              />
            )}
          </Stack>
          {value ? (
            flag ? (
              <span className="text-white/50">
                <LoadingSpinner />
              </span>
            ) : (
              <ConfirmationButton
                data-element-id="user-panel-logout-button"
                className="cursor-default text-red-400"
                onConfirmed={handleConfirmed}
              >
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "nOhz3x",
                  })}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition hover:text-red-500 text-white/50 cursor-default"
                >
                  <SignInIcon className="w-5 h-5 -ms-1" />
                </span>
              </ConfirmationButton>
            )
          ) : null}
        </Stack>
        <Stack space="2" mt="4">
          {managed ? (
            user2 ? (
              <Button
                data-element-id="user-panel-account-button"
                onClick={() => setOpenAccountPopup("profile")}
                variant="glass"
                rounded="md"
                layout="rowBetween"
                gap="2"
                fullWidth
                transition="colors"
                padding="md"
                align="start"
                cursor="default"
              >
                <Text layout="rowStart" gap="2">
                  <UserOutlineIcon className="h-4 w-4 text-gray-300" />
                  <span>
                    <Trans id="AeXO77" />
                  </span>
                </Text>
              </Button>
            ) : _ ? (
              <Button
                data-element-id="user-panel-org-login-button"
                onClick={() => setIsOpen2(true)}
                variant="glass"
                rounded="md"
                layout="rowBetween"
                gap="2"
                fullWidth
                transition="colors"
                padding="md"
                align="start"
                cursor="default"
              >
                <Text layout="rowStart" gap="2">
                  <span>→</span>
                  <span>
                    <Trans
                      id="BmQS0i"
                      values={{
                        workspaceName: name,
                      }}
                    />
                  </span>
                </Text>
              </Button>
            ) : null
          ) : null}
          {isMissing ? (
            cloudTokenPayload?.user ? (
              <Stack
                fullWidth
                className="text-white/80"
                rounded="md"
                extraClassName="bg-white/10"
                layout="row"
                align="center"
                justify="between"
                gap="0"
              >
                <Button
                  data-element-id="user-panel-backup-sync-button"
                  onClick={() => setOpenBackupSync(true)}
                  cursor="default"
                  padding="md"
                  grow
                  align="start"
                  className="hover:bg-white/20"
                  transition="colors"
                  rounded="md"
                  layout="rowStart"
                  gap="2"
                >
                  <CloudFilledIcon className="h-4 w-4 text-blue-500" />
                  <span>
                    <Trans id="l51yT8" />
                  </span>
                </Button>
                <Text layout="row" gap="1" className="w-10 h-8 justify-center">
                  <WorkspaceQuickSyncButtonView />
                  <SyncStatusIndicator />
                </Text>
              </Stack>
            ) : (
              <Button
                data-element-id="user-panel-cloud-login-button"
                onClick={() => setOpenCloudLoginPopup(true)}
                variant="glass"
                rounded="md"
                layout="rowBetween"
                gap="2"
                fullWidth
                transition="colors"
                padding="md"
                align="start"
                cursor="default"
              >
                <Text layout="rowStart" gap="2">
                  <CloudFilledIcon className="h-4 w-4 text-blue-500" />
                  <span>
                    <Trans id="5z2_lU" />
                  </span>
                </Text>
                <SyncStatusIndicator />
              </Button>
            )
          ) : null}
          {showLicenseKeyButton || showAPIKeysButton ? (
            <Stack layout="row" align="center" justify="center" gap="2">
              {showLicenseKeyButton ? (
                <Button
                  data-element-id="user-panel-license-key-button"
                  onClick={() => setOpenBuy(true)}
                  variant="glass"
                  rounded="md"
                  layout="rowStart"
                  gap="2"
                  fullWidth
                  transition="colors"
                  padding="md"
                  align="start"
                  cursor="default"
                >
                  <UnlockIcon className="h-4 w-4 text-orange-500" />
                  <span>
                    <Trans id="4o_F78" />
                  </span>
                </Button>
              ) : null}
              {showAPIKeysButton ? (
                <Button
                  data-element-id="user-panel-api-keys-button"
                  onClick={() => setOpenAPIKeysPopup(true)}
                  variant="glass"
                  rounded="md"
                  layout="rowStart"
                  gap="2"
                  fullWidth
                  transition="colors"
                  padding="md"
                  align="start"
                  cursor="default"
                >
                  <KeyIcon className="h-4 w-4 text-yellow-500" />
                  <span>
                    <Trans id="FfSJ1Y" />
                  </span>
                </Button>
              ) : null}
            </Stack>
          ) : null}
          {hostConfig.hosted || hostConfig.managed ? null : (
            <Stack layout="row" align="center" gap="2">
              <Button
                data-element-id="user-panel-support-button"
                onClick={() => setOpenSupportPopup(true)}
                variant="glass"
                rounded="md"
                layout="rowStart"
                gap="2"
                fullWidth
                transition="colors"
                padding="md"
                align="start"
                cursor="default"
              >
                <InfoCircleIcon className="h-4 w-4 text-gray-300 shrink-0" />
                <span>
                  {licensePayload?.payload?.plan ? (
                    <Trans id="UyvU3-" />
                  ) : (
                    <Trans id="kYLxGT" />
                  )}
                </span>
              </Button>
              {licensePayload?.payload?.plan && (
                <a
                  data-element-id="user-panel-apps-link"
                  href="/apps"
                  target="_blank"
                  className="cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"
                >
                  <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
                  <Trans id="n4vt3Q" />
                </a>
              )}
            </Stack>
          )}
          {hostConfig.hosted || hostConfig.managed ? null : (
            <Stack layout="row" align="center" gap="2">
              <a
                data-element-id="user-panel-teams-link"
                href="https://custom.typingmind.com?utm_source=tm_for_team"
                target="_blank"
                className="cursor-default px-4 py-2 w-full text-white/80 rounded-md text-start hover:bg-white/20 transition-colors bg-white/10 flex items-center justify-start gap-2"
              >
                <img src="/logo.png" className="h-4 w-4 rounded-sm" />
                <span>
                  <Trans id="qKkQ0P" />
                </span>
              </a>
            </Stack>
          )}
          {hostConfig.hosted ? (
            hostConfig?.links?.supportIframeURL ? (
              <AdminSupportButtonView
                link={hostConfig?.links?.supportIframeURL}
              />
            ) : hostConfig?.links?.feedback ? (
              <SendFeedbackButtonView link={hostConfig?.links?.feedback} />
            ) : null
          ) : null}
        </Stack>
      </Stack>
      <hr className="border-white/20" />
      <Stack padding="4">
        <Stack layout="row" align="center" justify="between" gap="2">
          <div className="text-[11px] leading-4">
            <Stack className="text-white/50" weight="normal" textAlign="start">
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
                <ReactJsxRuntime.Fragment>
                  {" | "}
                  <TextLink
                    data-element-id="user-panel-contact-link"
                    variant="hoverUnderline"
                    className="font-normal"
                    href="/contact"
                    target="_blank"
                  >
                    <Trans id="jfC_xh" />
                  </TextLink>
                </ReactJsxRuntime.Fragment>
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
                  <Trans id="rjGI_Q" />
                </TextLink>
                {" | "}
                <TextLink
                  data-element-id="user-panel-terms-link"
                  variant="hoverUnderline"
                  href={hostConfig?.links?.terms || "#"}
                  target="_blank"
                >
                  <Trans id="4Y5H-g" />
                </TextLink>
                {hostConfig?.links?.faqs ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-faqs-link"
                      variant="hoverUnderline"
                      href={hostConfig?.links?.faqs || "#"}
                      target="_blank"
                    >
                      <Trans id="aJ4pMe" />
                    </TextLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.docs ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-docs-link"
                      variant="hoverUnderline"
                      href={hostConfig?.links?.docs || "#"}
                      target="_blank"
                    >
                      <Trans id="TbjyhA" />
                    </TextLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.contact ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-contact-link"
                      variant="hoverUnderline"
                      href={hostConfig?.links?.contact || "#"}
                      target="_blank"
                    >
                      <Trans id="jfC_xh" />
                    </TextLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.about ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <TextLink
                      data-element-id="user-panel-about-link"
                      variant="hoverUnderline"
                      href={hostConfig?.links?.about || "#"}
                      target="_blank"
                    >
                      <Trans id="uyJsf6" />
                    </TextLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig.managed ? (
                  hostConfig?.links?.admin === false ? null : (
                    <ReactJsxRuntime.Fragment>
                      {" | "}
                      <TextLink
                        data-element-id="user-panel-admin-link"
                        variant="hoverUnderline"
                        href="/admin"
                        target="_blank"
                      >
                        <Trans id="U3pytU" />
                      </TextLink>
                    </ReactJsxRuntime.Fragment>
                  )
                ) : null}
              </div>
            ) : (
              <Stack
                className="text-white/50"
                textAlign="start"
                weight="normal"
              >
                <TextLink
                  data-element-id="user-panel-privacy-link"
                  variant="hoverUnderline"
                  href="/privacy"
                  target="_blank"
                >
                  <Trans id="rjGI_Q" />
                </TextLink>
                {" | "}
                <TextLink
                  data-element-id="user-panel-terms-link"
                  variant="hoverUnderline"
                  href="/terms"
                  target="_blank"
                >
                  <Trans id="4Y5H-g" />
                </TextLink>
                {" | "}
                <TextLink
                  data-element-id="user-panel-faqs-link"
                  variant="hoverUnderline"
                  href="/faqs"
                  target="_blank"
                >
                  <Trans id="aJ4pMe" />
                </TextLink>
                {" | "}
                <TextLink
                  data-element-id="user-panel-docs-link"
                  variant="hoverUnderline"
                  href="https://docs.typingmind.com"
                  target="_blank"
                >
                  <Trans id="TbjyhA" />
                </TextLink>
              </Stack>
            )}
          </div>
          <Stack layout="row" align="center" justify="center" gap="2">
            {isChatFeatureEnabled(
              "changeUILanguage",
              hostConfig.chatFeatures,
            ) ? (
              <LanguageButtonView />
            ) : null}
            <DarkModeButtonView />
          </Stack>
        </Stack>
      </Stack>
      <AppDialog
        data-element-id="user-panel-clear-data-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
      >
        <Stack textSize="xl" weight="bold" mb="4">
          <Trans id="KTs2EY" />
        </Stack>
        <Stack my="4">
          <Trans id="LjgHYd" />
        </Stack>
        <Stack layout="row" align="center" justify="center" gap="2" wrapItems>
          <Button
            data-element-id="user-panel-clear-data-confirm-button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            type="submit"
            variant="danger"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
          >
            <span>
              <Trans id="DmiLNr" />
            </span>
          </Button>
          <Button
            data-element-id="user-panel-clear-data-cancel-button"
            onClick={() => {
              setIsOpen(false);
            }}
            type="submit"
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
          >
            <span>
              <Trans id="15ZLRx" />
            </span>
          </Button>
        </Stack>
      </AppDialog>
      <AppDialog
        data-element-id="user-panel-org-login-dialog"
        open={isOpen2}
        setOpen={setIsOpen2}
        showCloseButton={false}
      >
        <Text as="h2" scale="lg" layout="center" mb="4" weight="semibold">
          <Trans
            id="BmQS0i"
            values={{
              workspaceName: name,
            }}
          />
        </Text>
        <OrganizationLogin
          hostConfig={hostConfig}
          onLoggedIn={() => {
            window.location.reload();
          }}
        />
      </AppDialog>
    </div>
  ) : null;
}
