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
import { StorageStatsReportToggleButtonView } from "./StorageStatsReportToggleButtonView.jsx";
import { UserIDView } from "./UserIDView.jsx";
import { SettingsGeneralSoundNotificationsToggleView } from "./SettingsGeneralSoundNotificationsToggleView.jsx";
import { SettingsDisplayStreamToggleView } from "./SettingsDisplayStreamToggleView.jsx";
import { SettingsAppearanceThemeSelectView } from "./SettingsAppearanceThemeSelectView.jsx";
import { SettingsShortcutsKeySelectView } from "./SettingsShortcutsKeySelectView.jsx";
import { SettingsMcpSetupButtonView } from "./SettingsMcpSetupButtonView.jsx";
import { SettingsPanelView } from "./SettingsPanelView.jsx";
import { SettingsExtensionsLearnMoreLinkView } from "./SettingsExtensionsLearnMoreLinkView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function UserDataStoreRefOnStartChangeApparanceSettingsView({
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
  let { showLicenseKeyButton } = getApiKeyButtonVisibility(hostConfig),
    { user } = useHostedUser(),
    value = user || hostConfig.currentUser,
    isMissing =
      !!hostConfig.managed &&
      !hostConfig.allowGuests &&
      !!value &&
      value.externalUserID !== "anonymous";
  return (
    <div className="text-sm max-w-4xl">
      <SettingsNavigation
        sections={[
          {
            label: i18n._({
              id: "FMUJSP",
            }),
            type: "group-header",
          },
          {
            id: "data",
            label: i18n._({
              id: "2BpVx_",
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
                    <Text as="h3" scale="xl" weight="bold">
                      <Trans id="xMp08Q" />
                    </Text>
                    <Button
                      data-element-id="settings-data-manage-shared-links-button"
                      type="button"
                      variant="primary"
                      rounded="md"
                      weight="medium"
                      layout="inlineRow"
                      focusRing
                      transition="colors"
                      scale="sm"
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
                        <Trans id="2Q43sq" />
                      </span>
                    </Button>
                  </Stack>
                ) : null}
                <StorageStatsReportToggleButtonView />
              </div>
            ),
          },
          ...(isMissing
            ? [
                {
                  id: "account",
                  label: i18n._({
                    id: "AeXO77",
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
              id: "UbVRmW",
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
                    id: "7FaY4u",
                  }),
                  icon: SunIcon,
                  renderSection: () => <UserIDView />,
                },
              ]
            : []),
          ...(showLicenseKeyButton
            ? [
                {
                  id: "license",
                  label: i18n._({
                    id: "x2eJEV",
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
                            id: "iYRN9M",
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
              id: "Q6hhn8",
            }),
            type: "group-header",
          },
          {
            id: "general",
            label: i18n._({
              id: "Weq9zb",
            }),
            icon: SettingsGearIcon,
            renderSection: () => (
              <SettingsGeneralSoundNotificationsToggleView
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
              id: "_pAZpF",
            }),
            icon: ChatSparkleIcon,
            renderSection: () => <SettingsDisplayStreamToggleView />,
          },
          {
            id: "appearance",
            label: i18n._({
              id: "aAIQg2",
            }),
            icon: PaletteIcon,
            renderSection: () => (
              <SettingsAppearanceThemeSelectView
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
              id: "h7MgpO",
            }),
            icon: CommandKeyIcon,
            renderSection: () => <SettingsShortcutsKeySelectView />,
          },
          ...(isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures)
            ? [
                {
                  id: "text-to-speech",
                  label: i18n._({
                    id: "TTBVi5",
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
                    id: "8YQMY4",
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
                      id: "JiIKww",
                    }),
                    type: "group-header",
                  },
                  {
                    id: "mcp",
                    label: i18n._({
                      id: "9AemJ7",
                    }),
                    icon: ModelContextProtocolIcon,
                    renderSection: () => (
                      <SettingsMcpSetupButtonView
                        onPluginShortcutClick={onPluginShortcutClick}
                      />
                    ),
                  },
                  {
                    id: "internal-prompts",
                    label: i18n._({
                      id: "jciWez",
                    }),
                    icon: QuotationAndChatIcons,
                    renderSection: () => <SettingsPanelView />,
                  },
                  {
                    id: "extensions",
                    label: i18n._({
                      id: "COlIpI",
                    }),
                    icon: SettingsPanelIcon,
                    renderSection: () => (
                      <SettingsExtensionsLearnMoreLinkView />
                    ),
                  },
                ]
              : []
            : [
                {
                  label: i18n._({
                    id: "JiIKww",
                  }),
                  type: "group-header",
                },
                {
                  id: "mcp",
                  label: i18n._({
                    id: "9AemJ7",
                  }),
                  icon: ModelContextProtocolIcon,
                  renderSection: () => (
                    <SettingsMcpSetupButtonView
                      onPluginShortcutClick={onPluginShortcutClick}
                    />
                  ),
                },
                {
                  id: "internal-prompts",
                  label: i18n._({
                    id: "jciWez",
                  }),
                  icon: QuotationAndChatIcons,
                  renderSection: () => <SettingsPanelView />,
                },
                {
                  id: "extensions",
                  label: i18n._({
                    id: "COlIpI",
                  }),
                  icon: PuzzlePieceIcon,
                  renderSection: () => <SettingsExtensionsLearnMoreLinkView />,
                },
              ]),
        ]}
      />
    </div>
  );
}
