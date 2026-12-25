import { useCallback, useEffect, useState } from "react";
import { hasRoomForSidePanel } from "../../ChatPage.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.jsx";
import "../ChatComposerHandlers/useArtifactSelection.jsx";
import "../../agents/SkillArchiveUtilities.jsx";
import "../../ChatUtilities.jsx";
import "../../agents/MemoryCommandRuntime.jsx";
import "../../Session.jsx";
import "../../state/ApplicationConstants.jsx";
import "../../plugins/OAuthClient.jsx";
import "../../ui/InteractionHooks.jsx";
import "lodash";
import "../ChatComposerHandlers/attachFiles.jsx";
import "@lingui/react";
import "next/router";
export function useChatComposerClosePanel({
  edittingIndex,
  onCloseDesktopSidebar,
  sidebarOpen,
  sidebarWidth,
}) {
  const { activePanel, openPanel, closePanel } = (function ({
    sidebarOpen,
    sidebarWidth,
    onCloseDesktopSidebar,
  }) {
    const [activePanel, setActivePanel] = useState(null);
    const closePanel = useCallback(() => setActivePanel(null), []);
    const openPanel = useCallback(
      (activePanel) => {
        if (!hasRoomForSidePanel(activePanel, sidebarWidth)) {
          onCloseDesktopSidebar();
        }
        setActivePanel(activePanel);
      },
      [onCloseDesktopSidebar, sidebarWidth],
    );
    useEffect(() => {
      const handleResize = () => {
        if (
          activePanel &&
          sidebarOpen &&
          !hasRoomForSidePanel(activePanel, sidebarWidth)
        ) {
          closePanel();
        }
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, [activePanel, sidebarOpen, sidebarWidth, closePanel]);
    return {
      activePanel,
      openPanel,
      closePanel,
    };
  })({
    sidebarOpen,
    sidebarWidth,
    onCloseDesktopSidebar,
  });
  const isDraftEditorOpen = activePanel?.type === "draft";
  const handleOpenPanel = useCallback(() => {
    openPanel({
      type: "draft",
      editingIndex: edittingIndex,
    });
  }, [openPanel, edittingIndex]);
  useEffect(() => {
    if (isDraftEditorOpen && activePanel.editingIndex !== edittingIndex) {
      closePanel();
    }
  }, [isDraftEditorOpen, activePanel, edittingIndex, closePanel]);
  const [viewedImage, setViewedImage] = useState(null);
  const handleViewImage = useCallback(
    ({ src, alt, name }) =>
      setViewedImage({
        src,
        alt,
        name,
      }),
    [],
  );
  const handleViewAttachment = useCallback(
    ({ attachment }) => {
      if (isImageAttachment(attachment)) {
        setViewedImage({
          attachment,
        });
        return;
      }
      const isMissing =
        !!attachment.id && activePanel?.attachment?.id === attachment.id;
      if (activePanel?.type === "attachment" && isMissing) {
        closePanel();
      } else {
        openPanel({
          type: "attachment",
          attachment,
        });
      }
    },
    [activePanel, openPanel, closePanel],
  );
  const isChatInfoOpen = activePanel?.type === "chat-info";
  const toggleChatInfo = useCallback(() => {
    if (isChatInfoOpen) {
      closePanel();
    } else {
      openPanel({
        type: "chat-info",
        maxWidth: 450,
      });
    }
  }, [isChatInfoOpen, openPanel, closePanel]);
  const openArtifact = useCallback(
    (id) =>
      openPanel({
        type: "artifacts",
        id,
      }),
    [openPanel],
  );
  return {
    activePanel,
    openDraftEditor: handleOpenPanel,
    closePanel,
    handleViewAttachment,
    handleViewImage,
    isDraftEditorOpen,
    isChatInfoOpen,
    setViewedImage,
    viewedImage,
    toggleChatInfo,
    openArtifact,
  };
}
