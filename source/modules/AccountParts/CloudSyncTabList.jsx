import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { TabBar } from "../ui/TabBar.jsx";
import { useEffect, useState } from "react";
import { messageFWsBTs7 } from "../Account.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { getApiOrigin, resourceTypes } from "../ChatUtilities.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { CloudSyncSettings } from "./CloudSyncSettings.jsx";
import { SettingsCloudAccountSyncButton } from "./SettingsCloudAccountSyncButton.jsx";
import { SettingsReferralLinkInput } from "./SettingsReferralLinkInput.jsx";
import { SharedLinks } from "./SharedLinks.jsx";
import { CloudFiles } from "./CloudFiles.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { RedBlock } from "../components/common/RedBlock.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
import { Button } from "../components/ui/Button.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
import { BackButton } from "../components/blocks/BackButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Text } from "../components/ui/Text.jsx";
export function CloudSyncTabList({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  const [text, setText] = useState("MAIN");
  const { i18n } = useLingui();
  const numberFormat = new Intl.NumberFormat(i18n.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  });
  const { resetUserSettings, scheduleSync, syncStats } = useSession();
  const chatRuntimeContext = useChatRuntimeContext();
  const { user, cloudTokenPayload, loadCloudSyncTokenFromCookie } =
    useHostedUser();
  const { serverHostConfig } = chatRuntimeContext || {};
  useEffect(() => {
    loadCloudSyncTokenFromCookie();
  }, [licensePayload]);
  const allowChangeEmail =
    !serverHostConfig.managed ||
    !!serverHostConfig.requireLicenseKey ||
    serverHostConfig.externalAuthConfig?.type === "setapp" ||
    !!serverHostConfig.allowAnyCloudSyncEmail;
  const managed =
    serverHostConfig?.managed &&
    !serverHostConfig.allowGuests &&
    !serverHostConfig.allowUserAPIKey;
  const tabList = [
    {
      label: CoreI18n._({
        id: "qhpgFG" /* Cloud data */,
      }),
      id: "cloud-data",
    },
    {
      label: CoreI18n._({
        id: "vXym84" /* Account & settings */,
      }),
      id: "account-settings",
    },
    ...(managed
      ? []
      : [
          {
            label: CoreI18n._({
              id: "6nfq_M" /* Refer friends */,
            }),
            id: "refer-friends",
          },
        ]),
  ];
  const confirmPhrase = managed
    ? "delete all data from my cloud account"
    : "delete all data and knowledge base";
  const showKBTab =
    !serverHostConfig.managed ||
    serverHostConfig?.externalAuthConfig?.type === "setapp";
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [dataType, setDataType] = useState(null);
  const [isDeleteDialogOpen, setShowClearAllWarning] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const handleChangeType = async (dataType) => {
    setText(dataType);
    setDataType(dataType);
    setState(null);
    setShowClearAllWarning(false);
    setIsBusy(false);
  };
  useEffect(() => {
    if (!isDeleteDialogOpen) {
      setConfirmText("");
    }
  }, [isDeleteDialogOpen]);
  const handleResetUserSettings = async () => {
    setLoading(true);
    setState(null);
    setIsBusy(true);
    try {
      if (
        !(
          await fetch(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
              "/api/cloud/storage/delete",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
              },
              method: "POST",
              body: JSON.stringify({
                isDeleteAll: true,
              }),
            },
          )
        ).ok
      ) {
        setState(i18n._(messageFWsBTs7));
        return;
      }
      await resetUserSettings();
      scheduleSync();
      toast.success(
        CoreI18n._({
          id: "uNTuV6" /* Deleted successfully! */,
        }),
      );
    } catch (error) {
      setState(i18n._(messageFWsBTs7));
      console.error(error);
    } finally {
      setLoading(false);
      setIsBusy(false);
      setShowClearAllWarning(false);
    }
  };
  return (
    <div>
      {cloudTokenPayload ? (
        <div>
          {text === "MAIN" ? (
            <Stack gap="4" layout="column">
              <Heading
                level={3}
                className="md:block"
                hidden
                scale="xl"
                weight="bold"
              >
                <Trans id="UbVRmW" /* Cloud Sync & Backup */ />
              </Heading>
              {managed ? null : (
                <TabBar
                  data-element-id="cloud-sync-tab-list"
                  tabList={tabList}
                  selectedTab={selectedTab}
                  setSelectedTab={(selectedTab) => {
                    setSelectedTab(selectedTab);
                    setState(null);
                    setShowClearAllWarning(false);
                  }}
                />
              )}
              {state ? <RedBlock>{state}</RedBlock> : null}
              {selectedTab.id === "cloud-data" ? (
                <>
                  {isDeleteDialogOpen ? (
                    <Box
                      line="yellow"
                      padding="4"
                      rounded="xl"
                      bordered
                      fill="warning"
                      opacity={loading ? "muted" : undefined}
                      className="dark:bg-yellow-900/30"
                    >
                      <Row align="start" gap="3">
                        <WarningTriangleIcon
                          className="h-5 w-5 text-yellow-500 shrink-0"
                          aria-hidden="true"
                        />
                        <YellowNoticeColumn>
                          <p>
                            <Trans
                              id="aS8e0y" /* Are you sure you want to clear all your storage? This will delete all cloud data and the c... */
                            />
                          </p>
                          <Stack space="1">
                            <p>
                              <Trans
                                id="3reH7m"
                                /* To confirm, type <0>"{confirmPhrase}"</0> in the box below: */ values={{
                                  confirmPhrase,
                                }}
                                components={{
                                  0: <b />,
                                }}
                              />
                            </p>
                            <Field
                              data-element-id="cloud-sync-clear-all-confirm-input"
                              type="text"
                              text="fine"
                              greyWhenDisabled
                              tone="strong"
                              hint="slate"
                              rounded="lg"
                              padding="x3"
                              fill="slatePlain"
                              py="2.5"
                              fullHeight
                              lineColor="slate"
                              bordered
                              disabledCursor="default"
                              className="dark:border-white/30 dark:bg-white/20 grow sm:min-w-[300px]"
                              value={confirmText}
                              onChange={(event) =>
                                setConfirmText(event.target.value)
                              }
                              disabled={loading || isBusy}
                            />
                          </Stack>
                          <Row gap="2">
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
                              variant="red"
                              greyWhenDisabled="light"
                              onClick={() => handleResetUserSettings()}
                              disabled={
                                loading ||
                                isBusy ||
                                confirmText.trim().toLowerCase() !==
                                  confirmPhrase
                              }
                            >
                              <span
                                className={joinClassNames(
                                  isBusy ? "opacity-0" : "",
                                )}
                              >
                                <Trans
                                  id="dz1nHT" /* Yes, Clear all storage */
                                />
                              </span>
                              {isBusy && (
                                <Box edges="center" position="absolute">
                                  <LoadingSpinner />
                                </Box>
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
                              greyWhenDisabled="light"
                              fill="ink"
                              tone="white"
                              outlineColor="slate"
                              className="dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 active:bg-slate-900/75"
                              onClick={() => {
                                setShowClearAllWarning(false);
                                setConfirmText("");
                              }}
                              disabled={loading || isBusy}
                            >
                              <Trans id="dEgA5A" /* Cancel */ />
                            </Button>
                          </Row>
                        </YellowNoticeColumn>
                      </Row>
                    </Box>
                  ) : null}
                  <CloudSyncSettings
                    showSyncStorageStats={!managed}
                    showKBTab={showKBTab}
                    handleChangeType={handleChangeType}
                    setShowClearAllWarning={setShowClearAllWarning}
                    loading={loading}
                    cloudUser={cloudTokenPayload?.user}
                    setShowSharedLinksManagement={() => setText("SHARED_LINKS")}
                    setShowRecentlyDeleted={() => {
                      setText("RECENTLY_DELETED");
                    }}
                    onSwitchToAccountSettings={() => {
                      const found = tabList.find(
                        (tab) => tab.id === "account-settings",
                      );
                      if (found) {
                        setSelectedTab(found);
                      }
                    }}
                  />
                </>
              ) : selectedTab.id === "account-settings" ? (
                <SettingsCloudAccountSyncButton
                  cloudUser={cloudTokenPayload?.user}
                  showSyncSettings={!managed}
                  allowCloudSubscription={allowCloudSubscription}
                />
              ) : selectedTab.id !== "refer-friends" || managed ? null : (
                <SettingsReferralLinkInput />
              )}
            </Stack>
          ) : text === "SHARED_LINKS" ? (
            <SharedLinks
              onBackButtonClicked={() => setText("MAIN")}
              licensePayload={licensePayload}
            />
          ) : text === resourceTypes.KB ? (
            <Stack space="4">
              <Column gapY="4">
                <BackButton
                  data-element-id="cloud-sync-kb-back-button"
                  onClick={() => {
                    setText("MAIN");
                  }}
                >
                  <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
                </BackButton>
                <Heading level={3} scale="xl" weight="bold">
                  <Trans id="yWH3P0" /* Knowledge Base */ />
                </Heading>
              </Column>
              <Column gap="4" padding="4" fill="mist" rounded="xl">
                <Row className="flex-row" gap="2">
                  <Paragraph leading="none" scale="base" weight="medium">
                    <Trans id="7FaY4u" /* Usage */ />
                  </Paragraph>
                  <Text
                    tone="bodyLight"
                    gap="2"
                    alignItems="center"
                    className="flex-row"
                  >
                    <span>
                      {LocalizedFileSizeFormatter(
                        syncStats?.totalKBUsageBytes || 0,
                      )}
                    </span>{" "}
                    {syncStats?.totalUsageBytes ? (
                      <Trans
                        id="4ZWIlk"
                        /* ({0}% of total usage) */ values={{
                          0: numberFormat.format(
                            ((syncStats?.totalKBUsageBytes || 0) /
                              syncStats.totalUsageBytes) *
                              100,
                          ),
                        }}
                      />
                    ) : null}
                  </Text>
                </Row>
                <Stack space="3">
                  <Box
                    textSize="sm"
                    tone="captionSlate"
                    className="dark:text-slate-300o"
                  >
                    <Trans
                      id="9PQi_F" /* This section shows storage used by your Knowledge Base (KB) documents. To add, or delete K... */
                    />
                  </Box>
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
                      variant="blue"
                      greyWhenDisabled="light"
                    >
                      <Trans id="1zanHO" /* Open Knowledge Base */ />
                    </Button>
                  </div>
                </Stack>
              </Column>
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
            <Stack textAlign="center" tone="error" py="4">
              <Trans id="49_2RF" /* Please login to see this page. */ />
            </Stack>
          ) : (
            <Stack layout="column" gap="4">
              <Heading level={3} scale="xl" weight="bold">
                <Trans id="UbVRmW" /* Cloud Sync & Backup */ />
              </Heading>
              <Box mx="auto" maxWidth="sm">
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
                    /* By signing up, you agree to our <0>Privacy Policy</0> and <1>Terms of Service</1>. */ components={{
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
              </Box>
            </Stack>
          )}
        </div>
      )}
    </div>
  );
}
