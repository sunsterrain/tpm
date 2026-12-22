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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { RedBlock } from "../components/common/RedBlock.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
import { Button } from "../components/ui/Button.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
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
          {text === "MAIN" ? (
            <Stack gap="4" layout="column">
              <Text
                as="h3"
                className="md:block"
                hidden
                scale="xl"
                weight="bold"
              >
                <Trans id="UbVRmW" />
              </Text>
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
              {state ? <RedBlock>{state}</RedBlock> : null}
              {selectedTab.id === "cloud-data" ? (
                <ReactJsxRuntime.Fragment>
                  {flag2 ? (
                    <div
                      className={JoinClassNames(
                        loading ? "opacity-70" : "",
                        "border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl",
                      )}
                    >
                      <Stack layout="row" align="start" gap="3">
                        <WarningTriangleIcon
                          className="h-5 w-5 text-yellow-500 shrink-0"
                          aria-hidden="true"
                        />
                        <YellowNoticeColumn>
                          <p>
                            <Trans id="aS8e0y" />
                          </p>
                          <Stack space="1">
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
                            <input
                              data-element-id="cloud-sync-clear-all-confirm-input"
                              type="text"
                              className="sm:text-sm text-base border border-slate-300 dark:border-white/30 py-2.5 disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/20 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 px-3 grow sm:min-w-[300px] h-full rounded-lg"
                              value={value2}
                              onChange={(event) =>
                                setValue2(event.target.value)
                              }
                              disabled={loading || flag}
                            />
                          </Stack>
                          <Stack layout="row" align="center" gap="2">
                            <Button
                              data-element-id="cloud-sync-clear-all-confirm-button"
                              type="button"
                              rounded="lg"
                              weight="medium"
                              layout="inlineCenter"
                              transition="colors"
                              scale="sm"
                              padding="cozy"
                              align="center"
                              wrap="nowrap"
                              position="relative"
                              overflowHidden
                              outlineOffset
                              className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 bg-red-600 text-white focus-visible:outline-red-600"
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
                            </Button>
                            <Button
                              data-element-id="cloud-sync-clear-all-cancel-button"
                              type="button"
                              rounded="lg"
                              weight="medium"
                              layout="inlineCenter"
                              transition="colors"
                              scale="sm"
                              padding="cozy"
                              align="center"
                              wrap="nowrap"
                              position="relative"
                              overflowHidden
                              outlineOffset
                              className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75 bg-slate-900 text-white focus-visible:outline-slate-900"
                              onClick={() => {
                                setFlag2(false);
                                setValue2("");
                              }}
                              disabled={loading || flag}
                            >
                              <Trans id="dEgA5A" />
                            </Button>
                          </Stack>
                        </YellowNoticeColumn>
                      </Stack>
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
                        (item) => item.id === "account-settings",
                      );
                      found && setSelectedTab(found);
                    }}
                  />
                </ReactJsxRuntime.Fragment>
              ) : selectedTab.id === "account-settings" ? (
                <SettingsCloudAccountSyncButtonView
                  cloudUser={cloudTokenPayload?.user}
                  showSyncSettings={!managed}
                  allowCloudSubscription={allowCloudSubscription}
                />
              ) : selectedTab.id !== "refer-friends" || managed ? null : (
                <SettingsReferralLinkInputView />
              )}
            </Stack>
          ) : text === "SHARED_LINKS" ? (
            <SharedLinks
              onBackButtonClicked={() => setText("MAIN")}
              licensePayload={licensePayload}
            />
          ) : text === resourceTypes.KB ? (
            <Stack space="4">
              <Stack layout="column" gapY="4">
                <Button
                  data-element-id="cloud-sync-kb-back-button"
                  onClick={() => {
                    setText("MAIN");
                  }}
                  variant="linkHover"
                  weight="medium"
                  layout="row"
                  gap="2"
                  scale="sm"
                  className="dark:hover:text-blue-400"
                >
                  <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
                  <Trans id="h4ON-K" />
                </Button>
                <Text as="h3" scale="xl" weight="bold">
                  <Trans id="yWH3P0" />
                </Text>
              </Stack>
              <Stack
                layout="column"
                gap="4"
                padding="4"
                className="bg-slate-50 dark:bg-white/5"
                rounded="xl"
              >
                <Stack layout="row" className="flex-row" align="center" gap="2">
                  <Text
                    as="p"
                    className="leading-none"
                    scale="base"
                    weight="medium"
                  >
                    <Trans id="7FaY4u" />
                  </Text>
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
                </Stack>
                <Stack space="3">
                  <div className="text-sm text-slate-600 dark:text-slate-300o">
                    <Trans id="9PQi_F" />
                  </div>
                  <div>
                    <Button
                      data-element-id="cloud-sync-open-kb-button"
                      onClick={() => {
                        onNavigateToKB();
                      }}
                      rounded="lg"
                      weight="medium"
                      layout="inlineCenter"
                      gap="2"
                      transition="colors"
                      scale="sm"
                      padding="cozy"
                      align="center"
                      wrap="nowrap"
                      position="relative"
                      overflowHidden
                      outlineOffset
                      className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-blue-600/80 active:bg-blue-600/75 bg-blue-600 text-white focus-visible:outline-blue-600"
                    >
                      <Trans id="1zanHO" />
                    </Button>
                  </div>
                </Stack>
              </Stack>
            </Stack>
          ) : text === "RECENTLY_DELETED" ? (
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
            <Stack textAlign="center" className="text-red-500" py="4">
              <Trans id="49_2RF" />
            </Stack>
          ) : (
            <Stack layout="column" gap="4">
              <Text as="h3" scale="xl" weight="bold">
                <Trans id="UbVRmW" />
              </Text>
              <div className="max-w-sm mx-auto">
                <CloudLoginForm
                  allowChangeEmail={allowChangeEmail}
                  defaultEmail={licensePayload?.payload?.email}
                  onLoggedIn={() => {
                    loadCloudSyncTokenFromCookie();
                    scheduleSync();
                  }}
                />
                <SmallSlateCaption>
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
                </SmallSlateCaption>
              </div>
            </Stack>
          )}
        </div>
      )}
    </div>
  );
}
