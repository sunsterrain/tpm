import type { ComponentProps } from "react";
import { IconButton } from "../../../shared/ui/IconButton.tsx";

import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";

import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { TypingMindLogoHeading } from "../ui/TypingMindLogoHeading.tsx";

import { isChatFeatureEnabled } from "../chatFeatures.ts";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../conversation/MessageRendering.ts";
import { MathRenderer } from "../../../shared/ui/MathRenderer.tsx";
import { Trans } from "@lingui/react";
import { PinnedCharacters } from "../../agents/PinnedCharacters.tsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.tsx";
import { DynamicContextResults } from "../../agents/DynamicContextResults.tsx";

/** What is shown above the first message: the logo, the welcome text, the agent and its context. */
export function ConversationIntro() {
  const { isTemporaryChat, isNewChat, persisted, messages, contextResults } = useChatSession();
  const { fallbackCharacter, selectCharacter, responseModels, memories, fallbackModel } =
    useComposerModel();
  const {
    customBrandSection,
    logoAlign,
    welcomeMessage,
    showWelcomeMessage,
    contentWidth,
    chatFeatures,
    orgForcedCharacter,
    systemCharacters,
    allowResetCharacter,
    allPlugins,
    initialChatSystemMessage,
  } = useWorkspaceOptions();
  const { onNewChatRequested, setOpenCharacterList, router } = useChatPageActions();
  const { clearErrors } = useComposerDraft();
  const { setModelInfoDialogModel, modelSettings } = useChatPanels();

  return (
    <>
      {isTemporaryChat ? (
        <div className="mx-auto p-4 text-center">
          <TemporaryChatSection>
            <Trans id="Temporary Chat" />
          </TemporaryChatSection>
          <div className="mt-2 text-gray-500 text-sm">
            <Trans id="This chat won't appear in your history" />
          </div>
        </div>
      ) : (
        <>
          {fallbackCharacter || !isNewChat ? null : (
            <>
              {customBrandSection ? (
                customBrandSection(logoAlign as "top" | undefined)
              ) : (
                <TypingMindLogoHeading align={logoAlign} />
              )}
              {welcomeMessage && isNewChat && showWelcomeMessage && (
                <div className="flex max-w-full justify-center">
                  <div
                    className="flex flex-col prose prose-sm dark:prose-invert px-10 mb-10 org-welcome-message text-center items-center"
                    style={{
                      maxWidth: contentWidth,
                    }}
                  >
                    <MathRenderer
                      remarkPlugins={REMARK_PLUGINS}
                      rehypePlugins={REHYPE_PLUGINS}
                      components={MARKDOWN_COMPONENTS}
                    >
                      {welcomeMessage}
                    </MathRenderer>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
      {isNewChat &&
      !fallbackCharacter &&
      isChatFeatureEnabled("pickCharacters", chatFeatures) &&
      !orgForcedCharacter ? (
        <PinnedCharacters
          systemCharacters={systemCharacters}
          onCharacterSelected={(event) => {
            if (isNewChat && !persisted) {
              onNewChatRequested({
                character: event,
              });
            } else if (isNewChat && persisted) {
              selectCharacter(event);
            }
          }}
          onOpen={() => setOpenCharacterList(true)}
          showDefaultCharacters={isChatFeatureEnabled("defaultCharacters", chatFeatures)}
          allowOpen={
            isChatFeatureEnabled("pickCharacters", chatFeatures) &&
            isChatFeatureEnabled("navBar", chatFeatures)
          }
        />
      ) : null}
      {fallbackCharacter ? (
        <CurrentCharacter
          showResetButtons={messages.length === 0 && allowResetCharacter}
          onReset={() => {
            if (isNewChat && !persisted) {
              onNewChatRequested();
            } else if (isNewChat && persisted) {
              selectCharacter(null);
            }
            const parsedURL = new URL(window.location.href);
            if (parsedURL.searchParams.has("agent")) {
              router.replace(parsedURL.pathname);
            }
          }}
          onChange={() => {
            setOpenCharacterList(true);
            clearErrors();
          }}
          allowChange={
            isChatFeatureEnabled("pickCharacters", chatFeatures) &&
            isChatFeatureEnabled("navBar", chatFeatures)
          }
          character={fallbackCharacter}
          installedPlugins={allPlugins}
          responseModels={responseModels}
          showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
          memories={memories}
          compact={messages.length > 0}
          contentWidth={contentWidth}
          onOpenDetails={() => setModelInfoDialogModel(fallbackModel || true)}
        />
      ) : null}
      {initialChatSystemMessage ? (
        <div className="flex px-6 justify-center">
          <ChatInitialContextButton
            icon={<CheckIcon className="text-green-500" />}
            data-element-id="chat-initial-context-button"
            onClick={() => modelSettings.openModelSettings()}
          >
            <Trans id="Initial Context Applied" />
          </ChatInitialContextButton>
        </div>
      ) : null}
      {contextResults.length ? (
        <div
          className="mx-auto"
          style={{
            maxWidth: contentWidth,
          }}
        >
          <DynamicContextResults results={contextResults} />
        </div>
      ) : null}
    </>
  );
}

function TemporaryChatSection(props: ComponentProps<"div">) {
  return (
    <div
      className="text-white bg-black px-4 py-1 rounded-full font-medium w-fit mx-auto"
      {...props}
    />
  );
}

function ChatInitialContextButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="rounded-md inline-flex items-center gap-2 text-sm cursor-pointer text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 justify-start hover:bg-gray-200 dark:hover:bg-gray-700"
      {...props}
    />
  );
}
