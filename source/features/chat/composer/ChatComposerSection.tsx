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
    <div
      className="w-full mx-auto pt-2.5 transition-all hide-when-print @container/chat-composer"
      style={{
        maxWidth: contentWidth,
      }}
    >
      {isNewChat &&
      fallbackCharacter &&
      fallbackCharacter.conversationStarters?.length &&
      !hasDraftContent ? (
        <div
          className={`grid gap-2 grid-cols-1 mb-1 sm:grid-cols-2 ${
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
              ? "overflow-auto"
              : ""
          } ${
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
              ? "custom-scrollbar"
              : ""
          } ${
            fallbackCharacter.conversationStarters.length > 4 ||
            (fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768)
              ? "max-h-[148px]"
              : ""
          }`}
        >
          <div className="text-slate-500 dark:text-slate-400 text-xs font-medium col-span-full">
            <Trans id="Try asking" />
          </div>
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
            <Trans id="Edit this message" />
          </Tooltip>
        </div>
      ) : null}
      <ChatInputAttachmentList />
      <ChatComposerStack />
      <ChatSpaceEndPart />
    </div>
  );
}
