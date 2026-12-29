import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
} from "./context/composerContexts.ts";
import { Trans } from "@lingui/react";
import { DelayedTransition } from "../../../shared/ui/DelayedTransition.tsx";
import { Tooltip } from "react-tooltip";
import { ChatComposerStack } from "./ChatComposerStack.tsx";
import { ChatConversationStarterItem } from "./ChatConversationStarterItem.tsx";
import { ChatInputAttachmentList } from "./ChatInputAttachmentList.tsx";
import { ChatSpaceEndPart } from "./ChatSpaceEndPart.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function SuggestionsPanel(props: StackProps) {
  return (
    <Box
      fullWidth
      mx="auto"
      pt="2.5"
      transition="all"
      noPrint
      className="@container/chat-composer"
      {...props}
    />
  );
}

function TryAskingSection(props: StackProps) {
  return <Stack layout="grid" gap="2" columns="1" mb="1" columnsSm="2" {...props} />;
}

function SuggestionsHeading(props: StackProps) {
  return <Box tone="soft" textSize="xs" weight="medium" className="col-span-full" {...props} />;
}

export function ChatComposerSection() {
  const { contentWidth } = useWorkspaceOptions();
  const { isNewChat } = useChatSession();
  const { fallbackCharacter } = useComposerModel();
  const {
    handleMessageContentUpdate,
    hasDraftContent,
    appendReplyAndSubmit,
    ensureReadyToSend,
    focusTextInput,
  } = useComposerDraft();

  return (
    <SuggestionsPanel
      style={{
        maxWidth: contentWidth,
      }}
    >
      {isNewChat &&
      fallbackCharacter &&
      fallbackCharacter.conversationStarters?.length &&
      !hasDraftContent ? (
        <TryAskingSection
          overflow={
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
              ? "auto"
              : undefined
          }
          scrollbar={
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
          }
          maxHeight={
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
              ? "148px"
              : undefined
          }
        >
          <SuggestionsHeading>
            <Trans id="eP1iDc" /* Try asking */ />
          </SuggestionsHeading>
          {fallbackCharacter.conversationStarters.map((conversationStarter: any, index: number) => (
            <DelayedTransition
              style={{
                transitionDelay: `${index / 10}s`,
              }}
              className="flex"
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4"
              enterTo="opacity-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-4 h-0"
              key={conversationStarter.id}
            >
              <ChatConversationStarterItem
                appendReplyAndSubmit={appendReplyAndSubmit}
                focusTextInput={focusTextInput}
                ensureReadyToSend={ensureReadyToSend}
                conversationStarter={conversationStarter}
                handleMessageContentUpdate={handleMessageContentUpdate}
              />
            </DelayedTransition>
          ))}
          <Tooltip id="starter-tooltip" place="top">
            <Trans id="MMcsI2" /* Edit this message */ />
          </Tooltip>
        </TryAskingSection>
      ) : null}
      <ChatInputAttachmentList />
      <ChatComposerStack />
      <ChatSpaceEndPart />
    </SuggestionsPanel>
  );
}
