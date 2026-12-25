import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../../shared/icons/MoreVerticalIcon.jsx";
import { SignOutIcon } from "./AccountIconsAndCards.jsx";
import { KeyVerticalIcon } from "../../i18n/AccountLocaleAndAuthIcons.jsx";
import { RefreshIcon } from "../../services/storage/ChatStorage.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { registerPasskey } from "./registerPasskey.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";
import { MenuItem } from "@headlessui/react";
import { useCallback, useEffect, useState } from "react";
import { CloudSubscription } from "./CloudSubscription.jsx";
import { CloudSyncStripeSubscriptionItem } from "./CloudSyncStripeSubscriptionItem.jsx";
import { SettingsSyncOptionCheckbox } from "./SettingsSyncOptionCheckbox.jsx";
import { CloudStorageTitleButton } from "./CloudStorageTitleButton.jsx";
import { DeleteCloudSyncAccountDialog } from "./DeleteCloudSyncAccountDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RedSmallBlock } from "../../shared/ui/common/RedSmallBlock.jsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { AnchoredMenuPanel } from "../../shared/ui/menus/AnchoredMenuPanel.jsx";
import { DangerMenuItem } from "../../shared/ui/buttons/DangerMenuItem.jsx";
import { MistPanel } from "../../shared/ui/layout/MistPanel.jsx";
import { SmallTrashIcon } from "../../shared/ui/icons/SmallTrashIcon.jsx";
import { SyncMenuButton } from "../../shared/ui/buttons/SyncMenuButton.jsx";
import {
  AccountDetailsChevron,
  AccountLoadingRow,
  AccountUserIcon,
  SettingsCloudAccountMenu,
  SettingsCloudAccountSyncButtonFrame,
  ShowInactiveSubscriptionsSummary,
} from "./SettingsCloudAccountSyncButtonElements.jsx";

export function SettingsCloudAccountSyncButton({
  cloudUser,
  showSyncSettings,
  allowCloudSubscription,
}) {
  const { i18n } = useLingui();
  const { sync, syncLoading } = useSession();
  const {
    stripeSubscriptions,
    paddleSubscriptions,
    loaded,
    loading,
    error,
    refresh,
  } = (({ enabled = true } = {}) => {
    const [subscriptions, setSubscriptions] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const refresh = useCallback(async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (response.status >= 400) {
          const responseData = await response.json();
          setError(
            handleI18nMessage({
              i18n: CoreI18n,
              message: responseData.userMessage,
            }) ||
              CoreI18n._({
                id: "fWsBTs" /* Something went wrong. Please try again. */,
              }),
          );
          return;
        }
        if (!response.ok) {
          setError(
            CoreI18n._({
              id: "fWsBTs" /* Something went wrong. Please try again. */,
            }),
          );
          return;
        }
        setSubscriptions(await response.json());
      } catch (error) {
        console.error("failed to load cloud subscriptions", error);
        setError(
          CoreI18n._({
            id: "fWsBTs" /* Something went wrong. Please try again. */,
          }),
        );
      } finally {
        setLoading(false);
      }
    }, []);
    useEffect(() => {
      if (enabled) {
        refresh();
      }
    }, [enabled, refresh]);
    return {
      stripeSubscriptions: subscriptions?.stripeSubscriptions || [],
      paddleSubscriptions: subscriptions?.paddleSubscriptions || [],
      loaded: !!subscriptions,
      loading,
      error,
      refresh,
    };
  })();
  const [isDisabled, setIsDisabled] = useState(false);
  const [
    isDeleteCloudSyncAccountDialogOpen,
    setIsDeleteCloudSyncAccountDialogOpen,
  ] = useState(false);
  const filtered = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status === "active" &&
      !stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredStripeSubscriptions = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status !== "active" ||
      stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredPaddleSubscriptions = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status === "active" &&
      paddleSubscription.scheduledChange?.action !== "cancel",
  );
  const _ = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status !== "active" ||
      paddleSubscription.scheduledChange?.action === "cancel",
  );
  const isMissing = cloudUser && !cloudUser.orgID;
  const matches = filteredPaddleSubscriptions.length > 0;
  const items = matches ? stripeSubscriptions : filteredStripeSubscriptions;
  const handleClick = async () => {
    try {
      setIsDisabled(true);
      await registerPasskey();
      setIsDisabled(false);
      toast.success(
        CoreI18n._({
          id: "6S1Z-G" /* Passkey created successfully. */,
        }),
      );
    } catch (error) {
      console.log("error", error);
      toast.error(
        handleI18nMessage({
          i18n,
          message: error.message,
        }) ||
          CoreI18n._({
            id: "a5ufwY" /* Failed to create passkey. */,
          }),
      );
      setIsDisabled(false);
    }
  };
  const handleClick2 = async () => {
    if (
      window.confirm(
        CoreI18n._({
          id: "vexTdH" /* Are you sure you want to log out from all other sessions on all devices? This will also de... */,
        }),
      )
    ) {
      console.log("Logging out from all other devices");
      try {
        setIsDisabled(true);
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/account/revoke-other-sessions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) {
          toast.error(
            CoreI18n._({
              id: "64HoIg" /* Failed to log out from other devices. */,
            }),
          );
          setIsDisabled(false);
          return;
        }
        const newToken = (await response.json()).newToken;
        if (newToken) {
          Cookies.set("typingmindcloud_token", newToken, {
            expires: 180,
            sameSite: "lax",
            secure: true,
          });
        }
        setIsDisabled(false);
        toast.success(
          CoreI18n._({
            id: "0rQZyt" /* Logged out from all other devices. */,
          }),
        );
      } catch (error) {
        console.error("revoke sessions failed", error);
        toast.error(
          CoreI18n._({
            id: "64HoIg" /* Failed to log out from other devices. */,
          }),
        );
        setIsDisabled(false);
        captureException(error);
      }
    }
  };
  return (
    <Stack space="5">
      <MistPanel>
        <SplitRow gap="2">
          <Paragraph leading="none" scale="base" weight="medium">
            <Trans id="AeXO77" /* Account */ />
          </Paragraph>
          <SettingsCloudAccountSyncButtonFrame
            data-element-id="settings-cloud-account-sync-button"
            type="button"
            onClick={() => {
              sync();
              refresh();
            }}
            disabled={syncLoading || loading}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "lCF0wC" /* Refresh */,
            })}
            data-tooltip-place="top"
          >
            <RefreshIcon
              className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`}
            />
          </SettingsCloudAccountSyncButtonFrame>
        </SplitRow>
        <Row textAlign="start" gap="2" fitWidth>
          <AccountUserIcon />
          <Text flex column grow>
            <Text tone="strong" breakAll>
              {cloudUser?.email || cloudUser?.externalUserID}
            </Text>
          </Text>
          <Dropdown position="relative">
            <SettingsCloudAccountMenu
              data-element-id="settings-cloud-account-menu-button"
              disabled={isDisabled}
            >
              <MoreVerticalIcon className="w-3.5 h-3.5" />
            </SettingsCloudAccountMenu>
            <AnchoredMenuPanel
              data-element-id="settings-cloud-account-menu"
              anchor="bottom end"
              className="max-w-[200px] sm:min-w-[200px]"
            >
              <MenuItem>
                <SyncMenuButton
                  data-element-id="settings-cloud-account-add-passkey-menu-item"
                  onClick={handleClick}
                  disabled={isDisabled}
                >
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <KeyVerticalIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="9iRvvH" /* Add new Passkey */ />
                </SyncMenuButton>
              </MenuItem>
              <MenuItem>
                <DangerMenuItem
                  data-element-id="settings-cloud-account-logout-others-menu-item"
                  onClick={handleClick2}
                  disabled={isDisabled}
                >
                  {isDisabled ? (
                    <LoadingSpinner />
                  ) : (
                    <SignOutIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="8EbbNt" /* Log out of other sessions */ />
                </DangerMenuItem>
              </MenuItem>
              {isMissing ? (
                <MenuItem>
                  <DangerMenuItem
                    data-element-id="settings-cloud-account-delete-menu-item"
                    onClick={() => setIsDeleteCloudSyncAccountDialogOpen(true)}
                    disabled={isDisabled}
                  >
                    <SmallTrashIcon />
                    <Trans id="ZDGm40" /* Delete account */ />
                  </DangerMenuItem>
                </MenuItem>
              ) : null}
            </AnchoredMenuPanel>
          </Dropdown>
        </Row>
        {loading && !loaded ? (
          <AccountLoadingRow>
            <LoadingSpinner />
          </AccountLoadingRow>
        ) : error ? (
          <RedSmallBlock>{error}</RedSmallBlock>
        ) : stripeSubscriptions.length || paddleSubscriptions.length ? (
          <Stack space="5">
            {filteredPaddleSubscriptions.map((subscription, index) => (
              <CloudSubscription
                subscription={subscription}
                key={`paddle-${index}`}
              />
            ))}
            {(matches ? [] : filtered).map((subscription) => (
              <CloudSyncStripeSubscriptionItem
                subscription={subscription}
                key={subscription.id}
              />
            ))}
            {items.length + _.length > 0 ? (
              <DisclosureGroup>
                <ShowInactiveSubscriptionsSummary>
                  <AccountDetailsChevron />
                  <Trans id="WaWtCC" /* Show inactive subscriptions */ />
                </ShowInactiveSubscriptionsSummary>
                <Stack mt="3" space="5">
                  {_.map((subscription, index) => (
                    <CloudSubscription
                      subscription={subscription}
                      key={`paddle-inactive-${index}`}
                    />
                  ))}
                  {items.map((subscription) => (
                    <CloudSyncStripeSubscriptionItem
                      subscription={subscription}
                      key={subscription.id}
                    />
                  ))}
                </Stack>
              </DisclosureGroup>
            ) : null}
          </Stack>
        ) : null}
      </MistPanel>
      {showSyncSettings ? <SettingsSyncOptionCheckbox /> : null}
      {allowCloudSubscription ? <CloudStorageTitleButton /> : null}
      {isMissing ? (
        <DeleteCloudSyncAccountDialog
          open={isDeleteCloudSyncAccountDialogOpen}
          setOpen={setIsDeleteCloudSyncAccountDialogOpen}
          cloudUser={cloudUser}
        />
      ) : null}
    </Stack>
  );
}
