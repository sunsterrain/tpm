import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";

import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { TypingMindLogoHeading } from "../ui/TypingMindLogoHeading.jsx";

import { isChatFeatureEnabled } from "../chatFeatures.ts";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../conversation/MessageRendering.ts";
import { MathRenderer } from "../../../shared/ui/MathRenderer.jsx";
import { Trans } from "@lingui/react";
import { PinnedCharacters } from "../../agents/PinnedCharacters.jsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";
import { DynamicContextResults } from "../../agents/DynamicContextResults.jsx";

import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import {
  ChatInitialContextButton,
  TemporaryChatSection,
  WelcomeMessageColumn,
} from "./ConversationBodyElements.jsx";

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
        <Stack mx="auto" padding="4" textAlign="center">
          <TemporaryChatSection>
            <Trans id="fcu9l_" /* Temporary Chat */ />
          </TemporaryChatSection>
          <Stack mt="2" tone="captionGray" textSize="sm">
            <Trans id="NXJNUg" /* This chat won't appear in your history */ />
          </Stack>
        </Stack>
      ) : (
        <>
          {fallbackCharacter || !isNewChat ? null : (
            <>
              {customBrandSection ? (
                customBrandSection(logoAlign)
              ) : (
                <TypingMindLogoHeading align={logoAlign} />
              )}
              {welcomeMessage && isNewChat && showWelcomeMessage && (
                <Row maxWidth="full" justify="center" align="none">
                  <WelcomeMessageColumn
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
                  </WelcomeMessageColumn>
                </Row>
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
        <Row px="6" justify="center" align="none">
          <ChatInitialContextButton
            icon={<CheckIcon className="text-green-500" />}
            data-element-id="chat-initial-context-button"
            onClick={() => modelSettings.openModelSettings()}
          >
            <Trans id="BjFC8p" /* Initial Context Applied */ />
          </ChatInitialContextButton>
        </Row>
      ) : null}
      {contextResults.length ? (
        <Stack
          mx="auto"
          style={{
            maxWidth: contentWidth,
          }}
        >
          <DynamicContextResults results={contextResults} />
        </Stack>
      ) : null}
    </>
  );
}
