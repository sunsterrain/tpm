import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { UserGroupIcon } from "../icons/UserGroupIcon.jsx";
import { BookIcon } from "../icons/BookIcon.jsx";
import { ModularGridIcon } from "../icons/ModularGridIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import {
  workspaceTabTextOverrides,
  MirrorInRtlWidthView2,
  BlocksIcon,
  ProcessorChipIcon,
  FillSecondaryfillView,
  FillSecondaryfillView9,
  UserGroupIcon as WidthHeightView27,
} from "../ChatPage.jsx";
import { GearIcon } from "../attachments/TrainingDataFileUploader.jsx";
import { BookmarkRibbonIcon } from "../icons/BookmarkRibbonIcon.jsx";
import { ChipIcon } from "../providers/ModelAndProviderIcons.jsx";
import { BookmarkBookIcon } from "../Account.jsx";
import { BookmarkBookIcon as ChatStorage_f } from "../ChatStorage.jsx";
import { RobotChatIcon } from "../Account.jsx";
import { ChatBubbleDotsIcon } from "../Account.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { FillSecondaryfillView as Account_FillSecondaryfillView } from "../Account.jsx";
import { Theme } from "../Theme.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { isChatFeatureEnabled, joinClassNames } from "../ChatUtilities.jsx";
import { TextDirectionHook } from "../i18n/TextDirectionHook.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import "react/jsx-runtime";
import { ChatBubbleIcon } from "./ChatBubbleIcon.jsx";
import { ChangelogButton } from "./ChangelogButton.jsx";
import { WorkspaceProfileButtonView } from "./WorkspaceProfileButtonView.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CoverImage } from "../components/common/CoverImage.jsx";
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
  let { inlineEndPlace } = TextDirectionHook(),
    { i18n } = useLingui(),
    workspaceTabTextOverride = workspaceTabTextOverrides[i18n.locale] || {},
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "useMemory",
      hostConfig.chatFeatures,
    ),
    showChangelog = !hostConfig.hosted && !hostConfig.managed,
    [value] = SidebarThemeHook(FOLLOW_APP_THEME),
    { isDarkMode } = Theme(),
    callback = ({
      icon: icon2,
      activeIcon,
      elementID,
      label: label2,
      onClick,
      active,
      hidden,
      className,
      iconClassName,
    }) => {
      const Icon = (active && activeIcon) || icon2;
      return (
        <Button
          data-element-id={elementID}
          data-tooltip-id="global"
          data-tooltip-content={expandedMode ? undefined : label2}
          data-tooltip-place={inlineEndPlace}
          aria-label={expandedMode ? undefined : label2}
          transition="colors"
          cursor="default"
          noShrink
          className={joinClassNames(
            "focus:outline-0",
            className,
            value === "always-dark"
              ? active
                ? "text-white bg-white/20"
                : "text-white/70 sm:hover:bg-white/20"
              : active
                ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
                : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20",
            expandedMode
              ? "inline-flex rounded-xl px-0.5 py-1.5 flex-col justify-start items-center gap-1 md:gap-1.5 flex-1 md:flex-none md:w-full min-w-[62px] md:min-w-0 h-12 md:min-h-[50px] md:h-fit"
              : "flex rounded-[10px] w-9 h-9 items-center justify-center",
            hidden ? "hidden" : "",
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
            <span
              className={joinClassNames(
                active ? "font-semibold" : "font-normal",
                workspaceTabTextOverride[elementID] || "text-xs",
                "mx-auto shrink-0 self-stretch text-center leading-4 whitespace-nowrap overflow-hidden text-ellipsis w-full md:w-[58px]",
              )}
            >
              {label2}
            </span>
          ) : null}
        </Button>
      );
    };
  return (
    <div
      data-element-id="workspace-bar"
      onClick={(event) => {
        let value2 = event.currentTarget.contains(event.target);
        expandedMode ||
          !value2 ||
          event.target.closest("button") ||
          event.target.closest('[role="button"]') ||
          onExpand?.();
      }}
      className={joinClassNames(
        value === "always-dark"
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
      <Stack
        style={{
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
        layout="row"
        align="center"
        justify="start"
        grow
        overflow="xAuto"
        className="fade-right-edge scrollbar-hide sm:block"
      >
        <div
          className={joinClassNames(
            expandedMode ? "gap-1 md:gap-2" : "gap-1",
            "min-w-max h-full w-full flex items-center justify-start md:flex-col pe-5 sm:pe-0",
          )}
        >
          {expandedMode ? null : (
            <Button
              data-element-id="workspace-logo-button-compact"
              onClick={() => {
                currentTab !== "chat" ? onClickChat?.() : onOpenSidebar?.();
              }}
              rounded="tenPx"
              layout="rowCenter"
              transition="colors"
              box="9"
              cursor="default"
              noShrink
              className={joinClassNames(
                "mb-4 focus:outline-0",
                value === "always-dark"
                  ? "sm:hover:bg-white/20"
                  : "sm:hover:bg-slate-900/20 sm:dark:hover:bg-white/20",
              )}
            >
              {currentTab === "chat" ? (
                <span className="rounded-lg overflow-hidden w-7 h-7 flex-shrink-0 group-hover:hidden">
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
                </span>
              ) : null}
              {currentTab === "chat" ? (
                <MirrorInRtlWidthView2
                  className={joinClassNames(
                    value === "always-dark"
                      ? "text-white/70"
                      : "text-slate-900/70 dark:text-white/70",
                    "w-[18px] h-[18px] flex-shrink-0 hidden group-hover:block",
                  )}
                />
              ) : (
                <Account_FillSecondaryfillView
                  className={joinClassNames(
                    value === "always-dark"
                      ? "text-white/70"
                      : "text-slate-900/70 dark:text-white/70",
                    "w-[18px] h-[18px] flex-shrink-0",
                  )}
                />
              )}
            </Button>
          )}
          {callback({
            icon: PlusIcon,
            label: CoreI18n._({
              id: "hIQkLb",
            }),
            onClick: onNewChatRequested,
            elementID: "new-chat-button-in-side-bar",
            hidden: expandedMode,
          })}
          {callback({
            icon: ChatBubbleIcon,
            label: CoreI18n._({
              id: "yMBvq0",
            }),
            onClick: () => {
              onClickChat?.();
              onOpenSidebar?.();
            },
            elementID: "workspace-tab-search-chats",
            hidden: expandedMode,
          })}
          {callback({
            icon: ChatBubbleIcon,
            activeIcon: ChatBubbleDotsIcon,
            label: CoreI18n._({
              id: "yMBvq0",
            }),
            onClick: onClickChat,
            active: currentTab === "chat",
            elementID: "workspace-tab-chat",
            hidden: !expandedMode,
          })}
          {showAgentsTab
            ? callback({
                icon: ChatbotIcon,
                activeIcon: RobotChatIcon,
                label: CoreI18n._({
                  id: "Wl6dAR",
                }),
                onClick: () => setOpenCharacterList(true),
                active: currentTab === "agents",
                elementID: "workspace-tab-agents",
              })
            : null}
          {isChatFeatureEnabled("promptLibrary", hostConfig.chatFeatures)
            ? callback({
                icon: ChatStorage_f,
                activeIcon: BookmarkBookIcon,
                label: CoreI18n._({
                  id: "h90C1s",
                }),
                onClick: () => setOpenPrompts(true),
                active: currentTab === "prompts",
                elementID: "workspace-tab-prompts",
              })
            : null}
          {isChatFeatureEnabled("usePlugins", hostConfig.chatFeatures)
            ? callback({
                icon: BlocksIcon,
                activeIcon: ModularGridIcon,
                label: CoreI18n._({
                  id: "LsrvRK",
                }),
                onClick: () => openPluginsSettings(true),
                active: currentTab === "plugins",
                elementID: "workspace-tab-plugins",
              })
            : null}
          {isChatFeatureEnabled("modelSettings", hostConfig.chatFeatures)
            ? callback({
                icon: ChipIcon,
                activeIcon: ProcessorChipIcon,
                label: CoreI18n._({
                  id: "7ztXIW",
                }),
                onClick: () => setOpenGlobalModelSettings(true),
                active: currentTab === "models",
                elementID: "workspace-tab-models",
              })
            : null}
          {hostConfig.managed && !hostConfig.allowUserAPIKey
            ? null
            : callback({
                icon: FillSecondaryfillView,
                activeIcon: FillSecondaryfillView9,
                label: CoreI18n._({
                  id: "qAtAKZ",
                }),
                onClick: onClickFiles,
                active: currentTab === "files",
              })}
          {isChatFeatureEnabledResult
            ? callback({
                icon: BookIcon,
                activeIcon: BookmarkRibbonIcon,
                label: CoreI18n._({
                  id: "RZ3eLt",
                }),
                onClick: onClickMemories,
                active: currentTab === "memories",
              })
            : null}
          {hostConfig.managed || hostConfig?.hosted
            ? null
            : callback({
                icon: UserGroupIcon,
                activeIcon: WidthHeightView27,
                label: CoreI18n._({
                  id: "h7XMSb",
                }),
                onClick: onClickTeams,
                active: currentTab === "teams",
                elementID: "workspace-tab-teams",
              })}
          {null}
          {callback({
            icon: SettingsGearIcon,
            activeIcon: GearIcon,
            label: CoreI18n._({
              id: "Ip8Za6",
            }),
            onClick: onClickSettings,
            active: currentTab === "settings",
            elementID: "workspace-tab-settings",
          })}
        </div>
      </Stack>
      <Stack
        layout="row"
        noShrink
        align="center"
        gap="1"
        className="md:flex-col"
      >
        <ChangelogButton
          showChangelog={showChangelog}
          currentVersion={hostConfig.vercelGitSHA}
          small={!expandedMode}
        />
        <WorkspaceProfileButtonView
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
      </Stack>
    </div>
  );
}
