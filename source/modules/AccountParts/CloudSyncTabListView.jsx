import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import * as React from "react";
import { messageFWsBTs7 } from "../Account.jsx";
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
import { Row2, RowTop3 } from "../components/layout/Row.jsx";
import { Stack1, Stack3, Stack4 } from "../components/layout/Stack.jsx";
import { CloudSyncClearAllConfirmInput } from "../components/forms/CloudSyncClearAllConfirmInput.jsx";
import { CloudSyncClearAllConfirmButton } from "../components/buttons/CloudSyncClearAllConfirmButton.jsx";
import { CloudSyncClearAllCancelButton } from "../components/buttons/CloudSyncClearAllCancelButton.jsx";
import { Column4, Column4Y } from "../components/layout/Column.jsx";
import { CloudSyncKbBackButton } from "../components/buttons/CloudSyncKbBackButton.jsx";
import { SectionHeading } from "../components/text/Headings.jsx";
import { CloudSyncOpenKbButton } from "../components/buttons/CloudSyncOpenKbButton.jsx";
import { CloudSyncPrivacyLink } from "../components/links/CloudSyncPrivacyLink.jsx";
import { CloudSyncTermsLink } from "../components/links/CloudSyncTermsLink.jsx";
export function CloudSyncTabListView({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  let [text, setText] = React.useState("MAIN"),
    { i18n } = useLingui(),
    value = new Intl.NumberFormat(i18n.locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: false,
    }),
    { resetUserSettings, scheduleSync, syncStats } = useSession(),
    chatRuntimeContext = useChatRuntimeContext(),
    { user, cloudTokenPayload, loadCloudSyncTokenFromCookie } = useHostedUser(),
    { serverHostConfig } = chatRuntimeContext || {};
  React.useEffect(() => {
    loadCloudSyncTokenFromCookie();
  }, [licensePayload]);
  let allowChangeEmail =
      !serverHostConfig.managed ||
      !!serverHostConfig.requireLicenseKey ||
      serverHostConfig.externalAuthConfig?.type === "setapp" ||
      !!serverHostConfig.allowAnyCloudSyncEmail,
    managed =
      serverHostConfig?.managed &&
      !serverHostConfig.allowGuests &&
      !serverHostConfig.allowUserAPIKey,
    tabList = [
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
      ...(managed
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
    text2 = managed
      ? "delete all data from my cloud account"
      : "delete all data and knowledge base",
    showKBTab =
      !serverHostConfig.managed ||
      serverHostConfig?.externalAuthConfig?.type === "setapp",
    [loading, setLoading] = React.useState(false),
    [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [dataType, setDataType] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    [value2, setValue2] = React.useState(""),
    [selectedTab, setSelectedTab] = React.useState(tabList[0]),
    handleChangeType = async (text3) => {
      setText(text3);
      setDataType(text3);
      setState(null);
      setFlag2(false);
      setFlag(false);
    };
  React.useEffect(() => {
    flag2 || setValue2("");
  }, [flag2]);
  let callback = async () => {
    setLoading(true);
    setState(null);
    setFlag(true);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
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
        return void setState(i18n._(messageFWsBTs7));
      await resetUserSettings();
      scheduleSync();
      toast.success(
        CoreI18n._({
          id: "uNTuV6",
        }),
      );
    } catch (error) {
      setState(i18n._(messageFWsBTs7));
      console.error(error);
    } finally {
      setLoading(false);
      setFlag(false);
      setFlag2(false);
    }
  };
  return (
    <div>
      {cloudTokenPayload ? (
        <div>
          {"MAIN" === text ? (
            <div className="gap-4 flex flex-col">
              <h3 className="md:block hidden text-xl font-bold">
                <Trans id="UbVRmW" />
              </h3>
              {managed ? null : (
                <TabBar
                  data-element-id="cloud-sync-tab-list"
                  tabList={tabList}
                  selectedTab={selectedTab}
                  setSelectedTab={(selectedTab2) => {
                    setSelectedTab(selectedTab2);
                    setState(null);
                    setFlag2(false);
                  }}
                />
              )}
              {state ? <div className="text-red-500">{state}</div> : null}
              {"cloud-data" === selectedTab.id ? (
                <ReactJsxRuntime.Fragment>
                  {flag2 ? (
                    <div
                      className={JoinClassNames(
                        loading ? "opacity-70" : "",
                        "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
                      )}
                    >
                      <RowTop3>
                        <WarningTriangleIcon
                          className="h-5 w-5 text-yellow-500 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3">
                          <p>
                            <Trans id="aS8e0y" />
                          </p>
                          <Stack1>
                            <p>
                              <Trans
                                id="3reH7m"
                                values={{
                                  confirmPhrase: text2,
                                }}
                                components={{
                                  0: <b />,
                                }}
                              />
                            </p>
                            <CloudSyncClearAllConfirmInput
                              type="text"
                              value={value2}
                              onChange={(event) =>
                                setValue2(event.target.value)
                              }
                              disabled={loading || flag}
                            />
                          </Stack1>
                          <Row2>
                            <CloudSyncClearAllConfirmButton
                              type="button"
                              onClick={() => callback()}
                              disabled={
                                loading ||
                                flag ||
                                value2.trim().toLowerCase() !== text2
                              }
                            >
                              <span
                                className={JoinClassNames(
                                  flag ? "opacity-0" : "",
                                )}
                              >
                                <Trans id="dz1nHT" />
                              </span>
                              {flag && (
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                  <LoadingSpinner />
                                </div>
                              )}
                            </CloudSyncClearAllConfirmButton>
                            <CloudSyncClearAllCancelButton
                              type="button"
                              onClick={() => {
                                setFlag2(false);
                                setValue2("");
                              }}
                              disabled={loading || flag}
                            >
                              <Trans id="dEgA5A" />
                            </CloudSyncClearAllCancelButton>
                          </Row2>
                        </div>
                      </RowTop3>
                    </div>
                  ) : null}
                  <CloudSyncSettings
                    showSyncStorageStats={!managed}
                    showKBTab={showKBTab}
                    handleChangeType={handleChangeType}
                    setShowClearAllWarning={setFlag2}
                    loading={loading}
                    cloudUser={cloudTokenPayload?.user}
                    setShowSharedLinksManagement={() => setText("SHARED_LINKS")}
                    setShowRecentlyDeleted={() => {
                      setText("RECENTLY_DELETED");
                    }}
                    onSwitchToAccountSettings={() => {
                      let found = tabList.find(
                        (item) => "account-settings" === item.id,
                      );
                      found && setSelectedTab(found);
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : "account-settings" === selectedTab.id ? (
                <SettingsCloudAccountSyncButtonView
                  cloudUser={cloudTokenPayload?.user}
                  showSyncSettings={!managed}
                  allowCloudSubscription={allowCloudSubscription}
                />
              ) : "refer-friends" !== selectedTab.id || managed ? null : (
                <SettingsReferralLinkInputView />
              )}
            </div>
          ) : "SHARED_LINKS" === text ? (
            <SharedLinks
              onBackButtonClicked={() => setText("MAIN")}
              licensePayload={licensePayload}
            />
          ) : text === resourceTypes.KB ? (
            <Stack4>
              <Column4Y>
                <CloudSyncKbBackButton
                  onClick={() => {
                    setText("MAIN");
                  }}
                >
                  <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
                  <Trans id="h4ON-K" />
                </CloudSyncKbBackButton>
                <SectionHeading>
                  <Trans id="yWH3P0" />
                </SectionHeading>
              </Column4Y>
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
                          0: value.format(
                            ((syncStats?.totalKBUsageBytes || 0) /
                              syncStats.totalUsageBytes) *
                              100,
                          ),
                        }}
                      />
                    ) : null}
                  </span>
                </div>
                <Stack3>
                  <div className="text-sm text-slate-600 dark:text-slate-300o">
                    <Trans id="9PQi_F" />
                  </div>
                  <div>
                    <CloudSyncOpenKbButton
                      onClick={() => {
                        onNavigateToKB();
                      }}
                    >
                      <Trans id="1zanHO" />
                    </CloudSyncOpenKbButton>
                  </div>
                </Stack3>
              </div>
            </Stack4>
          ) : "RECENTLY_DELETED" === text ? (
            <CloudFiles
              onBackButtonClicked={() => setText("MAIN")}
              dataType={resourceTypes.RECENTLY_DELETED}
            />
          ) : text === dataType ? (
            <CloudFiles
              onBackButtonClicked={() => setText("MAIN")}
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
          managed ? (
            <div className="text-center text-red-500 py-4">
              <Trans id="49_2RF" />
            </div>
          ) : (
            <Column4>
              <SectionHeading>
                <Trans id="UbVRmW" />
              </SectionHeading>
              <div className="max-w-sm mx-auto">
                <CloudLoginForm
                  allowChangeEmail={allowChangeEmail}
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
                        <CloudSyncPrivacyLink
                          href={serverHostConfig?.links?.privacy || "/privacy"}
                          target="_blank"
                          rel="noreferrer"
                        />
                      ),
                      1: (
                        <CloudSyncTermsLink
                          href={serverHostConfig?.links?.terms || "/terms"}
                          target="_blank"
                          rel="noreferrer"
                        />
                      ),
                    }}
                  />
                </div>
              </div>
            </Column4>
          )}
        </div>
      )}
    </div>
  );
}
