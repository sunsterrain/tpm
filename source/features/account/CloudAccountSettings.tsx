import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { CloudAccountMenu } from "./CloudAccountMenu.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { registerPasskey } from "./registerPasskey.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";

import { useCallback, useEffect, useState } from "react";
import { CloudSubscription } from "./CloudSubscription.tsx";
import { StripeSubscriptionCard } from "./StripeSubscriptionCard.tsx";
import { SyncOptions } from "./SyncOptions.tsx";
import { CloudStoragePlans } from "./CloudStoragePlans.tsx";
import { DeleteCloudSyncAccountDialog } from "./DeleteCloudSyncAccountDialog.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.tsx";

import { MistPanel } from "./ui/MistPanel.tsx";

import {
  AccountDetailsChevron,
  AccountLoadingRow,
  CloudAccountSettingsFrame,
  ShowInactiveSubscriptionsSummary,
} from "./CloudAccountSettingsElements.tsx";
import type { CloudUser } from "../../shared/types";

function useCloudSubscriptions({ enabled = true }: { enabled?: boolean } = {}) {
  const [subscriptions, setSubscriptions] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchAsCloudUser(resolveApiOrigin() + "/api/cloud/subscriptions");
      const responseError = await getResponseError({ i18n: CoreI18n, response });
      if (responseError) {
        setError(responseError);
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

interface SubscriptionsPanelContentProps {
  loading: boolean;
  loaded: boolean;
  error: string | null;
  stripeSubscriptions: any[];
  paddleSubscriptions: any[];
  filteredPaddleSubscriptions: any[];
  hasPaddleSubscriptions: boolean;
  matchingStripeSubscriptions: any;
  items: any[];
  activePaddleSubscriptions: any[];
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
}: SubscriptionsPanelContentProps) {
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
        {(hasPaddleSubscriptions ? [] : matchingStripeSubscriptions).map((subscription: any) => (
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

interface CloudAccountSettingsProps {
  cloudUser: CloudUser;
  showSyncSettings: boolean;
  allowCloudSubscription: boolean;
}

export function CloudAccountSettings({
  cloudUser,
  showSyncSettings,
  allowCloudSubscription,
}: CloudAccountSettingsProps) {
  const { i18n } = useLingui();
  const { sync, syncLoading } = useSession();
  const { stripeSubscriptions, paddleSubscriptions, loaded, loading, error, refresh } =
    useCloudSubscriptions();
  const [isBusy, setIsBusy] = useState(false);
  const [isDeleteCloudSyncAccountDialogOpen, setIsDeleteCloudSyncAccountDialogOpen] =
    useState(false);
  const matchingStripeSubscriptions = stripeSubscriptions.filter(
    (stripeSubscription: any) =>
      stripeSubscription.data?.status === "active" &&
      !stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredStripeSubscriptions = stripeSubscriptions.filter(
    (stripeSubscription: any) =>
      stripeSubscription.data?.status !== "active" || stripeSubscription.data?.cancel_at_period_end,
  );
  const filteredPaddleSubscriptions = paddleSubscriptions.filter(
    (paddleSubscription: any) =>
      paddleSubscription.status === "active" &&
      paddleSubscription.scheduledChange?.action !== "cancel",
  );
  const activePaddleSubscriptions = paddleSubscriptions.filter(
    (paddleSubscription: any) =>
      paddleSubscription.status !== "active" ||
      paddleSubscription.scheduledChange?.action === "cancel",
  );
  const isPersonalAccount = cloudUser && !cloudUser.orgID;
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
    } catch (error: any) {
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
        const response = await fetchAsCloudUser(
          resolveApiOrigin() + "/api/cloud/account/revoke-other-sessions",
          { method: "POST" },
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
            {...tooltip(
              CoreI18n._({
                id: "lCF0wC" /* Refresh */,
              }),
              { place: "top" },
            )}
          >
            <RefreshIcon size="4" animate={syncLoading || loading ? "spin" : undefined} />
          </CloudAccountSettingsFrame>
        </SplitRow>
        <CloudAccountMenu
          cloudUser={cloudUser}
          isBusy={isBusy}
          addPasskey={addPasskey}
          logOutOtherSessions={logOutOtherSessions}
          isPersonalAccount={isPersonalAccount}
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
      {isPersonalAccount ? (
        <DeleteCloudSyncAccountDialog
          open={isDeleteCloudSyncAccountDialogOpen}
          setOpen={setIsDeleteCloudSyncAccountDialogOpen}
          cloudUser={cloudUser}
        />
      ) : null}
    </Stack>
  );
}
