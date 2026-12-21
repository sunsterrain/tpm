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
import { ChatUtilitiesApi, HostedUserProviderApi, LinguiCore, DatabaseIconApi, LinguiReact, ReactIconsMediumPackApi, UserOutlineIconApi, AccountSecuritySectionApi, CloudOutlineIconApi, AccountApi, SunIconApi, LockIconApi, LinkedDeviceManagementApi, ReactHotToast, SettingsGearIconApi, QuotationAndChatIconsSection1, PaletteIconApi, CommandKeyIconApi, WidthHeightView, SpeechVolumeSettingsApi, MicrophoneIconApi, RecordingApi, ModelContextProtocolIconApi, QuotationAndChatIconsApi, eO, PuzzlePieceIconApi } from "../SettingsPanel.jsx";
import { SettingsPanelView2 } from "./SettingsPanelView2.jsx";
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
  onNavigateToKB
}) {
  let {
      showLicenseKeyButton
    } = (0, ChatUtilitiesApi.uN)(hostConfig),
    {
      user
    } = (0, HostedUserProviderApi.y)(),
    N = user || hostConfig.currentUser,
    k = !!hostConfig.managed && !hostConfig.allowGuests && !!N && "anonymous" !== N.externalUserID;
  return <div className={"text-sm max-w-4xl"}>
      {<SettingsPanelView2 sections={[{
      label: LinguiCore.f._({
        id: "FMUJSP"
      }),
      type: "group-header"
    }, {
      id: "data",
      label: LinguiCore.f._({
        id: "2BpVx_"
      }),
      icon: DatabaseIcon,
      renderSection: () => <div>
                  {[<DataSettings userDataStoreRef={userDataStoreRef} title={""} onImportData={onImportData} allowImportFromOpenAI={(0, ChatUtilitiesApi.isChatFeatureEnabled)("importFromOpenAI", hostConfig.chatFeatures)} onViewArchivedChats={onViewArchivedChats} />, showManageSharedLinks ? <div className={"my-4"}>
                        {[<h3 className={"text-xl font-bold"}>
                            {<LinguiReact.O id={"xMp08Q"} />}
                          </h3>, <button data-element-id={"settings-data-manage-shared-links-button"} type={"button"} className={"mt-2 inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"} onClick={onOpenManageSharedLinks}>
                            {[<ReactIconsMediumPackApi.n className={"me-2 h-5 w-5 text-white/90 group-hover:text-white"} aria-hidden={"true"} />, <span>{<LinguiReact.O id={"2Q43sq"} />}</span>]}
                          </button>]}
                      </div> : null, <StorageStatsReportToggleButtonView />]}
                </div>
    }, ...(k ? [{
      id: "account",
      label: LinguiCore.f._({
        id: "AeXO77"
      }),
      icon: UserOutlineIcon,
      renderSection: () => <AccountSecuritySectionApi.f showSecurity={true} key={user?.id || ""} />
    }] : []), {
      hideLabel: true,
      id: "cloud-sync",
      label: LinguiCore.f._({
        id: "UbVRmW"
      }),
      icon: CloudOutlineIcon,
      renderSection: () => <AccountApi.f licensePayload={licensePayload} allowCloudSubscription={allowCloudSubscription} onNavigateToKB={onNavigateToKB} />
    }, ...(hostConfig.hasUsageLimits && hostConfig.currentUser?.id ? [{
      id: "usage",
      label: LinguiCore.f._({
        id: "7FaY4u"
      }),
      icon: SunIcon,
      renderSection: () => <UserIDView />
    }] : []), ...(showLicenseKeyButton ? [{
      id: "license",
      label: LinguiCore.f._({
        id: "x2eJEV"
      }),
      icon: LockIcon,
      renderSection: () => <LinkedDeviceManagementApi.f licenseError={licenseError} verifyLicenseKey={verifyLicenseKey} licensePayload={licensePayload} onActivated={() => {
        ReactHotToast.c.success(LinguiCore.f._({
          id: "iYRN9M"
        }));
      }} onBuyOrUpgrade={onBuyOrUpgrade} />
    }] : []), {
      label: LinguiCore.f._({
        id: "Q6hhn8"
      }),
      type: "group-header"
    }, {
      id: "general",
      label: LinguiCore.f._({
        id: "Weq9zb"
      }),
      icon: SettingsGearIcon,
      renderSection: () => <SettingsGeneralSoundNotificationsToggleView showSuggestKeywords={(0, ChatUtilitiesApi.isChatFeatureEnabled)("useAutoSuggestKeywords", hostConfig.chatFeatures)} />
    }, {
      id: "message-display",
      label: LinguiCore.f._({
        id: "_pAZpF"
      }),
      icon: QuotationAndChatIconsSection1.f,
      renderSection: () => <SettingsDisplayStreamToggleView />
    }, {
      id: "appearance",
      label: LinguiCore.f._({
        id: "aAIQg2"
      }),
      icon: PaletteIcon,
      renderSection: () => <SettingsAppearanceThemeSelectView isOrg={hostConfig.managed} onClickChangeSidebarColor={() => {
        onStartChangeApparanceSettings?.(), setTimeout(() => {
          setOpenSidebarColorPopup(true);
        }, 400);
      }} />
    }, {
      id: "keyboard-shortcuts",
      label: LinguiCore.f._({
        id: "h7MgpO"
      }),
      icon: CommandKeyIcon,
      renderSection: () => <SettingsShortcutsKeySelectView />
    }, ...((0, ChatUtilitiesApi.isChatFeatureEnabled)("textToSpeech", hostConfig.chatFeatures) ? [{
      id: "text-to-speech",
      label: LinguiCore.f._({
        id: "TTBVi5"
      }),
      icon: WidthHeightView,
      renderSection: () => <SpeechVolumeSettingsApi.f showOpenAI={!hostConfig?.managed || (0, ChatUtilitiesApi.isChatFeatureEnabled)("useOpenAITextToSpeech", hostConfig?.chatFeatures)} showElevenLabs={!hostConfig?.managed || (0, ChatUtilitiesApi.isChatFeatureEnabled)("useElevenLabsTextToSpeech", hostConfig?.chatFeatures)} />
    }] : []), ...((0, ChatUtilitiesApi.isChatFeatureEnabled)("voiceInput", hostConfig.chatFeatures) ? [{
      id: "voice-input",
      label: LinguiCore.f._({
        id: "8YQMY4"
      }),
      icon: MicrophoneIcon,
      renderSection: () => <RecordingApi.f showTitle={false} showRecord={false} />
    }] : []), ...(hostConfig.managed ? hostConfig.externalAuthConfig?.type === "setapp" ? [{
      label: LinguiCore.f._({
        id: "JiIKww"
      }),
      type: "group-header"
    }, {
      id: "mcp",
      label: LinguiCore.f._({
        id: "9AemJ7"
      }),
      icon: ModelContextProtocolIcon,
      renderSection: () => <SettingsMcpSetupButtonView onPluginShortcutClick={onPluginShortcutClick} />
    }, {
      id: "internal-prompts",
      label: LinguiCore.f._({
        id: "jciWez"
      }),
      icon: QuotationAndChatIcons,
      renderSection: () => <SettingsPanelView />
    }, {
      id: "extensions",
      label: LinguiCore.f._({
        id: "COlIpI"
      }),
      icon: eO,
      renderSection: () => <SettingsExtensionsLearnMoreLinkView />
    }] : [] : [{
      label: LinguiCore.f._({
        id: "JiIKww"
      }),
      type: "group-header"
    }, {
      id: "mcp",
      label: LinguiCore.f._({
        id: "9AemJ7"
      }),
      icon: ModelContextProtocolIcon,
      renderSection: () => <SettingsMcpSetupButtonView onPluginShortcutClick={onPluginShortcutClick} />
    }, {
      id: "internal-prompts",
      label: LinguiCore.f._({
        id: "jciWez"
      }),
      icon: QuotationAndChatIcons,
      renderSection: () => <SettingsPanelView />
    }, {
      id: "extensions",
      label: LinguiCore.f._({
        id: "COlIpI"
      }),
      icon: PuzzlePieceIcon,
      renderSection: () => <SettingsExtensionsLearnMoreLinkView />
    }])]} />}
    </div>;
}
