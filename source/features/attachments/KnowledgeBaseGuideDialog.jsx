import { Box } from "../../shared/ui/Box.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";
import { AccentIconBadge } from "./ui/AccentIconBadge.jsx";
import { OpenBookIcon } from "../../shared/icons/OpenBookIcon.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { IndentedStack } from "./ui/IndentedStack.jsx";
import { KnowledgeBaseDemoFrame, GoToAgentsPageColumn } from "./FilesElements.jsx";
import { i18n } from "@lingui/core";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { List } from "../../shared/ui/List.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";

export function KnowledgeBaseGuideDialog({ isOpen, setIsOpen, goToAgentPage }) {
  return (
    <AppDialog
      data-element-id="kb-files-guide-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      size="lg"
    >
      <ContainerBox antialiased space="5" spaceSm="7">
        <Stack textAlign="center" weight="semibold" textSize="2xl">
          <Trans id="8AULTO" /* How it works */ />
        </Stack>
        <Stack textSize="base" space="2">
          <Row gap="2">
            <AccentIconBadge>
              <OpenBookIcon size="4" />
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
            <KnowledgeBaseDemoFrame>
              <Box
                as="img"
                src="/assets/enable-search-knowledge-base-guide.png"
                fullWidth
                alt={i18n._({
                  id: "m3Q4rl" /* Enable search knowledge base demo */,
                })}
              />
            </KnowledgeBaseDemoFrame>
          </IndentedStack>
        </Stack>
        <Stack textSize="base" space="2">
          <Row gap="2">
            <AccentIconBadge>
              <ChatbotIcon size="4" />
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
          <ThemedButton data-element-id="kb-files-guide-agents-button" onClick={goToAgentPage}>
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
  );
}
