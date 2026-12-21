import * as React from "react";
import {
  hasRoomForSidePanel,
  ChatUploads,
  usePluginOAuthTokens,
  useTitleGenerationSettings,
  useSideChatSettings,
  useEnableBackgroundMode,
  useEnableKB,
  useMemorySettings,
  useContentWidth3,
  useCustomNumberMessagesToLoad2,
  useQueueDelaySeconds,
  useHiddenInputActions,
  useShortcutRenderer,
  useEnableFloatingToolbar2,
  mergeIntoMessageField,
  useDropzone,
} from "../../ChatPage.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.jsx";
import { chatComposerHandler } from "../ChatComposerHandlers/chatComposerHandler.jsx";
import { SkillArchiveUtilities } from "../../agents/SkillArchiveUtilities.jsx";
import {
  chatTitlePrompt,
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  DEFAULT_QUEUE_DELAY_SECONDS,
  DEFAULT_HIDDEN_INPUT_ACTIONS,
  isChatFeatureEnabled,
  keyboardShortcuts,
  isWideViewport,
} from "../../ChatUtilities.jsx";
import { DEFAULT_MEMORY_SETTINGS } from "../../agents/MemoryCommandRuntime.jsx";
import { useUserMemories } from "../../Session.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../../state/ApplicationConstants.jsx";
import { OAuthClient } from "../../plugins/OAuthClient.jsx";
import {
  useClickOutside,
  useIsFirstRender,
} from "../../ui/InteractionHooks.jsx";
import * as Lodash from "lodash";
import { chatComposerCallback } from "../ChatComposerHandlers/chatComposerCallback.jsx";
import { useLingui } from "@lingui/react";
import * as NextRouter from "next/router";
export function useChatComposerClosePanel({
  edittingIndex,
  onCloseDesktopSidebar,
  sidebarOpen,
  sidebarWidth,
}) {
  let { activePanel, openPanel, closePanel } = (function ({
    sidebarOpen: sidebarOpen2,
    sidebarWidth: sidebarWidth2,
    onCloseDesktopSidebar: onCloseDesktopSidebar2,
  }) {
    let [state7, setState7] = React.useState(null),
      callback6 = React.useCallback(() => setState7(null), []),
      value6 = React.useCallback(
        (state72) => {
          hasRoomForSidePanel(state72, sidebarWidth2) ||
            onCloseDesktopSidebar2();
          setState7(state72);
        },
        [onCloseDesktopSidebar2, sidebarWidth2],
      );
    React.useEffect(() => {
      let handleResize = () => {
        state7 &&
          sidebarOpen2 &&
          !hasRoomForSidePanel(state7, sidebarWidth2) &&
          callback6();
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [state7, sidebarOpen2, sidebarWidth2, callback6]);
    return {
      activePanel: state7,
      openPanel: value6,
      closePanel: callback6,
    };
  })({
    sidebarOpen,
    sidebarWidth,
    onCloseDesktopSidebar,
  });
  let matches4 = activePanel?.type === "draft";
  let callback7 = React.useCallback(() => {
    openPanel({
      type: "draft",
      editingIndex: edittingIndex,
    });
  }, [openPanel, edittingIndex]);
  React.useEffect(() => {
    matches4 && activePanel.editingIndex !== edittingIndex && closePanel();
  }, [matches4, activePanel, edittingIndex, closePanel]);
  let [state8, setState8] = React.useState(null);
  let handleViewImage = React.useCallback(
    ({ src, alt, name }) =>
      setState8({
        src,
        alt,
        name,
      }),
    [],
  );
  let handleViewAttachment = React.useCallback(
    ({ attachment }) => {
      if (isImageAttachment(attachment))
        return void setState8({
          attachment,
        });
      let isMissing4 =
        !!attachment.id && activePanel?.attachment?.id === attachment.id;
      activePanel?.type === "attachment" && isMissing4
        ? closePanel()
        : openPanel({
            type: "attachment",
            attachment,
          });
    },
    [activePanel, openPanel, closePanel],
  );
  let matches5 = activePanel?.type === "chat-info";
  let value12 = React.useCallback(() => {
    matches5
      ? closePanel()
      : openPanel({
          type: "chat-info",
          maxWidth: 450,
        });
  }, [matches5, openPanel, closePanel]);
  let value13 = React.useCallback(
    (value6) =>
      openPanel({
        type: "artifacts",
        id: value6,
      }),
    [openPanel],
  );
  return {
    activePanel,
    callback7,
    closePanel,
    handleViewAttachment,
    handleViewImage,
    matches4,
    matches5,
    setState8,
    state8,
    value12,
    value13,
  };
}
