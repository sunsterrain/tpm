import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type ComponentProps, useCallback, useEffect, useState } from "react";
import { IconButton } from "../../shared/ui/IconButton.tsx";

import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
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

import { CloudSubscription } from "./CloudSubscription.tsx";
import { StripeSubscriptionCard } from "./StripeSubscriptionCard.tsx";
import { SyncOptions } from "./SyncOptions.tsx";
import { CloudStoragePlans } from "./CloudStoragePlans.tsx";
import { DeleteCloudSyncAccountDialog } from "./DeleteCloudSyncAccountDialog.tsx";

import { DisclosureGroup } from "../../shared/ui/common/DisclosureGroup.tsx";

import { MistPanel } from "./ui/MistPanel.tsx";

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
      setError(CoreI18n._("Something went wrong. Please try again."));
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
      <div className="flex items-center justify-center py-2">
        <LoadingSpinner />
      </div>
    );
  if (error) return <div className="text-sm text-red-500">{error}</div>;
  if (stripeSubscriptions.length || paddleSubscriptions.length)
    return (
      <div className="space-y-5">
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
              <Trans id="Show inactive subscriptions" />
            </ShowInactiveSubscriptionsSummary>
            <div className="mt-3 space-y-5">
              {activePaddleSubscriptions.map((subscription, index) => (
                <CloudSubscription subscription={subscription} key={`paddle-inactive-${index}`} />
              ))}
              {items.map((subscription) => (
                <StripeSubscriptionCard subscription={subscription} key={subscription.id} />
              ))}
            </div>
          </DisclosureGroup>
        ) : null}
      </div>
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
      toast.success(CoreI18n._("Passkey created successfully."));
    } catch (error: any) {
      console.log("error", error);
      toast.error(
        handleI18nMessage({
          i18n,
          message: error.message,
        }) || CoreI18n._("Failed to create passkey."),
      );
      setIsBusy(false);
    }
  };
  const logOutOtherSessions = async () => {
    if (
      window.confirm(
        CoreI18n._(
          "Are you sure you want to log out from all other sessions on all devices? This will also delete any unsynced data associated with your account on those devices. Make sure to sync your data from everywhere before continuing.\n\nThis action cannot be undone.",
        ),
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
          toast.error(CoreI18n._("Failed to log out from other devices."));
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
        toast.success(CoreI18n._("Logged out from all other devices."));
      } catch (error) {
        console.error("revoke sessions failed", error);
        toast.error(CoreI18n._("Failed to log out from other devices."));
        setIsBusy(false);
        captureException(error);
      }
    }
  };
  return (
    <div className="space-y-5">
      <MistPanel>
        <div className="flex justify-between items-center gap-2">
          <p className="leading-none text-base font-medium">
            <Trans id="Account" />
          </p>
          <CloudAccountSettingsFrame
            data-element-id="settings-cloud-account-sync-button"
            type="button"
            onClick={() => {
              sync();
              refresh();
            }}
            disabled={syncLoading || loading}
            {...tooltip(CoreI18n._("Refresh"), { place: "top" })}
          >
            <RefreshIcon className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`} />
          </CloudAccountSettingsFrame>
        </div>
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
    </div>
  );
}

function CloudAccountSettingsFrame(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="ghost"
      {...props}
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-lg inline-flex items-center justify-center transition-colors aspect-square antialiased focus-visible:outline-offset-2 text-slate-900 dark:text-white focus-visible:outline-slate-600",
        props.className,
      )}
    />
  );
}

function ShowInactiveSubscriptionsSummary(props: ComponentProps<"summary">) {
  return (
    <summary
      className="flex items-center justify-start text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-sm gap-2 transition-colors cursor-pointer flex-row"
      {...props}
    />
  );
}

function AccountDetailsChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="w-3 h-3 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
