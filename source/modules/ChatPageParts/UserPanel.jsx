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
import { UserPanelAvatarButton } from "../components/buttons/UserPanelAvatarButton.jsx";
import { ScreenReaderOnly } from "../components/text/Text.jsx";
import { UserPanelAccountButton } from "../components/buttons/UserPanelAccountButton.jsx";
import { UserPanelOrgLoginButton } from "../components/buttons/UserPanelOrgLoginButton.jsx";
import { UserPanelBackupSyncButton } from "../components/buttons/UserPanelBackupSyncButton.jsx";
import { UserPanelCloudLoginButton } from "../components/buttons/UserPanelCloudLoginButton.jsx";
import { Row2, RowBetween2, RowCentered2 } from "../components/layout/Row.jsx";
import { SidebarMenuButton } from "../components/buttons/MenuButtons.jsx";
import { UserPanelAppsLink } from "../components/links/UserPanelAppsLink.jsx";
import { UserPanelTeamsLink } from "../components/links/UserPanelTeamsLink.jsx";
import { UserPanelContactLink } from "../components/links/UserPanelContactLink.jsx";
import { UnderlineLink } from "../components/links/Links.jsx";
import { UserPanelClearDataConfirmButton } from "../components/buttons/UserPanelClearDataConfirmButton.jsx";
import { PrimaryButtonSmall } from "../components/buttons/PrimaryButtons.jsx";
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
      <div className="p-4">
        <div className="flex items-center justify-between gap-4 ">
          <div className="flex items-center justify-start gap-4">
            <UserPanelAvatarButton>
              <UserProfileImageView />
              <ScreenReaderOnly>
                <Trans id="7PzzBU" />
              </ScreenReaderOnly>
            </UserPanelAvatarButton>
            {managed ? (
              <UserView user={user2} />
            ) : (
              <LicenseUserUpgradeButtonView
                licensePayload={licensePayload}
                cloudTokenPayload={cloudTokenPayload}
                onUpgradeClick={() => setOpenBuy(true)}
              />
            )}
          </div>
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
        </div>
        <div className="space-y-2 mt-4">
          {managed ? (
            user2 ? (
              <UserPanelAccountButton
                onClick={() => setOpenAccountPopup("profile")}
              >
                <span className="flex items-center justify-start gap-2">
                  <UserOutlineIcon className="h-4 w-4 text-gray-300" />
                  <span>
                    <Trans id="AeXO77" />
                  </span>
                </span>
              </UserPanelAccountButton>
            ) : _ ? (
              <UserPanelOrgLoginButton onClick={() => setIsOpen2(true)}>
                <span className="flex items-center justify-start gap-2">
                  <span>→</span>
                  <span>
                    <Trans
                      id="BmQS0i"
                      values={{
                        workspaceName: name,
                      }}
                    />
                  </span>
                </span>
              </UserPanelOrgLoginButton>
            ) : null
          ) : null}
          {isMissing ? (
            cloudTokenPayload?.user ? (
              <div className="w-full text-white/80 rounded-md bg-white/10 flex items-center justify-between gap-0">
                <UserPanelBackupSyncButton
                  onClick={() => setOpenBackupSync(true)}
                >
                  <CloudFilledIcon className="h-4 w-4 text-blue-500" />
                  <span>
                    <Trans id="l51yT8" />
                  </span>
                </UserPanelBackupSyncButton>
                <span className="flex items-center gap-1 w-10 h-8 justify-center">
                  <WorkspaceQuickSyncButtonView />
                  <SyncStatusIndicator />
                </span>
              </div>
            ) : (
              <UserPanelCloudLoginButton
                onClick={() => setOpenCloudLoginPopup(true)}
              >
                <span className="flex items-center justify-start gap-2">
                  <CloudFilledIcon className="h-4 w-4 text-blue-500" />
                  <span>
                    <Trans id="5z2_lU" />
                  </span>
                </span>
                <SyncStatusIndicator />
              </UserPanelCloudLoginButton>
            )
          ) : null}
          {showLicenseKeyButton || showAPIKeysButton ? (
            <RowCentered2>
              {showLicenseKeyButton ? (
                <SidebarMenuButton
                  data-element-id="user-panel-license-key-button"
                  onClick={() => setOpenBuy(true)}
                >
                  <UnlockIcon className="h-4 w-4 text-orange-500" />
                  <span>
                    <Trans id="4o_F78" />
                  </span>
                </SidebarMenuButton>
              ) : null}
              {showAPIKeysButton ? (
                <SidebarMenuButton
                  data-element-id="user-panel-api-keys-button"
                  onClick={() => setOpenAPIKeysPopup(true)}
                >
                  <KeyIcon className="h-4 w-4 text-yellow-500" />
                  <span>
                    <Trans id="FfSJ1Y" />
                  </span>
                </SidebarMenuButton>
              ) : null}
            </RowCentered2>
          ) : null}
          {hostConfig.hosted || hostConfig.managed ? null : (
            <Row2>
              <SidebarMenuButton
                data-element-id="user-panel-support-button"
                onClick={() => setOpenSupportPopup(true)}
              >
                <InfoCircleIcon className="h-4 w-4 text-gray-300 shrink-0" />
                <span>
                  {licensePayload?.payload?.plan ? (
                    <Trans id="UyvU3-" />
                  ) : (
                    <Trans id="kYLxGT" />
                  )}
                </span>
              </SidebarMenuButton>
              {licensePayload?.payload?.plan && (
                <UserPanelAppsLink href="/apps" target="_blank">
                  <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
                  <Trans id="n4vt3Q" />
                </UserPanelAppsLink>
              )}
            </Row2>
          )}
          {hostConfig.hosted || hostConfig.managed ? null : (
            <Row2>
              <UserPanelTeamsLink
                href="https://custom.typingmind.com?utm_source=tm_for_team"
                target="_blank"
              >
                <img src="/logo.png" className="h-4 w-4 rounded-sm" />
                <span>
                  <Trans id="qKkQ0P" />
                </span>
              </UserPanelTeamsLink>
            </Row2>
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
        </div>
      </div>
      <hr className="border-white/20" />
      <div className="p-4">
        <RowBetween2>
          <div className="text-[11px] leading-4">
            <div className="text-white/50 font-normal text-start">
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
                  <UserPanelContactLink href="/contact" target="_blank">
                    <Trans id="jfC_xh" />
                  </UserPanelContactLink>
                </ReactJsxRuntime.Fragment>
              )}
            </div>
            {hostConfig.hosted ? (
              <div className="text-white/50">
                <UnderlineLink
                  data-element-id="user-panel-privacy-link"
                  href={hostConfig?.links?.privacy || "#"}
                  target="_blank"
                >
                  <Trans id="rjGI_Q" />
                </UnderlineLink>
                {" | "}
                <UnderlineLink
                  data-element-id="user-panel-terms-link"
                  href={hostConfig?.links?.terms || "#"}
                  target="_blank"
                >
                  <Trans id="4Y5H-g" />
                </UnderlineLink>
                {hostConfig?.links?.faqs ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <UnderlineLink
                      data-element-id="user-panel-faqs-link"
                      href={hostConfig?.links?.faqs || "#"}
                      target="_blank"
                    >
                      <Trans id="aJ4pMe" />
                    </UnderlineLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.docs ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <UnderlineLink
                      data-element-id="user-panel-docs-link"
                      href={hostConfig?.links?.docs || "#"}
                      target="_blank"
                    >
                      <Trans id="TbjyhA" />
                    </UnderlineLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.contact ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <UnderlineLink
                      data-element-id="user-panel-contact-link"
                      href={hostConfig?.links?.contact || "#"}
                      target="_blank"
                    >
                      <Trans id="jfC_xh" />
                    </UnderlineLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig?.links?.about ? (
                  <ReactJsxRuntime.Fragment>
                    {" | "}
                    <UnderlineLink
                      data-element-id="user-panel-about-link"
                      href={hostConfig?.links?.about || "#"}
                      target="_blank"
                    >
                      <Trans id="uyJsf6" />
                    </UnderlineLink>
                  </ReactJsxRuntime.Fragment>
                ) : null}
                {hostConfig.managed ? (
                  hostConfig?.links?.admin === false ? null : (
                    <ReactJsxRuntime.Fragment>
                      {" | "}
                      <UnderlineLink
                        data-element-id="user-panel-admin-link"
                        href="/admin"
                        target="_blank"
                      >
                        <Trans id="U3pytU" />
                      </UnderlineLink>
                    </ReactJsxRuntime.Fragment>
                  )
                ) : null}
              </div>
            ) : (
              <div className="text-white/50 text-start font-normal">
                <UnderlineLink
                  data-element-id="user-panel-privacy-link"
                  href="/privacy"
                  target="_blank"
                >
                  <Trans id="rjGI_Q" />
                </UnderlineLink>
                {" | "}
                <UnderlineLink
                  data-element-id="user-panel-terms-link"
                  href="/terms"
                  target="_blank"
                >
                  <Trans id="4Y5H-g" />
                </UnderlineLink>
                {" | "}
                <UnderlineLink
                  data-element-id="user-panel-faqs-link"
                  href="/faqs"
                  target="_blank"
                >
                  <Trans id="aJ4pMe" />
                </UnderlineLink>
                {" | "}
                <UnderlineLink
                  data-element-id="user-panel-docs-link"
                  href="https://docs.typingmind.com"
                  target="_blank"
                >
                  <Trans id="TbjyhA" />
                </UnderlineLink>
              </div>
            )}
          </div>
          <RowCentered2>
            {isChatFeatureEnabled(
              "changeUILanguage",
              hostConfig.chatFeatures,
            ) ? (
              <LanguageButtonView />
            ) : null}
            <DarkModeButtonView />
          </RowCentered2>
        </RowBetween2>
      </div>
      <AppDialog
        data-element-id="user-panel-clear-data-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
      >
        <div className="text-xl font-bold mb-4">
          <Trans id="KTs2EY" />
        </div>
        <div className="my-4">
          <Trans id="LjgHYd" />
        </div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <UserPanelClearDataConfirmButton
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            type="submit"
          >
            <span>
              <Trans id="DmiLNr" />
            </span>
          </UserPanelClearDataConfirmButton>
          <PrimaryButtonSmall
            data-element-id="user-panel-clear-data-cancel-button"
            onClick={() => {
              setIsOpen(false);
            }}
            type="submit"
          >
            <span>
              <Trans id="15ZLRx" />
            </span>
          </PrimaryButtonSmall>
        </div>
      </AppDialog>
      <AppDialog
        data-element-id="user-panel-org-login-dialog"
        open={isOpen2}
        setOpen={setIsOpen2}
        showCloseButton={false}
      >
        <h2 className="text-lg text-center mb-4 font-semibold">
          <Trans
            id="BmQS0i"
            values={{
              workspaceName: name,
            }}
          />
        </h2>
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
