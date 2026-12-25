import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { UserGroupIcon } from "../icons/UserGroupIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import {
  workspaceTabTextOverrides,
  OutdentListIcon,
  BlocksIcon,
  ProcessorChipIcon,
  NetworkNodesIcon,
  NetworkNodesFilledIcon,
  UserGroupIcon as WidthHeightView27,
} from "../ChatPage.jsx";
import { GearIcon } from "../attachments/TrainingDataFileUploader.jsx";
import { BookmarkRibbonIcon } from "../icons/BookmarkRibbonIcon.jsx";
import { ChipIcon } from "../providers/ModelAndProviderIcons.jsx";
import {
  BookmarkBookIcon,
  RobotChatIcon,
  ChatBubbleDotsIcon,
  FillSecondaryfillView as Account_FillSecondaryfillView,
} from "../Account.jsx";
import {
  BookmarkBookIcon as ChatStorage_f,
  PlusIcon,
} from "../ChatStorage.jsx";
import { useTheme } from "../Theme.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useTextDirection } from "../i18n/TextDirectionHook.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { ChatBubbleIcon } from "./ChatBubbleIcon.jsx";
import { ChangelogButton } from "./ChangelogButton.jsx";
import { WorkspaceProfileButton } from "./WorkspaceProfileButton.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Row } from "../components/ui/Row.jsx";
import { CoverImage } from "../components/common/CoverImage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WorkspaceBar({
  onNewChatRequested,
  expandedMode = true,
  onOpenSidebar,
  onClickChat,
  setOpenCharacterList,
  setOpenGlobalModelSettings,
  openPluginsSettings,
  onClickTeams,
  onClickTestPage,
  onClickSettings,
  onClickFiles,
  onClickMemories,
  currentTab,
  hostConfig,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
  hasAPIKey,
  showAgentsTab,
  setOpenPrompts,
  onExpand,
}) {
  const { inlineEndPlace } = useTextDirection();
  const { i18n } = useLingui();
  const workspaceTabTextOverride = workspaceTabTextOverrides[i18n.locale] || {};
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "useMemory",
    hostConfig.chatFeatures,
  );
  const showChangelog = !hostConfig.hosted && !hostConfig.managed;
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const { isDarkMode } = useTheme();
  const renderButton = ({
    icon,
    activeIcon,
    elementID,
    label,
    onClick,
    active,
    hidden,
    className,
    iconClassName,
  }) => {
    const Icon = (active && activeIcon) || icon;
    return (
      <Button
        data-element-id={elementID}
        data-tooltip-id="global"
        data-tooltip-content={expandedMode ? undefined : label}
        data-tooltip-place={inlineEndPlace}
        aria-label={expandedMode ? undefined : label}
        transition="colors"
        cursor="default"
        noShrink
        noOutline
        hidden={hidden}
        className={joinClassNames(
          "items-center",
          expandedMode
            ? "inline-flex rounded-xl px-0.5 py-1.5 flex-col justify-start gap-1 md:gap-1.5 flex-1 md:flex-none md:w-full min-w-[62px] md:min-w-0 h-12 md:min-h-[50px] md:h-fit"
            : "flex rounded-[10px] w-9 h-9 justify-center",
          className,
          resolvedSidebarTheme === "always-dark"
            ? active
              ? "text-white bg-white/20"
              : "text-white/70 sm:hover:bg-white/20"
            : active
              ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
              : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20",
        )}
        onClick={onClick}
      >
        <Icon
          className={joinClassNames(
            iconClassName || (expandedMode ? "w-4 h-4" : "w-[18px] h-[18px]"),
            "flex-shrink-0",
          )}
        />
        {expandedMode ? (
          <Text
            layout="center"
            noShrink
            nowrap
            fullWidth
            overflowHidden
            weight={active ? "semibold" : "normal"}
            className={joinClassNames(
              "mx-auto self-stretch leading-4 text-ellipsis md:w-[58px]",
              workspaceTabTextOverride[elementID] || "text-xs",
            )}
          >
            {label}
          </Text>
        ) : null}
      </Button>
    );
  };
  return (
    <div
      data-element-id="workspace-bar"
      onClick={(event) => {
        const isInsideTarget = event.currentTarget.contains(event.target);
        if (
          !(
            expandedMode ||
            !isInsideTarget ||
            event.target.closest("button") ||
            event.target.closest('[role="button"]')
          )
        ) {
          onExpand?.();
        }
      }}
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? "bg-[--workspace-color]"
          : expandedMode
            ? "bg-slate-100 dark:bg-[--workspace-color]"
            : "border-e border-slate-100 dark:border-white/10 bg-white dark:bg-[--main-dark-color] hover:bg-slate-50 dark:hover:bg-[--workspace-color] transition-colors",
        "group absolute start-0 bottom-0 w-screen h-[var(--workspace-height)] pb-safe md:h-svh md:top-0 md:w-[--workspace-width] md:flex-col gap-x-3 md:gap-x-4 justify-between z-[70] pt-0 ps-1 pe-2 md:px-1 hide-when-print bg-[var(--workspace-color)]",
        expandedMode
          ? "flex md:py-2 "
          : "hidden md:flex cursor-e-resize md:pt-2 md:pb-0.5 ",
      )}
    >
      <Row
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
        justify="start"
        grow
        overflow="xAuto"
        className="fade-right-edge scrollbar-hide sm:block"
      >
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="1"
          fullWidth
          fullHeight
          pe="5"
          className={joinClassNames(
            "min-w-max md:flex-col sm:pe-0",
            expandedMode ? "md:gap-2" : "",
          )}
        >
          {expandedMode ? null : (
            <Button
              data-element-id="workspace-logo-button-compact"
              onClick={() => {
                if (currentTab !== "chat") {
                  onClickChat?.();
                } else {
                  onOpenSidebar?.();
                }
              }}
              rounded="tenPx"
              layout="rowCenter"
              transition="colors"
              box="9"
              cursor="default"
              noShrink
              noOutline
              className={joinClassNames(
                "mb-4",
                resolvedSidebarTheme === "always-dark"
                  ? "sm:hover:bg-white/20"
                  : "sm:hover:bg-slate-900/20 sm:dark:hover:bg-white/20",
              )}
            >
              {currentTab === "chat" ? (
                <Text
                  box="7"
                  rounded="lg"
                  overflowHidden
                  shrinkNone
                  className="group-hover:hidden"
                >
                  {hostConfig.logoURL ? (
                    <CoverImage
                      src={
                        (isDarkMode && hostConfig.darkLogoURL) ||
                        hostConfig.logoURL ||
                        "/favicon-192x192.png"
                      }
                      alt={hostConfig.brand}
                      data-element-id="brand-icon"
                    />
                  ) : (
                    <CoverImage src="/logo.png" alt="TypingMind" />
                  )}
                </Text>
              ) : null}
              {currentTab === "chat" ? (
                <OutdentListIcon
                  className={joinClassNames(
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70"
                      : "text-slate-900/70 dark:text-white/70",
                    "w-[18px] h-[18px] flex-shrink-0 hidden group-hover:block",
                  )}
                />
              ) : (
                <Account_FillSecondaryfillView
                  className={joinClassNames(
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70"
                      : "text-slate-900/70 dark:text-white/70",
                    "w-[18px] h-[18px] flex-shrink-0",
                  )}
                />
              )}
            </Button>
          )}
          {renderButton({
            icon: PlusIcon,
            label: CoreI18n._({
              id: "hIQkLb" /* New chat */,
            }),
            onClick: onNewChatRequested,
            elementID: "new-chat-button-in-side-bar",
            hidden: expandedMode,
          })}
          {renderButton({
            icon: ChatBubbleIcon,
            label: CoreI18n._({
              id: "yMBvq0" /* Chats */,
            }),
            onClick: () => {
              onClickChat?.();
              onOpenSidebar?.();
            },
            elementID: "workspace-tab-search-chats",
            hidden: expandedMode,
          })}
          {renderButton({
            icon: ChatBubbleIcon,
            activeIcon: ChatBubbleDotsIcon,
            label: CoreI18n._({
              id: "yMBvq0" /* Chats */,
            }),
            onClick: onClickChat,
            active: currentTab === "chat",
            elementID: "workspace-tab-chat",
            hidden: !expandedMode,
          })}
          {showAgentsTab
            ? renderButton({
                icon: ChatbotIcon,
                activeIcon: RobotChatIcon,
                label: CoreI18n._({
                  id: "Wl6dAR" /* Agents */,
                }),
                onClick: () => setOpenCharacterList(true),
                active: currentTab === "agents",
                elementID: "workspace-tab-agents",
              })
            : null}
          {isChatFeatureEnabled("promptLibrary", hostConfig.chatFeatures)
            ? renderButton({
                icon: ChatStorage_f,
                activeIcon: BookmarkBookIcon,
                label: CoreI18n._({
                  id: "h90C1s" /* Prompts */,
                }),
                onClick: () => setOpenPrompts(true),
                active: currentTab === "prompts",
                elementID: "workspace-tab-prompts",
              })
            : null}
          {isChatFeatureEnabled("usePlugins", hostConfig.chatFeatures)
            ? renderButton({
                icon: BlocksIcon,
                activeIcon: ModularGridIcon,
                label: CoreI18n._({
                  id: "LsrvRK" /* Plugins */,
                }),
                onClick: () => openPluginsSettings(true),
                active: currentTab === "plugins",
                elementID: "workspace-tab-plugins",
              })
            : null}
          {isChatFeatureEnabled("modelSettings", hostConfig.chatFeatures)
            ? renderButton({
                icon: ChipIcon,
                activeIcon: ProcessorChipIcon,
                label: CoreI18n._({
                  id: "7ztXIW" /* Models */,
                }),
                onClick: () => setOpenGlobalModelSettings(true),
                active: currentTab === "models",
                elementID: "workspace-tab-models",
              })
            : null}
          {hostConfig.managed && !hostConfig.allowUserAPIKey
            ? null
            : renderButton({
                icon: NetworkNodesIcon,
                activeIcon: NetworkNodesFilledIcon,
                label: CoreI18n._({
                  id: "qAtAKZ" /* KB */,
                }),
                onClick: onClickFiles,
                active: currentTab === "files",
              })}
          {isChatFeatureEnabledResult
            ? renderButton({
                icon: BookIcon,
                activeIcon: BookmarkRibbonIcon,
                label: CoreI18n._({
                  id: "RZ3eLt" /* Memory */,
                }),
                onClick: onClickMemories,
                active: currentTab === "memories",
              })
            : null}
          {hostConfig.managed || hostConfig?.hosted
            ? null
            : renderButton({
                icon: UserGroupIcon,
                activeIcon: WidthHeightView27,
                label: CoreI18n._({
                  id: "h7XMSb" /* Teams */,
                }),
                onClick: onClickTeams,
                active: currentTab === "teams",
                elementID: "workspace-tab-teams",
              })}
          {null}
          {renderButton({
            icon: SettingsGearIcon,
            activeIcon: GearIcon,
            label: CoreI18n._({
              id: "Ip8Za6" /* Settings */,
            }),
            onClick: onClickSettings,
            active: currentTab === "settings",
            elementID: "workspace-tab-settings",
          })}
        </Stack>
      </Row>
      <Row noShrink gap="1" className="md:flex-col">
        <ChangelogButton
          showChangelog={showChangelog}
          currentVersion={hostConfig.vercelGitSHA}
          small={!expandedMode}
        />
        <WorkspaceProfileButton
          hostConfig={hostConfig}
          setOpenBackupSync={setOpenBackupSync}
          setOpenCloudLoginPopup={setOpenCloudLoginPopup}
          setOpenAccountPopup={setOpenAccountPopup}
          setOpenBuy={setOpenBuy}
          licensePayload={licensePayload}
          setOpenSupportPopup={setOpenSupportPopup}
          setOpenAPIKeysPopup={setOpenAPIKeysPopup}
          hasAPIKey={hasAPIKey}
          small={!expandedMode}
        />
      </Row>
    </div>
  );
}
