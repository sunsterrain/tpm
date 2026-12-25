import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.jsx";
import { ChatSparkleIcon } from "../../shared/icons/ChatSparkleIcon.jsx";
import { QuoteBubbleIcon } from "../../shared/icons/QuoteBubbleIcon.jsx";
import { ModelContextProtocolIcon } from "../../shared/icons/ModelContextProtocolIcon.jsx";
import { MicrophoneIcon } from "../../shared/icons/MicrophoneIcon.jsx";
import { CommandKeyIcon } from "../../shared/icons/CommandKeyIcon.jsx";
import { PaletteIcon } from "../../shared/icons/PaletteIcon.jsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.jsx";
import { UnlockIcon } from "../../shared/icons/UnlockIcon.jsx";
import { SunIcon } from "../../shared/icons/SunIcon.jsx";
import { CloudOutlineIcon } from "../../shared/icons/CloudOutlineIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { DatabaseIcon } from "../../shared/icons/DatabaseIcon.jsx";
import { ExtensionsIcon } from "../../shared/icons/ExtensionsIcon.jsx";
import { DocumentSpeakerIcon } from "../../shared/icons/DocumentSpeakerIcon.jsx";
import { Recording } from "../speech/Recording.jsx";
import { SpeechVolumeSettings } from "../speech/SpeechVolumeSettings.jsx";
import { LinkedDeviceManagement } from "../account/LinkedDeviceManagement.jsx";
import { Account } from "../account/Account.jsx";
import { AccountSecuritySection } from "../account/AccountSecuritySection.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { getApiKeyButtonVisibility } from "../providers/providerTools.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { SettingsNavigation } from "./SettingsNavigation.jsx";
import { DataSettings } from "./DataSettings.jsx";
import { StorageStats } from "./StorageStats.jsx";
import { UsageLimitProgress } from "./UsageLimitProgress.jsx";
import { GeneralPreferences } from "./GeneralPreferences.jsx";
import { ResponseDisplaySettings } from "./ResponseDisplaySettings.jsx";
import { AppearanceSettings } from "./AppearanceSettings.jsx";
import { ShortcutSettings } from "./ShortcutSettings.jsx";
import { McpSettings } from "./McpSettings.jsx";
import { SettingsPanelView } from "./SettingsPanelView.jsx";
import { ExtensionSettings } from "./ExtensionSettings.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import {
  SettingsDataManageSharedLinksButton,
  SettingsShareIcon,
} from "./SettingsPanelContentElements.jsx";

export function SettingsPanelContent({
  userDataStoreRef,
  onStartChangeApparanceSettings,
  hostConfig,
  onImportData,
  setIsSidebarColorDialogOpen,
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
  const currentUser = user || hostConfig.currentUser;
  const isMissing =
    !!hostConfig.managed &&
    !hostConfig.allowGuests &&
    !!currentUser &&
    currentUser.externalUserID !== "anonymous";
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
                    <SettingsDataManageSharedLinksButton
                      data-element-id="settings-data-manage-shared-links-button"
                      type="button"
                      onClick={onOpenManageSharedLinks}
                    >
                      <SettingsShareIcon aria-hidden="true" />
                      <span>
                        <Trans id="2Q43sq" /* Manage Shared Links */ />
                      </span>
                    </SettingsDataManageSharedLinksButton>
                  </Stack>
                ) : null}
                <StorageStats />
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
                    <AccountSecuritySection showSecurity={true} key={user?.id || ""} />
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
                  icon: UnlockIcon,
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
              <GeneralPreferences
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
            renderSection: () => <ResponseDisplaySettings />,
          },
          {
            id: "appearance",
            label: i18n._({
              id: "aAIQg2" /* Appearance */,
            }),
            icon: PaletteIcon,
            renderSection: () => (
              <AppearanceSettings
                isOrg={hostConfig.managed}
                onClickChangeSidebarColor={() => {
                  onStartChangeApparanceSettings?.();
                  setTimeout(() => {
                    setIsSidebarColorDialogOpen(true);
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
            renderSection: () => <ShortcutSettings />,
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
                        isChatFeatureEnabled("useOpenAITextToSpeech", hostConfig?.chatFeatures)
                      }
                      showElevenLabs={
                        !hostConfig?.managed ||
                        isChatFeatureEnabled("useElevenLabsTextToSpeech", hostConfig?.chatFeatures)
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
                  renderSection: () => <Recording showTitle={false} showRecord={false} />,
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
                      <McpSettings onPluginShortcutClick={onPluginShortcutClick} />
                    ),
                  },
                  {
                    id: "internal-prompts",
                    label: i18n._({
                      id: "jciWez" /* Internal prompts */,
                    }),
                    icon: QuoteBubbleIcon,
                    renderSection: () => <SettingsPanelView />,
                  },
                  {
                    id: "extensions",
                    label: i18n._({
                      id: "COlIpI" /* Extensions */,
                    }),
                    icon: ExtensionsIcon,
                    renderSection: () => <ExtensionSettings />,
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
                    <McpSettings onPluginShortcutClick={onPluginShortcutClick} />
                  ),
                },
                {
                  id: "internal-prompts",
                  label: i18n._({
                    id: "jciWez" /* Internal prompts */,
                  }),
                  icon: QuoteBubbleIcon,
                  renderSection: () => <SettingsPanelView />,
                },
                {
                  id: "extensions",
                  label: i18n._({
                    id: "COlIpI" /* Extensions */,
                  }),
                  icon: PuzzlePieceIcon,
                  renderSection: () => <ExtensionSettings />,
                },
              ]),
        ]}
      />
    </Box>
  );
}
