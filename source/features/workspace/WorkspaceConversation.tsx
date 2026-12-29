import { ChatComposer } from "../chat/composer/ChatComposer.tsx";
import { SharedChatMessages } from "../chat/sharing/SharedChatMessages.ts";
import type { SidebarControls } from "../marketing/NavigationSidebarLayout.tsx";
import { getChatPage } from "./getChatPage.tsx";
import { useWorkspace } from "./WorkspaceContext.ts";

/** The open chat: its shared messages (if any) and the composer that owns the conversation. */
export function WorkspaceConversation(sidebar: SidebarControls) {
  const workspace = useWorkspace();
  const { characterFromLink, chatID, chatStoreRef, serverHostConfig, shouldScrollToMessage } =
    workspace;
  return (
    <SharedChatMessages
      userDataStoreRef={chatStoreRef}
      chatID={chatID}
      systemCharacters={serverHostConfig?.systemCharacters}
      shouldScrollToMessage={shouldScrollToMessage}
      key={`${chatID}-${characterFromLink?.id || ""}`}
    >
      {(loadedChat) => (
        <ChatComposer page={getChatPage(workspace, loadedChat, sidebar)} key={chatID} />
      )}
    </SharedChatMessages>
  );
}
