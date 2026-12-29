import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { CloudSyncTabPanel } from "./CloudSyncTabPanel.tsx";
import { KnowledgeBaseSyncView } from "./KnowledgeBaseSyncView.tsx";
import { ConfirmPhraseField } from "./ConfirmPhraseField.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { TabBar } from "../../shared/ui/TabBar.tsx";
import { useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import { resourceTypes } from "../backup/dataTypes.ts";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { useHostedUser } from "./HostedUserProvider.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { CloudSyncSettings } from "./CloudSyncSettings.tsx";
import { CloudAccountSettings } from "./CloudAccountSettings.tsx";
import { ReferralSettings } from "./ReferralSettings.tsx";
import { SharedLinks } from "./SharedLinks.tsx";
import { CloudFiles } from "./CloudFiles.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Row } from "../../shared/ui/Row.tsx";

import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.tsx";

import { Box } from "../../shared/ui/Box.tsx";
import { ConfirmCancelButton } from "./ui/ConfirmCancelButton.tsx";
import { ConfirmWarningIcon } from "./ui/ConfirmWarningIcon.tsx";
import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";

import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.tsx";
import { CloudSyncBackupHeading } from "./CloudSyncTabListElements.tsx";
import type { LicensePayload } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface CloudSyncTabContentProps {
  selectedTab: { label: string; id: string };
  isDeleteDialogOpen: boolean;
  loading: boolean;
  confirmPhrase: string;
  confirmText: string;
  setConfirmText: Dispatch<SetStateAction<string>>;
  isBusy: boolean;
  deleteAllCloudData: () => void;
  setShowClearAllWarning: Dispatch<SetStateAction<boolean>>;
  managed: boolean | undefined;
  showKBTab: boolean;
  handleChangeType: (dataType: string) => void;
  cloudTokenPayload: Record<string, any>;
  setActiveView: Dispatch<SetStateAction<string>>;
  tabList: { label: string; id: string }[];
  setSelectedTab: Dispatch<SetStateAction<{ label: string; id: string }>>;
  allowCloudSubscription: boolean;
}

function CloudSyncTabContent({
  selectedTab,
  isDeleteDialogOpen,
  loading,
  confirmPhrase,
  confirmText,
  setConfirmText,
  isBusy,
  deleteAllCloudData,
  setShowClearAllWarning,
  managed,
  showKBTab,
  handleChangeType,
  cloudTokenPayload,
  setActiveView,
  tabList,
  setSelectedTab,
  allowCloudSubscription,
}: CloudSyncTabContentProps) {
  if (selectedTab.id === "cloud-data")
    return (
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
                <ConfirmPhraseField
                  elementId="cloud-sync-clear-all-confirm-input"
                  instructions={
                    <Trans
                      id="3reH7m"
                      /* To confirm, type <0>"{confirmPhrase}"</0> in the box below: */ values={{
                        confirmPhrase,
                      }}
                      components={{
                        0: <b />,
                      }}
                    />
                  }
                  value={confirmText}
                  onValueChange={setConfirmText}
                  disabled={loading || isBusy}
                />
                <Row gap="2">
                  <DestructiveConfirmButton
                    data-element-id="cloud-sync-clear-all-confirm-button"
                    type="button"
                    onClick={() => deleteAllCloudData()}
                    disabled={
                      loading || isBusy || confirmText.trim().toLowerCase() !== confirmPhrase
                    }
                  >
                    <Text opacity={isBusy ? "none" : undefined}>
                      <Trans id="dz1nHT" /* Yes, Clear all storage */ />
                    </Text>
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
          setShowSharedLinksManagement={() => setActiveView("SHARED_LINKS")}
          setShowRecentlyDeleted={() => {
            setActiveView("RECENTLY_DELETED");
          }}
          onSwitchToAccountSettings={() => {
            const accountTab = tabList.find((tab) => tab.id === "account-settings");
            if (accountTab) {
              setSelectedTab(accountTab);
            }
          }}
        />
      </>
    );
  if (selectedTab.id === "account-settings")
    return (
      <CloudAccountSettings
        cloudUser={cloudTokenPayload?.user}
        showSyncSettings={!managed}
        allowCloudSubscription={allowCloudSubscription}
      />
    );
  if (selectedTab.id !== "refer-friends" || managed) return null;
  return <ReferralSettings />;
}

interface CloudSyncTabListProps {
  licensePayload: LicensePayload;
  allowCloudSubscription: boolean;
  onNavigateToKB: () => void;
}

export function CloudSyncTabList({
  licensePayload,
  allowCloudSubscription,
  onNavigateToKB,
}: CloudSyncTabListProps) {
  const [activeView, setActiveView] = useState("MAIN");
  const { i18n }: any = useLingui();
  const numberFormat = new Intl.NumberFormat(i18n.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  });
  const { resetUserSettings, scheduleSync, syncStats } = useSession();
  const chatRuntimeContext = useChatRuntimeContext();
  const { user, cloudTokenPayload, loadCloudSyncTokenFromCookie } = useHostedUser();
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
    serverHostConfig?.managed && !serverHostConfig.allowGuests && !serverHostConfig.allowUserAPIKey;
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
    !serverHostConfig.managed || serverHostConfig?.externalAuthConfig?.type === "setapp";
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [dataType, setDataType] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const handleChangeType = async (dataType: string) => {
    setActiveView(dataType);
    setDataType(dataType);
    setErrorMessage(null);
    setIsDeleteDialogOpen(false);
    setIsBusy(false);
  };
  useEffect(() => {
    if (!isDeleteDialogOpen) {
      setConfirmText("");
    }
  }, [isDeleteDialogOpen]);
  const deleteAllCloudData = async () => {
    setLoading(true);
    setErrorMessage(null);
    setIsBusy(true);
    try {
      if (
        !(
          await fetchAsCloudUser(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) + "/api/cloud/storage/delete",
            {
              method: "POST",
              body: {
                isDeleteAll: true,
              },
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
      setIsDeleteDialogOpen(false);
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
                    setIsDeleteDialogOpen(false);
                  }}
                />
              )}
              {errorMessage ? (
                <Text as="div" tone="error">
                  {errorMessage}
                </Text>
              ) : null}
              <CloudSyncTabContent
                selectedTab={selectedTab}
                isDeleteDialogOpen={isDeleteDialogOpen}
                loading={loading}
                confirmPhrase={confirmPhrase}
                confirmText={confirmText}
                setConfirmText={setConfirmText}
                isBusy={isBusy}
                deleteAllCloudData={deleteAllCloudData}
                setShowClearAllWarning={setIsDeleteDialogOpen}
                managed={managed}
                showKBTab={showKBTab}
                handleChangeType={handleChangeType}
                cloudTokenPayload={cloudTokenPayload}
                setActiveView={setActiveView}
                tabList={tabList}
                setSelectedTab={setSelectedTab}
                allowCloudSubscription={allowCloudSubscription}
              />
            </Stack>
          ) : activeView === "SHARED_LINKS" ? (
            <SharedLinks
              onBackButtonClicked={() => setActiveView("MAIN")}
              licensePayload={licensePayload}
            />
          ) : activeView === resourceTypes.KB ? (
            <KnowledgeBaseSyncView
              setActiveView={setActiveView}
              syncStats={syncStats}
              numberFormat={numberFormat}
              onNavigateToKB={onNavigateToKB}
            />
          ) : activeView === "RECENTLY_DELETED" ? (
            <CloudFiles
              onBackButtonClicked={() => setActiveView("MAIN")}
              dataType={resourceTypes.RECENTLY_DELETED}
            />
          ) : activeView === dataType ? (
            <CloudFiles onBackButtonClicked={() => setActiveView("MAIN")} dataType={dataType} />
          ) : null}
        </div>
      ) : (
        <CloudSyncTabPanel
          serverHostConfig={serverHostConfig}
          user={user}
          managed={managed}
          allowChangeEmail={allowChangeEmail}
          licensePayload={licensePayload}
          loadCloudSyncTokenFromCookie={loadCloudSyncTokenFromCookie}
          scheduleSync={scheduleSync}
        />
      )}
    </div>
  );
}
