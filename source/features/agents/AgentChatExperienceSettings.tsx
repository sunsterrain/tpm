import type { ConversationStarter, Translate } from "../../shared/types";

import { FormGroupCaption } from "./ui/FormGroupCaption.tsx";
import { Trans } from "@lingui/react";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";

import { AgentTextArea } from "./ui/AgentTextArea.tsx";
import { ConversationStarterFields } from "./editor/ConversationStarterFields.tsx";
import type { Dispatch, KeyboardEventHandler, RefObject, SetStateAction } from "react";
import { EditorBadgeLabel } from "./ui/EditorBadgeLabel.tsx";
import { AgentEditorSection } from "./editor/AgentEditorSection.tsx";
import { AgentAutoFillPanel, type AgentAutoFill } from "./editor/AgentAutoFillPanel.tsx";

interface AgentChatExperienceSettingsProps {
  showTemporaryChatSection: boolean;
  translate: Translate;
  temporaryChatByDefault: boolean;
  setTemporaryChatByDefault: Dispatch<SetStateAction<boolean>>;
  welcomeMessageRef: RefObject<any>;
  welcomeMessage: string;
  autoFill: AgentAutoFill;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  setWelcomeMessage: Dispatch<SetStateAction<string>>;
  handleKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
  conversationStarters: ConversationStarter[];
  setConversationStarters: (value: (previousState: any) => any[]) => void;
}

/** How a chat with the agent starts and looks. */
export function AgentChatExperienceSettings({
  showTemporaryChatSection,
  translate,
  temporaryChatByDefault,
  setTemporaryChatByDefault,
  welcomeMessageRef,
  welcomeMessage,
  autoFill,
  isGeneratingFields,
  isUpdating,
  setWelcomeMessage,
  handleKeyDown,
  conversationStarters,
  setConversationStarters,
}: AgentChatExperienceSettingsProps) {
  return (
    <div className="flex flex-col gap-1">
      <FormGroupCaption>
        <Trans id="Chat experience" />
      </FormGroupCaption>
      {showTemporaryChatSection ? (
        <AgentEditorSection
          sectionCode="temporary-chat"
          title={translate("Temporary chat")}
          indicator={
            temporaryChatByDefault ? (
              <EditorBadgeLabel>{translate("Enabled")}</EditorBadgeLabel>
            ) : null
          }
        >
          <LabeledToggleSwitch
            data-element-id="agents-editor-temporary-chat-checkbox"
            className="text-gray-200"
            label={translate("Enable temporary chat by default")}
            description={translate(
              "New chats with this AI agent will start as temporary chats. Temporary chats are not saved to the chat history. You can still turn this off before sending the first message.",
            )}
            enabled={temporaryChatByDefault}
            setEnabled={setTemporaryChatByDefault}
          />
        </AgentEditorSection>
      ) : null}
      <AgentEditorSection
        sectionCode="welcome-message"
        title={translate("Welcome message")}
        autoFocusedRef={welcomeMessageRef}
        indicator={
          welcomeMessage?.length > 0 ? (
            <EditorBadgeLabel>
              {translate("{welcomeMessageLength, plural, one {# character} other {# characters}}", {
                welcomeMessageLength: welcomeMessage.length,
              })}
            </EditorBadgeLabel>
          ) : null
        }
      >
        <div className="space-y-2">
          <div className="flex justify-between items-center gap-3">
            <div className="text-xs text-gray-500">
              <Trans id="The first message to send to the user when start a new chat." />
            </div>
            <AgentAutoFillPanel fieldName="welcome-message" {...autoFill} />
          </div>
          <AgentTextArea
            ref={welcomeMessageRef}
            data-element-id="ai-characters-welcome-message-input"
            disabled={isGeneratingFields || isUpdating}
            rows={3}
            placeholder={translate("Hello, I'm a life coach. How can I help you today?")}
            value={welcomeMessage}
            onChange={(event) => setWelcomeMessage(event.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </AgentEditorSection>
      <AgentEditorSection
        sectionCode="conversation-starters"
        title={translate("Conversation starters")}
        indicator={
          conversationStarters?.length > 0 ? (
            <EditorBadgeLabel>{conversationStarters.length}</EditorBadgeLabel>
          ) : null
        }
      >
        <div className="text-xs text-gray-500">
          <Trans id="Suggest some first messages for the user to select from in the beginning of the conversation." />
        </div>
        <ConversationStarterFields
          translate={translate}
          isGeneratingFields={isGeneratingFields}
          isUpdating={isUpdating}
          setConversationStarters={setConversationStarters}
          conversationStarters={conversationStarters}
        />
      </AgentEditorSection>
    </div>
  );
}
