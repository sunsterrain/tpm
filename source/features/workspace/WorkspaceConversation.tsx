import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";
import type { Chat } from "../../shared/types";
import { CustomBrandSectionContainer } from "../organization/CustomBrandSectionContainer.tsx";
import { ChatController } from "../chat/generation/ChatController.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { SharedChatMessages } from "../chat/sharing/SharedChatMessages.ts";
import { ChatComposer } from "../chat/composer/ChatComposer.tsx";
import type { SetStateAction } from "react";

interface WorkspaceConversationProps {
  workspace: ChatWorkspaceView;
  sidebarOpen: any;
  sidebarWidth: number;
  setSidebarOpen: (value: (previousSidebarOpen: boolean) => boolean) => void;
  closeDesktopSidebar: () => void;
}

interface LocalInput {
  preloadChatData: any;
  preloadUserData: any;
  searchTarget: { messageIndex: number; matchedResponseID: string | undefined } | null;
}

/** The open chat: its shared messages (if any) and the composer that owns the conversation. */
export function WorkspaceConversation({
  workspace,
  sidebarOpen,
  sidebarWidth,
  setSidebarOpen,
  closeDesktopSidebar,
}: WorkspaceConversationProps) {
  const {
    hostConfig,
    workspaceActions,
    workspaceSession,
    chatID,
    setOpenCloudLoginPopup,
    setOpenBuy,
    licensePayload,
    chatItemActions,
    licenseVerified,
    setCurrentOpenProjectSettingsPopup,
    cloudTokenPayload,
    chatStoreRef,
    serverHostConfig,
    shouldScrollToMessage,
    characterFromLink,
    lastVerifiedToken,
    requiresManagedProvider,
    setShowNotification,
    defaultEditingIndex,
    user,
    mountedChatsRef,
    getChatStore,
    createGenerator,
    getModelInfo,
    temporaryChatStoreRef,
    setChatTitle,
    setGlobalLoading,
    showFirstMsgTooltip,
    setShowFirstMsgTooltip,
    initialChatSystemMessage,
    setIsKbWelcomeDialogOpen,
    setCloudStorageExceededData,
  } = workspace;
  return (
    <SharedChatMessages
      userDataStoreRef={chatStoreRef}
      chatID={chatID}
      systemCharacters={serverHostConfig?.systemCharacters}
      shouldScrollToMessage={shouldScrollToMessage}
      key={`${chatID}-${characterFromLink?.id || ""}`}
    >
      {({ preloadChatData, preloadUserData, searchTarget }: LocalInput) => {
        const getOrCreateChatController = ({
          chatID: requestedChatID,
          preloadChatData,
        }: {
          chatID: string;
          preloadChatData: Chat;
        }) => {
          mountedChatsRef.current = mountedChatsRef.current || {};
          let chatController = mountedChatsRef.current[requestedChatID];
          if (!chatController) {
            chatController = new ChatController({
              chatID: requestedChatID,
              saveChatData: workspaceSession.chatActions.updateChatFields,
              getLatestChatWithLock: (readChat) =>
                getChatStore(requestedChatID).getChatDataWithLock(requestedChatID, readChat),
              createGenerator,
              getModelInfo,
              updateMemory: workspaceSession.workspaceData.handleMemoryAction,
              attachmentRegistry: preloadChatData?.attachmentRegistry,
            });
            chatController.on("destroyed", () => {
              delete mountedChatsRef.current[requestedChatID];
              temporaryChatStoreRef.current.deleteChatsByIDs([requestedChatID]);
            });
            chatController.on("titleUpdated", (titleUpdatedEvent: SetStateAction<string>) => {
              if (requestedChatID === chatID) {
                setChatTitle(titleUpdatedEvent);
              }
            });
            chatController.on("loadingStateUpdated", (loadingStateUpdatedEvent: boolean) => {
              setGlobalLoading((previousGlobalLoading: any) => {
                if (loadingStateUpdatedEvent)
                  return {
                    ...previousGlobalLoading,
                    [requestedChatID]: true,
                  };
                {
                  const result = {
                    ...previousGlobalLoading,
                  };
                  delete result[requestedChatID];
                  return result;
                }
              });
            });
            if (preloadChatData?.savedControllerState) {
              chatController.restore(preloadChatData.savedControllerState);
            }
            mountedChatsRef.current[requestedChatID] = chatController;
          }
          return chatController;
        };
        return (
          <ChatComposer
            getChatData={workspaceSession.getChatData}
            authenticated={
              (serverHostConfig?.orgActive || serverHostConfig?.freeMessagesRemaining > 0) &&
              (serverHostConfig?.licenseToken || (lastVerifiedToken && licenseVerified))
            }
            onUnauthorized={
              hostConfig?.managed && !hostConfig?.allowGuests
                ? workspaceActions.openAdminAuthDialog
                : null
            }
            setOpenBuy={setOpenBuy}
            chatID={chatID}
            onMessagesCountChanged={workspaceActions.handleElapsedTime}
            onTemporaryChatStarted={workspaceSession.chatActions.handleAddChats}
            onNewChatPersisted={workspaceSession.chatActions.addExistingChat}
            onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
            onCreateNewChatInFolder={workspaceSession.chatActions.startChatInFolder}
            customBrandSection={
              hostConfig.hosted
                ? (align) => <CustomBrandSectionContainer hostConfig={hostConfig} align={align} />
                : null
            }
            useClientSideModel={!requiresManagedProvider}
            onNotification={setShowNotification}
            preloadChatData={preloadChatData}
            preloadUserData={preloadUserData}
            defaultEditingIndex={defaultEditingIndex}
            overrideBotAvatarURL={hostConfig ? hostConfig.botAvatarURL : undefined}
            sidebarOpen={sidebarOpen}
            sidebarWidth={sidebarWidth}
            onChatSelected={(event, historyState) => {
              workspaceSession.openChat(event, historyState);
            }}
            allowChangeModel={!serverHostConfig?.useDefaultModelSettings}
            orgDefaultModel={serverHostConfig?.defaultModel}
            welcomeMessage={hostConfig?.welcomeMessage}
            showWelcomeMessage={
              !(
                isChatFeatureEnabled(
                  "hideWelcomeMessageForLoggedInUsers",
                  hostConfig?.chatFeatures,
                ) &&
                (serverHostConfig?.requireLicenseKey
                  ? !!lastVerifiedToken
                  : (serverHostConfig?.orgActive || serverHostConfig?.freeMessagesRemaining > 0) &&
                    serverHostConfig?.licenseToken &&
                    user?.externalUserID !== "anonymous")
              ) && true
            }
            chatFeatures={hostConfig?.chatFeatures}
            orgPrompts={serverHostConfig?.systemPrompts}
            chatController={getOrCreateChatController({
              chatID,
              preloadChatData,
            })}
            footerMessage={hostConfig.footerMessage}
            onSpeechSettingClick={workspaceActions.handleSpeechSettingClick}
            allowCustomModel={isChatFeatureEnabled("customModels", hostConfig.chatFeatures)}
            showBuyButton={workspaceSession.isLicenseRequired}
            onSidebarMenuClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setSidebarOpen((previousSidebarOpen) => !previousSidebarOpen);
            }}
            onCloseDesktopSidebar={closeDesktopSidebar}
            orgModelSettings={serverHostConfig?.modelSettings}
            systemCharacters={serverHostConfig?.systemCharacters}
            systemModels={serverHostConfig?.systemModels}
            searchTarget={searchTarget}
            onUserProfileClick={
              isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures)
                ? chatItemActions.openProfileSettings
                : undefined
            }
            defaultSelectedCharacter={characterFromLink || workspaceActions.orgForcedCharacter}
            allowResetCharacter={!workspaceActions.orgForcedCharacter}
            orgForcedCharacter={workspaceActions.orgForcedCharacter}
            requireSelectCharacterBeforeChat={hostConfig.requireSelectCharacterBeforeChat}
            onGlobalModelSettingsClick={() =>
              workspaceSession.chatActions.updateCurrentTab("models")
            }
            onOpenPluginsSettings={workspaceActions.openPlugins}
            onForkChat={workspaceSession.chatActions.handleForkChatAtMessage}
            onOpenManageSharedLinks={
              licensePayload && cloudTokenPayload
                ? workspaceActions.handleOpenManageSharedLinks
                : undefined
            }
            shouldScrollToMessage={shouldScrollToMessage}
            setOpenCharacterList={() => workspaceSession.chatActions.updateCurrentTab("agents")}
            onOpenShareChatPopup={workspaceActions.updateChatID}
            onExportChat={(event) => workspaceActions.handleExportChats([event])}
            allowToShowCostEstimation={
              isChatFeatureEnabled("showCostEstimation", hostConfig.chatFeatures) ||
              hostConfig.externalAuthConfig?.type === "setapp"
            }
            showFirstMsgTooltip={showFirstMsgTooltip}
            setShowFirstMsgTooltip={setShowFirstMsgTooltip}
            initialChatSystemMessage={initialChatSystemMessage}
            setIsKbWelcomeDialogOpen={setIsKbWelcomeDialogOpen}
            onRequestCloudLogin={() => setOpenCloudLoginPopup(true)}
            onRestoreToNewChat={workspaceSession.chatActions.handleRestoreChatSnapshot}
            onOpenProjectSettings={setCurrentOpenProjectSettingsPopup}
            onEditChatTitle={chatItemActions.renameChat}
            onDeleteChat={workspaceSession.chatActions.handleDeleteChatsByIDs}
            setCloudStorageExceedPopupData={setCloudStorageExceededData}
            key={chatID}
          />
        );
      }}
    </SharedChatMessages>
  );
}
