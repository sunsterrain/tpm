import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { TabBar } from "../../shared/ui/TabBar.jsx";
import { useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.js";
import { resourceTypes } from "../backup/dataTypes.js";
import { getApiOrigin } from "../../services/api/appUrls.js";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { CloudSyncSettings } from "./CloudSyncSettings.jsx";
import { SettingsCloudAccountSyncButton } from "./SettingsCloudAccountSyncButton.jsx";
import { SettingsReferralLinkInput } from "./SettingsReferralLinkInput.jsx";
import { SharedLinks } from "./SharedLinks.jsx";
import { CloudFiles } from "./CloudFiles.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RedBlock } from "../../shared/ui/common/RedBlock.jsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.jsx";
import { SmallSlateCaption } from "../../shared/ui/common/SmallSlateCaption.jsx";
import { BackButton } from "../../shared/ui/blocks/BackButton.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { ConfirmCancelButton } from "../../shared/ui/buttons/ConfirmCancelButton.jsx";
import { ConfirmInputField } from "../../shared/ui/fields/ConfirmInputField.jsx";
import { ConfirmWarningIcon } from "../../shared/ui/icons/ConfirmWarningIcon.jsx";
import { DestructiveConfirmButton } from "../../shared/ui/buttons/DestructiveConfirmButton.jsx";
import { MistPanel } from "../../shared/ui/layout/MistPanel.jsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.jsx";
import {
  CloudSyncBackupHeading,
  OfTotalUsageText,
} from "./CloudSyncTabListElements.jsx";

export function CloudSyncTabList({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}) {
  const [activeView, setActiveView] = useState("MAIN");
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
  const [errorMessage, setErrorMessage] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [dataType, setDataType] = useState(null);
  const [isDeleteDialogOpen, setShowClearAllWarning] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const handleChangeType = async (dataType) => {
    setActiveView(dataType);
    setDataType(dataType);
    setErrorMessage(null);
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
    setErrorMessage(null);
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
        setErrorMessage(i18n._(somethingWentWrongMessage));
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
      setErrorMessage(i18n._(somethingWentWrongMessage));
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
          {activeView === "MAIN" ? (
            <Stack gap="4" layout="column">
              <CloudSyncBackupHeading>
                <Trans id="UbVRmW" /* Cloud Sync & Backup */ />
              </CloudSyncBackupHeading>
              {managed ? null : (
                <TabBar
                  data-element-id="cloud-sync-tab-list"
                  tabList={tabList}
                  selectedTab={selectedTab}
                  setSelectedTab={(selectedTab) => {
                    setSelectedTab(selectedTab);
                    setErrorMessage(null);
                    setShowClearAllWarning(false);
                  }}
                />
              )}
              {errorMessage ? <RedBlock>{errorMessage}</RedBlock> : null}
              {selectedTab.id === "cloud-data" ? (
                <>
                  {isDeleteDialogOpen ? (
                    <WarningConfirmCard opacity={loading ? "muted" : undefined}>
                      <Row align="start" gap="3">
                        <ConfirmWarningIcon aria-hidden="true" />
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
                            <ConfirmInputField
                              data-element-id="cloud-sync-clear-all-confirm-input"
                              type="text"
                              value={confirmText}
                              onChange={(event) =>
                                setConfirmText(event.target.value)
                              }
                              disabled={loading || isBusy}
                            />
                          </Stack>
                          <Row gap="2">
                            <DestructiveConfirmButton
                              data-element-id="cloud-sync-clear-all-confirm-button"
                              type="button"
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
                            </DestructiveConfirmButton>
                            <ConfirmCancelButton
                              data-element-id="cloud-sync-clear-all-cancel-button"
                              type="button"
                              onClick={() => {
                                setShowClearAllWarning(false);
                                setConfirmText("");
                              }}
                              disabled={loading || isBusy}
                            >
                              <Trans id="dEgA5A" /* Cancel */ />
                            </ConfirmCancelButton>
                          </Row>
                        </YellowNoticeColumn>
                      </Row>
                    </WarningConfirmCard>
                  ) : null}
                  <CloudSyncSettings
                    showSyncStorageStats={!managed}
                    showKBTab={showKBTab}
                    handleChangeType={handleChangeType}
                    setShowClearAllWarning={setShowClearAllWarning}
                    loading={loading}
                    cloudUser={cloudTokenPayload?.user}
                    setShowSharedLinksManagement={() =>
                      setActiveView("SHARED_LINKS")
                    }
                    setShowRecentlyDeleted={() => {
                      setActiveView("RECENTLY_DELETED");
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
          ) : activeView === "SHARED_LINKS" ? (
            <SharedLinks
              onBackButtonClicked={() => setActiveView("MAIN")}
              licensePayload={licensePayload}
            />
          ) : activeView === resourceTypes.KB ? (
            <Stack space="4">
              <Column gapY="4">
                <BackButton
                  data-element-id="cloud-sync-kb-back-button"
                  onClick={() => {
                    setActiveView("MAIN");
                  }}
                >
                  <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
                </BackButton>
                <Heading level={3} scale="xl" weight="bold">
                  <Trans id="yWH3P0" /* Knowledge Base */ />
                </Heading>
              </Column>
              <MistPanel>
                <Row className="flex-row" gap="2">
                  <Paragraph leading="none" scale="base" weight="medium">
                    <Trans id="7FaY4u" /* Usage */ />
                  </Paragraph>
                  <OfTotalUsageText>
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
                  </OfTotalUsageText>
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
                    <DestructiveConfirmButton
                      data-element-id="cloud-sync-open-kb-button"
                      onClick={() => {
                        onNavigateToKB();
                      }}
                      gap="2"
                      variant="blue"
                    >
                      <Trans id="1zanHO" /* Open Knowledge Base */ />
                    </DestructiveConfirmButton>
                  </div>
                </Stack>
              </MistPanel>
            </Stack>
          ) : activeView === "RECENTLY_DELETED" ? (
            <CloudFiles
              onBackButtonClicked={() => setActiveView("MAIN")}
              dataType={resourceTypes.RECENTLY_DELETED}
            />
          ) : activeView === dataType ? (
            <CloudFiles
              onBackButtonClicked={() => setActiveView("MAIN")}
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
