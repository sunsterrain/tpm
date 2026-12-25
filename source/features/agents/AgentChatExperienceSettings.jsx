import { Column } from "../../shared/ui/Column.jsx";
import { FormGroupCaption } from "./ui/FormGroupCaption.jsx";
import { Trans } from "@lingui/react";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { AgentTextArea } from "./ui/AgentTextArea.jsx";
import { ConversationStarterFields } from "./editor/ConversationStarterFields.jsx";

/** How a chat with the agent starts and looks. */
export function AgentChatExperienceSettings({
  showTemporaryChatSection,
  agentEditorRenderers,
  _,
  temporaryChatByDefault,
  renderBadgeLabel,
  setTemporaryChatByDefault,
  welcomeMessageRef,
  welcomeMessage,
  renderFieldset,
  isGeneratingFields,
  isUpdating,
  setWelcomeMessage,
  handleKeyDown,
  conversationStarters,
  setConversationStarters,
}) {
  return (
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="TFf1iY" /* Chat experience */ />
      </FormGroupCaption>
      {showTemporaryChatSection
        ? agentEditorRenderers({
            sectionCode: "temporary-chat",
            title: _({
              id: "Sng7u2" /* Temporary chat */,
            }),
            indicator: () => {
              if (temporaryChatByDefault)
                return renderBadgeLabel(
                  _({
                    id: "RxzN1M" /* Enabled */,
                  }),
                );
            },
            children: (
              <LabeledToggleSwitch
                data-element-id="agents-editor-temporary-chat-checkbox"
                className="text-gray-200"
                label={_({
                  id: "nvFwrl" /* Enable temporary chat by default */,
                })}
                description={_({
                  id: "7BpEuY" /* New chats with this AI agent will start as temporary chats. Temporary chats are not saved... */,
                })}
                enabled={temporaryChatByDefault}
                setEnabled={setTemporaryChatByDefault}
              />
            ),
          })
        : null}
      {agentEditorRenderers({
        sectionCode: "welcome-message",
        title: _({
          id: "_IAPcI" /* Welcome message */,
        }),
        autoFocusedRef: welcomeMessageRef,
        indicator: () => {
          if (welcomeMessage?.length > 0)
            return renderBadgeLabel(
              _({
                id: "0s2GxV" /* {welcomeMessageLength} characters */,
                values: {
                  welcomeMessageLength: welcomeMessage.length,
                },
              }),
            );
        },
        children: (
          <Stack space="2">
            <SplitRow gap="3">
              <Text as="div" scale="xs" tone="captionGray">
                <Trans
                  id="jherDw" /* The first message to send to the user when start a new chat. */
                />
              </Text>
              {renderFieldset("welcome-message")}
            </SplitRow>
            <AgentTextArea
              ref={welcomeMessageRef}
              data-element-id="ai-characters-welcome-message-input"
              disabled={isGeneratingFields || isUpdating}
              rows={3}
              placeholder={_({
                id: "C9r-t2" /* Hello, I'm a life coach. How can I help you today? */,
              })}
              value={welcomeMessage}
              onChange={(event) => setWelcomeMessage(event.target.value)}
              onKeyDown={handleKeyDown}
            />
          </Stack>
        ),
      })}
      {agentEditorRenderers({
        sectionCode: "conversation-starters",
        title: _({
          id: "sogJwa" /* Conversation starters */,
        }),
        indicator: () => {
          if (conversationStarters?.length > 0)
            return renderBadgeLabel(conversationStarters.length);
        },
        dataElementId: "ai-characters-conversation-starters",
        children: (
          <>
            <Text as="div" scale="xs" tone="captionGray">
              <Trans
                id="yAyOUJ" /* Suggest some first messages for the user to select from in the beginning of the conversati... */
              />
            </Text>
            <ConversationStarterFields
              _={_}
              isGeneratingFields={isGeneratingFields}
              isUpdating={isUpdating}
              setConversationStarters={setConversationStarters}
              conversationStarters={conversationStarters}
            />
          </>
        ),
      })}
    </Column>
  );
}
