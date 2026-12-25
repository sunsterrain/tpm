import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { QuotationAndChatIcons } from "../icons/QuotationAndChatIcons.jsx";
import { ModelContextProtocolIcon } from "../icons/ModelContextProtocolIcon.jsx";
import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import { CommandKeyIcon } from "../icons/CommandKeyIcon.jsx";
import { PaletteIcon } from "../icons/PaletteIcon.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { LockIcon } from "../icons/LockIcon.jsx";
import { SunIcon } from "../icons/SunIcon.jsx";
import { CloudOutlineIcon } from "../icons/CloudOutlineIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { DatabaseIcon } from "../icons/DatabaseIcon.jsx";
import { DocumentSpeakerIcon, SettingsPanelIcon } from "../SettingsPanel.jsx";
import { Recording } from "../Recording.jsx";
import { SpeechVolumeSettings } from "../audio/SpeechVolumeSettings.jsx";
import { ChatSparkleIcon } from "../icons/QuotationAndChatIcons.jsx";
import { LinkedDeviceManagement } from "../account/LinkedDeviceManagement.jsx";
import { Account } from "../Account.jsx";
import { AccountSecuritySection } from "../account/AccountSecuritySection.jsx";
import { ShareOutlineIcon } from "../icons/ReactIconsMediumPack.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import {
  getApiKeyButtonVisibility,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { SettingsNavigation } from "./SettingsNavigation.jsx";
import { DataSettings } from "./DataSettings.jsx";
import { StorageStatsReportToggleButton } from "./StorageStatsReportToggleButton.jsx";
import { UsageLimitProgress } from "./UsageLimitProgress.jsx";
import { SettingsGeneralSoundNotificationsToggle } from "./SettingsGeneralSoundNotificationsToggle.jsx";
import { SettingsDisplayStreamToggle } from "./SettingsDisplayStreamToggle.jsx";
import { SettingsAppearanceThemeSelect } from "./SettingsAppearanceThemeSelect.jsx";
import { SettingsShortcutsKeySelect } from "./SettingsShortcutsKeySelect.jsx";
import { SettingsMcpSetupButton } from "./SettingsMcpSetupButton.jsx";
import { SettingsPanelView } from "./SettingsPanelView.jsx";
import { SettingsExtensionsLearnMoreLink } from "./SettingsExtensionsLearnMoreLink.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { Box } from "../components/ui/Box.jsx";
export function SettingsPanelContent({
  userDataStoreRef,
  onStartChangeApparanceSettings,
  hostConfig,
  onImportData,
  setOpenSidebarColorPopup,
  onOpenManageSharedLinks,
  showManageSharedLinks,
  licensePayload,
  allowCloudSubscription,
  licenseError,
  verifyLicenseKey,
  onBuyOrUpgrade,
  onViewArchivedChats,
  onPluginShortcutClick,
  onNavigateToKB,
}) {
  const { showLicenseKeyButton } = getApiKeyButtonVisibility(hostConfig);
  const { user } = useHostedUser();
  const user2 = user || hostConfig.currentUser;
  const isMissing =
    !!hostConfig.managed &&
    !hostConfig.allowGuests &&
    !!user2 &&
    user2.externalUserID !== "anonymous";
  return (
    <Box textSize="sm" maxWidth="4xl">
      <SettingsNavigation
        sections={[
          {
            label: i18n._({
              id: "FMUJSP" /* Account & Data */,
            }),
            type: "group-header",
          },
          {
            id: "data",
            label: i18n._({
              id: "2BpVx_" /* App Data & Storage */,
            }),
            icon: DatabaseIcon,
            renderSection: () => (
              <div>
                <DataSettings
                  userDataStoreRef={userDataStoreRef}
                  title={""}
                  onImportData={onImportData}
                  allowImportFromOpenAI={isChatFeatureEnabled(
                    "importFromOpenAI",
                    hostConfig.chatFeatures,
                  )}
                  onViewArchivedChats={onViewArchivedChats}
                />
                {showManageSharedLinks ? (
                  <Stack my="4">
                    <Heading level={3} scale="xl" weight="bold">
                      <Trans id="xMp08Q" /* Shared Data */ />
                    </Heading>
                    <ActionButton
                      data-element-id="settings-data-manage-shared-links-button"
                      type="button"
                      transition="colors"
                      padding="mini"
                      disabledCursor
                      className="mt-2"
                      onClick={onOpenManageSharedLinks}
                    >
                      <ShareOutlineIcon
                        className="me-2 h-5 w-5 text-white/90 group-hover:text-white"
                        aria-hidden="true"
                      />
                      <span>
                        <Trans id="2Q43sq" /* Manage Shared Links */ />
                      </span>
                    </ActionButton>
                  </Stack>
                ) : null}
                <StorageStatsReportToggleButton />
              </div>
            ),
          },
          ...(isMissing
            ? [
                {
                  id: "account",
                  label: i18n._({
                    id: "AeXO77" /* Account */,
                  }),
                  icon: UserOutlineIcon,
                  renderSection: () => (
                    <AccountSecuritySection
                      showSecurity={true}
                      key={user?.id || ""}
                    />
                  ),
                },
              ]
            : []),
          {
            hideLabel: true,
            id: "cloud-sync",
            label: i18n._({
              id: "UbVRmW" /* Cloud Sync & Backup */,
            }),
            icon: CloudOutlineIcon,
            renderSection: () => (
              <Account
                licensePayload={licensePayload}
                allowCloudSubscription={allowCloudSubscription}
                onNavigateToKB={onNavigateToKB}
              />
            ),
          },
          ...(hostConfig.hasUsageLimits && hostConfig.currentUser?.id
            ? [
                {
                  id: "usage",
                  label: i18n._({
                    id: "7FaY4u" /* Usage */,
                  }),
                  icon: SunIcon,
                  renderSection: () => <UsageLimitProgress />,
                },
              ]
            : []),
          ...(showLicenseKeyButton
            ? [
                {
                  id: "license",
                  label: i18n._({
                    id: "x2eJEV" /* License key */,
                  }),
                  icon: LockIcon,
                  renderSection: () => (
                    <LinkedDeviceManagement
                      licenseError={licenseError}
                      verifyLicenseKey={verifyLicenseKey}
                      licensePayload={licensePayload}
                      onActivated={() => {
                        toast.success(
                          i18n._({
                            id: "iYRN9M" /* License activated successfully! */,
                          }),
                        );
                      }}
                      onBuyOrUpgrade={onBuyOrUpgrade}
                    />
                  ),
                },
              ]
            : []),
          {
            label: i18n._({
              id: "Q6hhn8" /* Preferences */,
            }),
            type: "group-header",
          },
          {
            id: "general",
            label: i18n._({
              id: "Weq9zb" /* General */,
            }),
            icon: SettingsGearIcon,
            renderSection: () => (
              <SettingsGeneralSoundNotificationsToggle
                showSuggestKeywords={isChatFeatureEnabled(
                  "useAutoSuggestKeywords",
                  hostConfig.chatFeatures,
                )}
              />
            ),
          },
          {
            id: "message-display",
            label: i18n._({
              id: "_pAZpF" /* Message Display */,
            }),
            icon: ChatSparkleIcon,
            renderSection: () => <SettingsDisplayStreamToggle />,
          },
          {
            id: "appearance",
            label: i18n._({
              id: "aAIQg2" /* Appearance */,
            }),
            icon: PaletteIcon,
            renderSection: () => (
              <SettingsAppearanceThemeSelect
                isOrg={hostConfig.managed}
                onClickChangeSidebarColor={() => {
                  onStartChangeApparanceSettings?.();
                  setTimeout(() => {
                    setOpenSidebarColorPopup(true);
                  }, 400);
                }}
              />
            ),
          },
          {
            id: "keyboard-shortcuts",
            label: i18n._({
              id: "h7MgpO" /* Keyboard Shortcuts */,
            }),
            icon: CommandKeyIcon,
            renderSection: () => <SettingsShortcutsKeySelect />,
          },
          ...(isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures)
            ? [
                {
                  id: "text-to-speech",
                  label: i18n._({
                    id: "TTBVi5" /* Text-to-speech */,
                  }),
                  icon: DocumentSpeakerIcon,
                  renderSection: () => (
                    <SpeechVolumeSettings
                      showOpenAI={
                        !hostConfig?.managed ||
                        isChatFeatureEnabled(
                          "useOpenAITextToSpeech",
                          hostConfig?.chatFeatures,
                        )
                      }
                      showElevenLabs={
                        !hostConfig?.managed ||
                        isChatFeatureEnabled(
                          "useElevenLabsTextToSpeech",
                          hostConfig?.chatFeatures,
                        )
                      }
                    />
                  ),
                },
              ]
            : []),
          ...(isChatFeatureEnabled("voiceInput", hostConfig.chatFeatures)
            ? [
                {
                  id: "voice-input",
                  label: i18n._({
                    id: "8YQMY4" /* Voice Input */,
                  }),
                  icon: MicrophoneIcon,
                  renderSection: () => (
                    <Recording showTitle={false} showRecord={false} />
                  ),
                },
              ]
            : []),
          ...(hostConfig.managed
            ? hostConfig.externalAuthConfig?.type === "setapp"
              ? [
                  {
                    label: i18n._({
                      id: "JiIKww" /* Advanced Settings */,
                    }),
                    type: "group-header",
                  },
                  {
                    id: "mcp",
                    label: i18n._({
                      id: "9AemJ7" /* Model Context Protocol */,
                    }),
                    icon: ModelContextProtocolIcon,
                    renderSection: () => (
                      <SettingsMcpSetupButton
                        onPluginShortcutClick={onPluginShortcutClick}
                      />
                    ),
                  },
                  {
                    id: "internal-prompts",
                    label: i18n._({
                      id: "jciWez" /* Internal prompts */,
                    }),
                    icon: QuotationAndChatIcons,
                    renderSection: () => <SettingsPanelView />,
                  },
                  {
                    id: "extensions",
                    label: i18n._({
                      id: "COlIpI" /* Extensions */,
                    }),
                    icon: SettingsPanelIcon,
                    renderSection: () => <SettingsExtensionsLearnMoreLink />,
                  },
                ]
              : []
            : [
                {
                  label: i18n._({
                    id: "JiIKww" /* Advanced Settings */,
                  }),
                  type: "group-header",
                },
                {
                  id: "mcp",
                  label: i18n._({
                    id: "9AemJ7" /* Model Context Protocol */,
                  }),
                  icon: ModelContextProtocolIcon,
                  renderSection: () => (
                    <SettingsMcpSetupButton
                      onPluginShortcutClick={onPluginShortcutClick}
                    />
                  ),
                },
                {
                  id: "internal-prompts",
                  label: i18n._({
                    id: "jciWez" /* Internal prompts */,
                  }),
                  icon: QuotationAndChatIcons,
                  renderSection: () => <SettingsPanelView />,
                },
                {
                  id: "extensions",
                  label: i18n._({
                    id: "COlIpI" /* Extensions */,
                  }),
                  icon: PuzzlePieceIcon,
                  renderSection: () => <SettingsExtensionsLearnMoreLink />,
                },
              ]),
        ]}
      />
    </Box>
  );
}
