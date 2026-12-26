import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";
import { SelectionPanel } from "../sidebar/SelectionPanel.jsx";
import { v4 as uuidv4 } from "uuid";

/** Quote or ask about text selected in an answer. */
export function SelectedTextActions() {
  const { enableFloatingToolbar } = useWorkspaceOptions();
  const { messages } = useChatSession();
  const { sideChatModel } = useComposerModel();
  const { handleMessageContentUpdate, focusTextInput } = useComposerDraft();
  const { setSideChats } = useChatPanels();
  return enableFloatingToolbar ? (
    <SelectionPanel
      cssSelector={'[data-element-id="response-block"]'}
      onQuote={(selectedText) => {
        handleMessageContentUpdate((draft) => {
          const textBefore = draft ? draft.trim() + "\n\n" : "";
          return `${textBefore}> ${selectedText.replace(/\n/g, "\n> ")}

`;
        });
        focusTextInput();
      }}
      onAsk={({ selectedText, position }) => {
        setSideChats((previousItems) => [
          ...previousItems,
          {
            id: uuidv4(),
            question: selectedText,
            historyMessages: messages,
            modelID: sideChatModel?.id,
            position,
          },
        ]);
      }}
    />
  ) : null;
}
