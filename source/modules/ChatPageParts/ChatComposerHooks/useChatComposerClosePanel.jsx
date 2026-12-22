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
    const [activePanel, setState] = useState(null);
    const closePanel = useCallback(() => setState(null), []);
    const openPanel = useCallback(
      (activePanel) => {
        if (!hasRoomForSidePanel(activePanel, sidebarWidth)) {
          onCloseDesktopSidebar();
        }
        setState(activePanel);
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
  const matches = activePanel?.type === "draft";
  const handleOpenPanel = useCallback(() => {
    openPanel({
      type: "draft",
      editingIndex: edittingIndex,
    });
  }, [openPanel, edittingIndex]);
  useEffect(() => {
    if (matches && activePanel.editingIndex !== edittingIndex) {
      closePanel();
    }
  }, [matches, activePanel, edittingIndex, closePanel]);
  const [state8, setState] = useState(null);
  const handleViewImage = useCallback(
    ({ src, alt, name }) =>
      setState({
        src,
        alt,
        name,
      }),
    [],
  );
  const handleViewAttachment = useCallback(
    ({ attachment }) => {
      if (isImageAttachment(attachment)) {
        setState({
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
  const matches5 = activePanel?.type === "chat-info";
  const value12 = useCallback(() => {
    if (matches5) {
      closePanel();
    } else {
      openPanel({
        type: "chat-info",
        maxWidth: 450,
      });
    }
  }, [matches5, openPanel, closePanel]);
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
    callback7: handleOpenPanel,
    closePanel,
    handleViewAttachment,
    handleViewImage,
    matches4: matches,
    matches5,
    setState8: setState,
    state8,
    value12,
    openArtifact,
  };
}
