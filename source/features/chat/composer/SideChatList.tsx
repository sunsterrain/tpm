import { useComposerModel, useChatPanels } from "./context/composerContexts.ts";
import { SideChat } from "../conversation/SideChat.tsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";

/** The small side chats opened from selected text. */
export function SideChatList() {
  const { getModelInfo, showModelPicker } = useComposerModel();
  const { sideChats, setSideChats, setSideChatSettings } = useChatPanels();
  return (
    <>
      {sideChats.map((sideChat) => (
        <SideChat
          question={sideChat.question}
          position={sideChat.position}
          historyMessages={sideChat.historyMessages}
          modelID={sideChat.modelID}
          showModelPicker={showModelPicker}
          onModelChange={(modelID) => {
            setSideChatSettings((previousSideChatSettings) => ({
              ...previousSideChatSettings,
              model: modelID,
            }));
            const newModelTitle = getModelInfo(modelID)?.title || modelID;
            toast.success(
              i18n._({
                id: "v_N3fQ" /* Side chat model set to {newModelTitle}. Future side chats will use this model. */,
                values: {
                  newModelTitle,
                },
              }),
            );
          }}
          onClose={() => {
            setSideChats((previousItems: any[]) =>
              previousItems.filter((previousItem) => previousItem.id !== sideChat.id),
            );
          }}
          key={sideChat.id}
        />
      ))}
    </>
  );
}
