import * as React from "react";
import { hasRoomForSidePanel } from "../../ChatPage.jsx";
import { isImageAttachment } from "../../attachments/FileFormatAndMimeUtilities.jsx";
import "../ChatComposerHandlers/chatComposerHandler.jsx";
import "../../agents/SkillArchiveUtilities.jsx";
import "../../ChatUtilities.jsx";
import "../../agents/MemoryCommandRuntime.jsx";
import "../../Session.jsx";
import "../../state/ApplicationConstants.jsx";
import "../../plugins/OAuthClient.jsx";
import "../../ui/InteractionHooks.jsx";
import "lodash";
import "../ChatComposerHandlers/chatComposerCallback.jsx";
import "@lingui/react";
import "next/router";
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
