import type { Attachment } from "../../../../shared/types";
import { useCallback, useEffect, useState } from "react";
import { hasRoomForSidePanel } from "../../conversation/hasRoomForSidePanel.ts";
import { isImageAttachment } from "../../../attachments/FileFormatAndMimeUtilities.ts";

function useChatSidePanel({
  sidebarOpen,
  sidebarWidth,
  onCloseDesktopSidebar,
}: {
  sidebarOpen: any;
  sidebarWidth: number;
  onCloseDesktopSidebar: (...args: any[]) => any;
}) {
  const [activePanel, setActivePanel] = useState<any>(null);
  const closePanel = useCallback(() => setActivePanel(null), []);
  const openPanel = useCallback(
    (activePanel: any) => {
      if (!hasRoomForSidePanel(activePanel, sidebarWidth)) {
        onCloseDesktopSidebar();
      }
      setActivePanel(activePanel);
    },
    [onCloseDesktopSidebar, sidebarWidth],
  );
  useEffect(() => {
    const handleResize = () => {
      if (activePanel && sidebarOpen && !hasRoomForSidePanel(activePanel, sidebarWidth)) {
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
}

export function useSidePanel({
  editingIndex,
  onCloseDesktopSidebar,
  sidebarOpen,
  sidebarWidth,
}: {
  editingIndex: number;
  onCloseDesktopSidebar: (...args: any[]) => any;
  sidebarOpen: any;
  sidebarWidth: number;
}) {
  const { activePanel, openPanel, closePanel } = useChatSidePanel({
    sidebarOpen,
    sidebarWidth,
    onCloseDesktopSidebar,
  });
  const isDraftEditorOpen = activePanel?.type === "draft";
  const handleOpenPanel = useCallback(() => {
    openPanel({
      type: "draft",
      editingIndex,
    });
  }, [openPanel, editingIndex]);
  useEffect(() => {
    if (isDraftEditorOpen && activePanel.editingIndex !== editingIndex) {
      closePanel();
    }
  }, [isDraftEditorOpen, activePanel, editingIndex, closePanel]);
  const [viewedImage, setViewedImage] = useState<any>(null);
  const handleViewImage = useCallback(
    ({ src, alt, name }: { src: any; alt: any; name: any }) =>
      setViewedImage({
        src,
        alt,
        name,
      }),
    [],
  );
  const handleViewAttachment = useCallback(
    ({ attachment }: { attachment: Attachment }) => {
      if (isImageAttachment(attachment)) {
        setViewedImage({
          attachment,
        });
        return;
      }
      const isShowingAttachment = !!attachment.id && activePanel?.attachment?.id === attachment.id;
      if (activePanel?.type === "attachment" && isShowingAttachment) {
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
    (id: string) =>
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
