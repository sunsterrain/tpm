import { CloudAccountMenu } from "./CloudAccountMenu.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { registerPasskey } from "./registerPasskey.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";

import { useCallback, useEffect, useState } from "react";
import { CloudSubscription } from "./CloudSubscription.jsx";
import { StripeSubscriptionCard } from "./StripeSubscriptionCard.jsx";
import { SyncOptions } from "./SyncOptions.jsx";
import { CloudStoragePlans } from "./CloudStoragePlans.jsx";
import { DeleteCloudSyncAccountDialog } from "./DeleteCloudSyncAccountDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.jsx";

import { MistPanel } from "./ui/MistPanel.jsx";

import {
  AccountDetailsChevron,
  AccountLoadingRow,
  CloudAccountSettingsFrame,
  ShowInactiveSubscriptionsSummary,
} from "./CloudAccountSettingsElements.jsx";

function useCloudSubscriptions({ enabled = true } = {}) {
  const [subscriptions, setSubscriptions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(resolveApiOrigin() + "/api/cloud/subscriptions", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
      });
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
}

function SubscriptionsPanelContent({
  loading,
  loaded,
  error,
  stripeSubscriptions,
  paddleSubscriptions,
  filteredPaddleSubscriptions,
  hasPaddleSubscriptions,
  matchingStripeSubscriptions,
  items,
  activePaddleSubscriptions,
}) {
  if (loading && !loaded)
    return (
      <AccountLoadingRow>
        <LoadingSpinner />
      </AccountLoadingRow>
    );
  if (error)
    return (
      <Text as="div" scale="sm" tone="error">
        {error}
      </Text>
    );
  if (stripeSubscriptions.length || paddleSubscriptions.length)
    return (
      <Stack space="5">
        {filteredPaddleSubscriptions.map((subscription, index) => (
          <CloudSubscription subscription={subscription} key={`paddle-${index}`} />
        ))}
        {(hasPaddleSubscriptions ? [] : matchingStripeSubscriptions).map((subscription) => (
          <StripeSubscriptionCard subscription={subscription} key={subscription.id} />
        ))}
        {items.length + activePaddleSubscriptions.length > 0 ? (
          <DisclosureGroup>
            <ShowInactiveSubscriptionsSummary>
              <AccountDetailsChevron />
              <Trans id="WaWtCC" /* Show inactive subscriptions */ />
            </ShowInactiveSubscriptionsSummary>
            <Stack mt="3" space="5">
              {activePaddleSubscriptions.map((subscription, index) => (
                <CloudSubscription subscription={subscription} key={`paddle-inactive-${index}`} />
              ))}
              {items.map((subscription) => (
                <StripeSubscriptionCard subscription={subscription} key={subscription.id} />
              ))}
            </Stack>
          </DisclosureGroup>
        ) : null}
      </Stack>
    );
  return null;
}

export function CloudAccountSettings({ cloudUser, showSyncSettings, allowCloudSubscription }) {
  const { i18n } = useLingui();
  const { sync, syncLoading } = useSession();
  const { stripeSubscriptions, paddleSubscriptions, loaded, loading, error, refresh } =
    useCloudSubscriptions();
  const [isBusy, setIsBusy] = useState(false);
  const [isDeleteCloudSyncAccountDialogOpen, setIsDeleteCloudSyncAccountDialogOpen] =
    useState(false);
  const matchingStripeSubscriptions = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status === "active" &&
      !stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredStripeSubscriptions = stripeSubscriptions.filter(
    (stripeSubscription) =>
      stripeSubscription.data?.status !== "active" || stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredPaddleSubscriptions = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status === "active" &&
      paddleSubscription.scheduledChange?.action !== "cancel",
  );
  const activePaddleSubscriptions = paddleSubscriptions.filter(
    (paddleSubscription) =>
      paddleSubscription.status !== "active" ||
      paddleSubscription.scheduledChange?.action === "cancel",
  );
  const isMissing = cloudUser && !cloudUser.orgID;
  const hasPaddleSubscriptions = filteredPaddleSubscriptions.length > 0;
  const visibleSubscriptions = hasPaddleSubscriptions
    ? stripeSubscriptions
    : filteredStripeSubscriptions;
  const addPasskey = async () => {
    try {
      setIsBusy(true);
      await registerPasskey();
      setIsBusy(false);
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
      setIsBusy(false);
    }
  };
  const logOutOtherSessions = async () => {
    if (
      window.confirm(
        CoreI18n._({
          id: "vexTdH" /* Are you sure you want to log out from all other sessions on all devices? This will also de... */,
        }),
      )
    ) {
      console.log("Logging out from all other devices");
      try {
        setIsBusy(true);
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
          setIsBusy(false);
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
        setIsBusy(false);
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
        setIsBusy(false);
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
          <CloudAccountSettingsFrame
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
            <RefreshIcon className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`} />
          </CloudAccountSettingsFrame>
        </SplitRow>
        <CloudAccountMenu
          cloudUser={cloudUser}
          isBusy={isBusy}
          addPasskey={addPasskey}
          logOutOtherSessions={logOutOtherSessions}
          isMissing={isMissing}
          setIsDeleteCloudSyncAccountDialogOpen={setIsDeleteCloudSyncAccountDialogOpen}
        />
        <SubscriptionsPanelContent
          loading={loading}
          loaded={loaded}
          error={error}
          stripeSubscriptions={stripeSubscriptions}
          paddleSubscriptions={paddleSubscriptions}
          filteredPaddleSubscriptions={filteredPaddleSubscriptions}
          hasPaddleSubscriptions={hasPaddleSubscriptions}
          matchingStripeSubscriptions={matchingStripeSubscriptions}
          items={visibleSubscriptions}
          activePaddleSubscriptions={activePaddleSubscriptions}
        />
      </MistPanel>
      {showSyncSettings ? <SyncOptions /> : null}
      {allowCloudSubscription ? <CloudStoragePlans /> : null}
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
