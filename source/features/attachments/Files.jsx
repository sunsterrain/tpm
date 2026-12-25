import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { OpenBookIcon } from "../../shared/icons/OpenBookIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { SEARCH_KB_PLUGIN_ID } from "../../shared/constants/ApplicationConstants.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { ScreenScroller } from "../../shared/ui/common/ScreenScroller.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RedBlock } from "../../shared/ui/common/RedBlock.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { IndentedStack } from "../../shared/ui/common/IndentedStack.jsx";
import { List } from "../../shared/ui/List.jsx";
import { AccentIconBadge } from "../../shared/ui/layout/AccentIconBadge.jsx";
import { CenteredDialogText } from "../../shared/ui/layout/CenteredDialogText.jsx";
import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.jsx";
import {
  CloudLoginPrompt,
  EnableSearchKnowledgeBaseDemoCard,
  GoToAgentsPageColumn,
  KnowledgeBaseHeading,
} from "./FilesElements.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

function Files({ goToAgentPage, onLoginCloudSync }) {
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [src, setSrc] = useState(null);
  const { cloudTokenPayload } = useHostedUser();
  const [isOpen, setIsOpen] = useState(false);
  const { allPlugins, installBuiltInPlugins } = useAvailablePlugins();
  allPlugins.find((plugin) => plugin.id === SEARCH_KB_PLUGIN_ID);
  useEffect(() => {
    if (cloudTokenPayload) {
      loadCloudFiles();
    }
  }, [cloudTokenPayload]);
  const loadCloudFiles = async () => {
    try {
      setShowLoadingSpinner(true);
      setErrorMessage("");
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/knowledge/portal",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          responseData.userMessage || i18n._(somethingWentWrongMessage),
        );
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        return;
      }
      const responseData = await response.json();
      setSrc(responseData.url);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  return (
    <ScreenScroller>
      <Column fullWidth fullHeight>
        <ResponsiveTitleBar padding="6">
          <div>
            <KnowledgeBaseHeading>
              <span>
                <Trans id="yWH3P0" /* Knowledge Base */ />{" "}
              </span>
            </KnowledgeBaseHeading>
            <Stack tone="captionGray" textSize="sm" mt="2">
              <Trans
                id="qgyLhK" /* Connect data sources to create a knowledge base for your AI agents */
              />
            </Stack>
          </div>
          <ThemedButton
            data-element-id="kb-files-guide-button"
            onClick={() => setIsOpen(true)}
            theme="blue"
            nowrap
          >
            <span>
              <Trans id="8AULTO" /* How it works */ />
            </span>
          </ThemedButton>
        </ResponsiveTitleBar>
        {cloudTokenPayload ? (
          <>
            {src ? (
              <iframe
                className="flex-grow border-t border-gray-200"
                src={src}
              />
            ) : (
              <CenteredRow fullWidth fullHeight>
                {showLoadingSpinner ? <LoadingSpinner /> : null}
                {errorMessage ? <RedBlock>{errorMessage}</RedBlock> : null}
              </CenteredRow>
            )}
          </>
        ) : (
          <Column align="center" justify="center" growWide>
            <img
              src="/assets/kb-connections-small.png"
              className="w-full max-w-[467px] aspect-[895/467]"
            />
            <CenteredDialogText>
              <Stack my="4" tone="captionGray" space="2">
                <div>
                  <Trans
                    id="XviHNU" /* Upload or connect your data. AI agents can lookup documents from your knowledge base when... */
                  />
                </div>
              </Stack>
              <CloudLoginPrompt>
                <Trans
                  id="Oal4RA" /* Login to TypingMind Cloud to get started */
                />
              </CloudLoginPrompt>
              <ThemedButton
                data-element-id="kb-files-enable-cloud-button"
                onClick={onLoginCloudSync}
              >
                →
                <span>
                  <Trans id="CYhTmg" /* Enable TypingMind Cloud */ />
                </span>
              </ThemedButton>
              <Stack textSize="sm" tone="captionGray" my="4">
                <TextLink
                  data-element-id="kb-files-docs-link"
                  href="https://docs.typingmind.com/knowledge-base-(rag)"
                  variant="link"
                  weight="semibold"
                  target="_blank"
                >
                  {" "}
                  {"→ "}
                  <Trans id="BpKSYw" /* Learn more about Knowledge Base */ />
                </TextLink>
              </Stack>
            </CenteredDialogText>
          </Column>
        )}
      </Column>
      <AppDialog
        data-element-id="kb-files-guide-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        wide={true}
      >
        <ContainerBox antialiased space="5" spaceSm="7">
          <Stack textAlign="center" weight="semibold" textSize="2xl">
            <Trans id="8AULTO" /* How it works */ />
          </Stack>
          <Stack textSize="base" space="2">
            <Row gap="2">
              <AccentIconBadge>
                <OpenBookIcon className="w-4 h-4" />
              </AccentIconBadge>
              <Paragraph scale="lg" weight="semibold">
                <Trans id="QTYFtz" /* How to enable Knowledge Base */ />
              </Paragraph>
            </Row>
            <IndentedStack>
              <p>
                <Trans
                  id="FPqUH0" /* Toggle the Knowledge Base icon in the chat box to enable or disable the AI from searching... */
                />
              </p>
              <EnableSearchKnowledgeBaseDemoCard>
                <img
                  src="/assets/enable-search-knowledge-base-guide.png"
                  className="w-full"
                  alt={i18n._({
                    id: "m3Q4rl" /* Enable search knowledge base demo */,
                  })}
                />
              </EnableSearchKnowledgeBaseDemoCard>
            </IndentedStack>
          </Stack>
          <Stack textSize="base" space="2">
            <Row gap="2">
              <AccentIconBadge>
                <ChatbotIcon className="w-4 h-4" />
              </AccentIconBadge>
              <Paragraph scale="lg" weight="semibold">
                <Trans id="QP1jA8" /* How to use with AI Agents */ />
              </Paragraph>
            </Row>
            <IndentedStack>
              <List space="2" ms="4" marker="disc">
                {[
                  i18n._({
                    id: "ThcfT_" /* Go to Agents → Select an AI agent → Edit */,
                  }),
                  i18n._({
                    id: "cJCrbM" /* Set Knowledge base access to "All" or "None" or "Tag based" */,
                  }),
                  i18n._({
                    id: "S3fff1" /* Start a new chat with the AI agent with Knowledge Base enabled. */,
                  }),
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </List>
            </IndentedStack>
          </Stack>
          <GoToAgentsPageColumn>
            <ThemedButton
              data-element-id="kb-files-guide-agents-button"
              onClick={goToAgentPage}
            >
              <span>
                <Trans id="ItbKtc" /* Go to Agents page */ />
              </span>
            </ThemedButton>
            <TextLink
              data-element-id="kb-files-guide-docs-link"
              href="https://docs.typingmind.com/knowledge-base-(rag)"
              variant="linkAuto"
              target="_blank"
            >
              <Trans id="BpKSYw" /* Learn more about Knowledge Base */ />
              {" →"}
            </TextLink>
          </GoToAgentsPageColumn>
        </ContainerBox>
      </AppDialog>
    </ScreenScroller>
  );
}

export const FilesApi = {
  default: Files,
};
