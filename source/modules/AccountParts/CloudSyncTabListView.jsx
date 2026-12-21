import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import * as React from "react";
import { to } from "../Account.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { getApiOrigin, resourceTypes } from "../ChatUtilities.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { CloudSyncSettings } from "./CloudSyncSettings.jsx";
import { SettingsCloudAccountSyncButtonView } from "./SettingsCloudAccountSyncButtonView.jsx";
import { SettingsReferralLinkInputView } from "./SettingsReferralLinkInputView.jsx";
import { SharedLinks } from "./SharedLinks.jsx";
import { CloudFiles } from "./CloudFiles.jsx";
export function CloudSyncTabListView({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  let [d, o] = React.useState("MAIN"),
    { i18n } = useLingui(),
    u = new Intl.NumberFormat(i18n.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: false,
    }),
    { resetUserSettings, scheduleSync, syncStats } = useSession(),
    f = useChatRuntimeContext(),
    { user, cloudTokenPayload, loadCloudSyncTokenFromCookie } = useHostedUser(),
    { serverHostConfig } = f || {};
  React.useEffect(() => {
    loadCloudSyncTokenFromCookie();
  }, [licensePayload]);
  let v =
      !serverHostConfig.managed ||
      !!serverHostConfig.requireLicenseKey ||
      serverHostConfig.externalAuthConfig?.type === "setapp" ||
      !!serverHostConfig.allowAnyCloudSyncEmail,
    y =
      serverHostConfig?.managed &&
      !serverHostConfig.allowGuests &&
      !serverHostConfig.allowUserAPIKey,
    w = [
      {
        label: CoreI18n._({
          id: "qhpgFG",
        }),
        id: "cloud-data",
      },
      {
        label: CoreI18n._({
          id: "vXym84",
        }),
        id: "account-settings",
      },
      ...(y
        ? []
        : [
            {
              label: CoreI18n._({
                id: "6nfq_M",
              }),
              id: "refer-friends",
            },
          ]),
    ],
    C = y
      ? "delete all data from my cloud account"
      : "delete all data and knowledge base",
    O =
      !serverHostConfig.managed ||
      serverHostConfig?.externalAuthConfig?.type === "setapp",
    [loading, setLoading] = React.useState(false),
    [L, A] = React.useState(null),
    [E, R] = React.useState(false),
    [dataType, setDataType] = React.useState(null),
    [F, K] = React.useState(false),
    [Z, V] = React.useState(""),
    [selectedTab, setSelectedTab] = React.useState(w[0]),
    J = async (e) => {
      o(e);
      setDataType(e);
      A(null);
      K(false);
      R(false);
    };
  React.useEffect(() => {
    F || V("");
  }, [F]);
  let Y = async () => {
    setLoading(true);
    A(null);
    R(true);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(f.serverHostConfig?.orgURL) +
              "/api/cloud/storage/delete",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                isDeleteAll: true,
              }),
            },
          )
        ).ok
      )
        return void A(i18n._(to));
      await resetUserSettings();
      scheduleSync();
      toast.success(
        CoreI18n._({
          id: "uNTuV6",
        }),
      );
    } catch (error) {
      A(i18n._(to));
      console.error(error);
    } finally {
      setLoading(false);
      R(false);
      K(false);
    }
  };
  return (
    <div>
      {cloudTokenPayload ? (
        <div>
          {"MAIN" === d ? (
            <div className="gap-4 flex flex-col">
              <h3 className="md:block hidden text-xl font-bold">
                <Trans id="UbVRmW" />
              </h3>
              {y ? null : (
                <TabBar
                  data-element-id="cloud-sync-tab-list"
                  tabList={w}
                  selectedTab={selectedTab}
                  setSelectedTab={(e) => {
                    setSelectedTab(e);
                    A(null);
                    K(false);
                  }}
                />
              )}
              {L ? <div className="text-red-500">{L}</div> : null}
              {"cloud-data" === selectedTab.id ? (
                <ReactJsxRuntime.Fragment>
                  {F ? (
                    <div
                      className={JoinClassNames(
                        loading ? "opacity-70" : "",
                        "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <WarningTriangleIcon
                          className="h-5 w-5 text-yellow-500 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3">
                          <p>
                            <Trans id="aS8e0y" />
                          </p>
                          <div className="space-y-1">
                            <p>
                              <Trans
                                id="3reH7m"
                                values={{
                                  confirmPhrase: C,
                                }}
                                components={{
                                  0: <b />,
                                }}
                              />
                            </p>
                            <input
                              data-element-id="cloud-sync-clear-all-confirm-input"
                              type="text"
                              className="sm:text-sm text-base border border-slate-300 dark:border-white/30 py-2.5 disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 px-3 grow sm:min-w-[300px] h-full rounded-lg"
                              value={Z}
                              onChange={(e) => V(e.target.value)}
                              disabled={loading || E}
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              data-element-id="cloud-sync-clear-all-confirm-button"
                              type="button"
                              className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                              onClick={() => Y()}
                              disabled={
                                loading || E || Z.trim().toLowerCase() !== C
                              }
                            >
                              <span
                                className={JoinClassNames(E ? "opacity-0" : "")}
                              >
                                <Trans id="dz1nHT" />
                              </span>
                              {E && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                  <LoadingSpinner />
                                </div>
                              )}
                            </button>
                            <button
                              data-element-id="cloud-sync-clear-all-cancel-button"
                              type="button"
                              className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-slate-900 text-white justify-center items-center inline-flex focus-visible:outline-slate-900 focus-visible:outline-offset-2 overflow-hidden relative"
                              onClick={() => {
                                K(false);
                                V("");
                              }}
                              disabled={loading || E}
                            >
                              <Trans id="dEgA5A" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                  <CloudSyncSettings
                    showSyncStorageStats={!y}
                    showKBTab={O}
                    handleChangeType={J}
                    setShowClearAllWarning={K}
                    loading={loading}
                    cloudUser={cloudTokenPayload?.user}
                    setShowSharedLinksManagement={() => o("SHARED_LINKS")}
                    setShowRecentlyDeleted={() => {
                      o("RECENTLY_DELETED");
                    }}
                    onSwitchToAccountSettings={() => {
                      let e = w.find((e) => "account-settings" === e.id);
                      e && setSelectedTab(e);
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : "account-settings" === selectedTab.id ? (
                <SettingsCloudAccountSyncButtonView
                  cloudUser={cloudTokenPayload?.user}
                  showSyncSettings={!y}
                  allowCloudSubscription={allowCloudSubscription}
                />
              ) : "refer-friends" !== selectedTab.id || y ? null : (
                <SettingsReferralLinkInputView />
              )}
            </div>
          ) : "SHARED_LINKS" === d ? (
            <SharedLinks
              onBackButtonClicked={() => o("MAIN")}
              licensePayload={licensePayload}
            />
          ) : d === resourceTypes.KB ? (
            <div className="space-y-4">
              <div className="flex flex-col gap-y-4">
                <button
                  data-element-id="cloud-sync-kb-back-button"
                  onClick={() => {
                    o("MAIN");
                  }}
                  className="font-medium hover:text-blue-700 dark:hover:text-blue-400 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400"
                >
                  <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
                  <Trans id="h4ON-K" />
                </button>
                <h3 className="text-xl font-bold">
                  <Trans id="yWH3P0" />
                </h3>
              </div>
              <div className="flex flex-col gap-4 p-4 bg-slate-50 dark:bg-white/5 rounded-xl">
                <div className="flex flex-row items-center gap-2">
                  <p className="leading-none text-base font-medium">
                    <Trans id="7FaY4u" />
                  </p>
                  <span className="flex-row gap-2 items-center text-slate-600 dark:text-slate-300">
                    <span>
                      {LocalizedFileSizeFormatter(
                        syncStats?.totalKBUsageBytes || 0,
                      )}
                    </span>{" "}
                    {syncStats?.totalUsageBytes ? (
                      <Trans
                        id="4ZWIlk"
                        values={{
                          0: u.format(
                            ((syncStats?.totalKBUsageBytes || 0) /
                              syncStats.totalUsageBytes) *
                              100,
                          ),
                        }}
                      />
                    ) : null}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="text-sm text-slate-600 dark:text-slate-300o">
                    <Trans id="9PQi_F" />
                  </div>
                  <div>
                    <button
                      data-element-id="cloud-sync-open-kb-button"
                      onClick={() => {
                        onNavigateToKB();
                      }}
                      className="gap-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-blue-600/80 active:bg-blue-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-blue-600 text-white justify-center items-center inline-flex focus-visible:outline-blue-600 focus-visible:outline-offset-2 overflow-hidden relative"
                    >
                      <Trans id="1zanHO" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : "RECENTLY_DELETED" === d ? (
            <CloudFiles
              onBackButtonClicked={() => o("MAIN")}
              dataType={resourceTypes.RECENTLY_DELETED}
            />
          ) : d === dataType ? (
            <CloudFiles
              onBackButtonClicked={() => o("MAIN")}
              dataType={dataType}
            />
          ) : null}
        </div>
      ) : (
        <div>
          {(serverHostConfig.managed &&
            !serverHostConfig.requireLicenseKey &&
            serverHostConfig.externalAuthConfig?.type !== "setapp" &&
            !user) ||
          y ? (
            <div className="text-center text-red-500 py-4">
              <Trans id="49_2RF" />
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold">
                <Trans id="UbVRmW" />
              </h3>
              <div className="max-w-sm mx-auto">
                <CloudLoginForm
                  allowChangeEmail={v}
                  defaultEmail={licensePayload?.payload?.email}
                  onLoggedIn={() => {
                    loadCloudSyncTokenFromCookie();
                    scheduleSync();
                  }}
                />
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  <Trans
                    id="sNAHE5"
                    components={{
                      0: (
                        <a
                          data-element-id="cloud-sync-privacy-link"
                          href={serverHostConfig?.links?.privacy || "/privacy"}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-500"
                        />
                      ),
                      1: (
                        <a
                          data-element-id="cloud-sync-terms-link"
                          href={serverHostConfig?.links?.terms || "/terms"}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-500"
                        />
                      ),
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
