import { ChatbotIcon } from "./icons/ChatbotIcon.jsx";
import { OpenBookIcon } from "./icons/OpenBookIcon.jsx";
import { LoadingSpinner } from "./icons/LoadingSpinner.jsx";
import { ThemedButton } from "./ui/ThemedButton.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AppDialog } from "./Dialog.jsx";
import { useHostedUser } from "./account/HostedUserProvider.jsx";
import { useAvailablePlugins } from "./agents/SkillArchiveUtilities.jsx";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { SEARCH_KB_PLUGIN_ID } from "./state/ApplicationConstants.jsx";
import { resolveApiOrigin } from "./ChatUtilities.jsx";
import { ScreenScroller } from "./components/common/ScreenScroller.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { CenteredRow } from "./components/ui/CenteredRow.jsx";
import { Column } from "./components/ui/Column.jsx";
import { Row } from "./components/ui/Row.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { RedBlock } from "./components/common/RedBlock.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
import { ContainerBox } from "./components/ui/ContainerBox.jsx";
import { IndentedStack } from "./components/common/IndentedStack.jsx";
import { Box } from "./components/ui/Box.jsx";
import { List } from "./components/ui/List.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
function Files({ goToAgentPage, onLoginCloudSync }) {
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(true);
  const [state, setState] = useState(null);
  const [src, setSrc] = useState(null);
  const { cloudTokenPayload } = useHostedUser();
  const [isOpen, setIsOpen] = useState(false);
  const { allPlugins, installBuiltInPlugins } = useAvailablePlugins();
  allPlugins.find((allPlugin) => allPlugin.id === SEARCH_KB_PLUGIN_ID);
  useEffect(() => {
    if (cloudTokenPayload) {
      loadCloudFiles();
    }
  }, [cloudTokenPayload]);
  const loadCloudFiles = async () => {
    try {
      setShowLoadingSpinner(true);
      setState("");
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
        setState(responseData.userMessage || i18n._(messageFWsBTs));
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs));
        return;
      }
      const responseData = await response.json();
      setSrc(responseData.url);
    } catch (error) {
      setState(i18n._(messageFWsBTs));
      console.error(error);
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  return (
    <ScreenScroller>
      <Column fullWidth fullHeight>
        <Column
          align="start"
          justify="between"
          gap="2"
          fullWidth
          padding="6"
          responsiveRow
        >
          <div>
            <Heading scale="xl3" weight="bold" layout="rowStart" gap="2">
              <span>
                <Trans id="yWH3P0" /* Knowledge Base */ />{" "}
              </span>
            </Heading>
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
        </Column>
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
                {state ? <RedBlock>{state}</RedBlock> : null}
              </CenteredRow>
            )}
          </>
        ) : (
          <Column align="center" justify="center" growWide>
            <img
              src="/assets/kb-connections-small.png"
              className="w-full max-w-[467px] aspect-[895/467]"
            />
            <Stack maxWidth="xl" mx="auto" textAlign="center" textSize="sm">
              <Stack my="4" tone="captionGray" space="2">
                <div>
                  <Trans
                    id="XviHNU" /* Upload or connect your data. AI agents can lookup documents from your knowledge base when... */
                  />
                </div>
              </Stack>
              <Stack my="4" mb="2" textSize="sm" weight="medium">
                <Trans
                  id="Oal4RA" /* Login to TypingMind Cloud to get started */
                />
              </Stack>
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
            </Stack>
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
              <Box
                padding="1.5"
                rounded="full"
                tone="white"
                fill="accent"
                fitHeight
              >
                <OpenBookIcon className="w-4 h-4" />
              </Box>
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
              <Box
                line="slate"
                rounded="2xl"
                mx="auto"
                overflow="hidden"
                bordered
                className="w-[250px] @[400px]:w-[320px] aspect-[756/226]"
              >
                <img
                  src="/assets/enable-search-knowledge-base-guide.png"
                  className="w-full"
                  alt={i18n._({
                    id: "m3Q4rl" /* Enable search knowledge base demo */,
                  })}
                />
              </Box>
            </IndentedStack>
          </Stack>
          <Stack textSize="base" space="2">
            <Row gap="2">
              <Box
                padding="1.5"
                rounded="full"
                tone="white"
                fill="accent"
                fitHeight
              >
                <ChatbotIcon className="w-4 h-4" />
              </Box>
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
          <Column
            borderTop
            line="slate"
            pt="5"
            extraClassName="sm:pt-7"
            textAlign="center"
            align="center"
            justify="center"
            gap="2"
            gapSm="4"
          >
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
          </Column>
        </ContainerBox>
      </AppDialog>
    </ScreenScroller>
  );
}
const FilesApi = {
  default: Files,
};
export { FilesApi };
