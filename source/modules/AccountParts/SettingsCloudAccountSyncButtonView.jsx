import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { SignOutIcon } from "../Account.jsx";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin, registerPasskey } from "../ChatUtilities.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { captureException } from "@sentry/browser";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as React from "react";
import { CloudSubscription } from "./CloudSubscription.jsx";
import { CloudSyncStripeSubscriptionItemView } from "./CloudSyncStripeSubscriptionItemView.jsx";
import { SettingsSyncOptionCheckboxView } from "./SettingsSyncOptionCheckboxView.jsx";
import { CloudStorageTitleButtonView } from "./CloudStorageTitleButtonView.jsx";
import { DeleteCloudSyncAccountDialogView } from "./DeleteCloudSyncAccountDialogView.jsx";
export function SettingsCloudAccountSyncButtonView({
  cloudUser,
  showSyncSettings,
  allowCloudSubscription,
}) {
  let { i18n } = useLingui(),
    { sync, syncLoading } = useSession(),
    {
      stripeSubscriptions,
      paddleSubscriptions,
      loaded,
      loading,
      error,
      refresh,
    } = (({ enabled = true } = {}) => {
      let [t, s] = React.useState(null),
        [l, i] = React.useState(false),
        [r, n] = React.useState(null),
        d = React.useCallback(async () => {
          try {
            i(true);
            n(null);
            let e = await fetch(
              resolveApiOrigin() + "/api/cloud/subscriptions",
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization:
                    "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
                },
              },
            );
            if (e.status >= 400) {
              let t = await e.json();
              n(
                handleI18nMessage({
                  i18n: CoreI18n,
                  message: t.userMessage,
                }) ||
                  CoreI18n._({
                    id: "fWsBTs",
                  }),
              );
              return;
            }
            if (!e.ok)
              return void n(
                CoreI18n._({
                  id: "fWsBTs",
                }),
              );
            s(await e.json());
          } catch (e) {
            console.error("failed to load cloud subscriptions", e);
            n(
              CoreI18n._({
                id: "fWsBTs",
              }),
            );
          } finally {
            i(false);
          }
        }, []);
      React.useEffect(() => {
        enabled && d();
      }, [enabled, d]);
      return {
        stripeSubscriptions: t?.stripeSubscriptions || [],
        paddleSubscriptions: t?.paddleSubscriptions || [],
        loaded: !!t,
        loading: l,
        error: r,
        refresh: d,
      };
    })(),
    [j, y] = React.useState(false),
    [w, N] = React.useState(false),
    C = stripeSubscriptions.filter(
      (e) => e.data?.status === "active" && !e.data?.cancel_at_period_end,
    ),
    O = stripeSubscriptions.filter(
      (e) => e.data?.status !== "active" || e.data?.cancel_at_period_end,
    ),
    S = paddleSubscriptions.filter(
      (e) => "active" === e.status && e.scheduledChange?.action !== "cancel",
    ),
    _ = paddleSubscriptions.filter(
      (e) => "active" !== e.status || e.scheduledChange?.action === "cancel",
    ),
    L = cloudUser && !cloudUser.orgID,
    A = S.length > 0,
    E = A ? stripeSubscriptions : O,
    R = async () => {
      try {
        y(true);
        await registerPasskey();
        y(false);
        toast.success(
          CoreI18n._({
            id: "6S1Z-G",
          }),
        );
      } catch (e) {
        console.log("error", e);
        toast.error(
          handleI18nMessage({
            i18n,
            message: e.message,
          }) ||
            CoreI18n._({
              id: "a5ufwY",
            }),
        );
        y(false);
      }
    },
    T = async () => {
      if (
        window.confirm(
          CoreI18n._({
            id: "vexTdH",
          }),
        )
      ) {
        console.log("Logging out from all other devices");
        try {
          y(true);
          let e = await fetch(
            resolveApiOrigin() + "/api/cloud/account/revoke-other-sessions",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
            },
          );
          if (!e.ok) {
            toast.error(
              CoreI18n._({
                id: "64HoIg",
              }),
            );
            y(false);
            return;
          }
          let newToken = (await e.json()).newToken;
          newToken &&
            JsCookieJsCookie.set("typingmindcloud_token", newToken, {
              expires: 180,
              sameSite: "lax",
              secure: true,
            });
          y(false);
          toast.success(
            CoreI18n._({
              id: "0rQZyt",
            }),
          );
        } catch (e) {
          console.error("revoke sessions failed", e);
          toast.error(
            CoreI18n._({
              id: "64HoIg",
            }),
          );
          y(false);
          captureException(e);
        }
      }
    };
  return (
    <div className="space-y-5">
      <div className="gap-4 p-4 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
        <div className="flex items-center justify-between gap-2">
          <p className="leading-none text-base font-medium">
            <Trans id="AeXO77" />
          </p>
          <button
            data-element-id="settings-cloud-account-sync-button"
            type="button"
            onClick={() => {
              sync();
              refresh();
            }}
            disabled={syncLoading || loading}
            data-tooltip-id="global"
            data-tooltip-content={CoreI18n._({
              id: "lCF0wC",
            })}
            data-tooltip-place="top"
            className="text-slate-900 dark:text-white hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 antialiased p-2 rounded-lg justify-center items-center inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors focus-visible:outline-slate-600 aspect-square"
          >
            <RefreshIcon
              className={`w-4 h-4 ${syncLoading || loading ? "animate-spin" : ""}`}
            />
          </button>
        </div>
        <div className="flex items-center text-start gap-2 w-fit">
          <UserOutlineIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-300" />
          <span className="flex flex-col flex-1">
            <span className="text-slate-900 dark:text-white break-all">
              {cloudUser?.email || cloudUser?.externalUserID}
            </span>
          </span>
          <Menu as="div" className="relative">
            <MenuButton
              data-element-id="settings-cloud-account-menu-button"
              disabled={j}
              className="-ms-1 text-slate-900 dark:text-white hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/10 dark:active:bg-white/20 antialiased p-2 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors focus-visible:outline-slate-600 aspect-square"
            >
              <MoreVerticalIcon className="w-3.5 h-3.5" />
            </MenuButton>
            <MenuItems
              data-element-id="settings-cloud-account-menu"
              anchor="bottom end"
              className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 max-w-[200px] sm:min-w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
            >
              <MenuItem>
                <button
                  data-element-id="settings-cloud-account-add-passkey-menu-item"
                  onClick={R}
                  disabled={j}
                  className="text-sm data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                >
                  {j ? (
                    <LoadingSpinner />
                  ) : (
                    <KeyVerticalIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="9iRvvH" />
                </button>
              </MenuItem>
              <MenuItem>
                <button
                  data-element-id="settings-cloud-account-logout-others-menu-item"
                  onClick={T}
                  disabled={j}
                  className="text-sm text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                >
                  {j ? (
                    <LoadingSpinner />
                  ) : (
                    <SignOutIcon className="w-4 h-4 shrink-0" />
                  )}
                  <Trans id="8EbbNt" />
                </button>
              </MenuItem>
              {L ? (
                <MenuItem>
                  <button
                    data-element-id="settings-cloud-account-delete-menu-item"
                    onClick={() => N(true)}
                    disabled={j}
                    className="text-sm text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                  >
                    <TrashIcon className="w-4 h-4 shrink-0" />
                    <Trans id="ZDGm40" />
                  </button>
                </MenuItem>
              ) : null}
            </MenuItems>
          </Menu>
        </div>
        {loading && !loaded ? (
          <div className="flex items-center justify-center py-2">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="text-sm text-red-500">{error}</div>
        ) : stripeSubscriptions.length || paddleSubscriptions.length ? (
          <div className="space-y-5">
            {S.map((e, s) => (
              <CloudSubscription subscription={e} key={`paddle-${s}`} />
            ))}
            {(A ? [] : C).map((e) => (
              <CloudSyncStripeSubscriptionItemView
                subscription={e}
                key={e.id}
              />
            ))}
            {E.length + _.length > 0 ? (
              <details className="group no-marker">
                <summary className="cursor-pointer flex flex-row items-center justify-start gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
                  <ChevronRightIcon className="w-3 h-3 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
                  <Trans id="WaWtCC" />
                </summary>
                <div className="mt-3 space-y-5">
                  {_.map((e, s) => (
                    <CloudSubscription
                      subscription={e}
                      key={`paddle-inactive-${s}`}
                    />
                  ))}
                  {E.map((e) => (
                    <CloudSyncStripeSubscriptionItemView
                      subscription={e}
                      key={e.id}
                    />
                  ))}
                </div>
              </details>
            ) : null}
          </div>
        ) : null}
      </div>
      {showSyncSettings ? <SettingsSyncOptionCheckboxView /> : null}
      {allowCloudSubscription ? <CloudStorageTitleButtonView /> : null}
      {L ? (
        <DeleteCloudSyncAccountDialogView
          open={w}
          setOpen={N}
          cloudUser={cloudUser}
        />
      ) : null}
    </div>
  );
}
