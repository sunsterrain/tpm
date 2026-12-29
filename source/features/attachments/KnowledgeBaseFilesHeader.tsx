import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { ResponsiveTitleBar } from "../../shared/ui/layout/ResponsiveTitleBar.tsx";
import { KnowledgeBaseHeading, CloudLoginPrompt } from "./FilesElements.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { CenteredDialogText } from "../../shared/ui/layout/CenteredDialogText.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface KnowledgeBaseFilesHeaderProps {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  cloudTokenPayload: Record<string, any> | null;
  connectorsFrameURL: string;
  isLoading: boolean;
  errorMessage: string | null;
  onLoginCloudSync?: (event: MouseEvent<any>) => void;
}

export function KnowledgeBaseFilesHeader({
  setIsOpen,
  cloudTokenPayload,
  connectorsFrameURL,
  isLoading,
  errorMessage,
  onLoginCloudSync,
}: KnowledgeBaseFilesHeaderProps) {
  return (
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
          {connectorsFrameURL ? (
            <Box as="iframe" borderTop line="light" growWide src={connectorsFrameURL} />
          ) : (
            <CenteredRow fullWidth fullHeight>
              {isLoading ? <LoadingSpinner /> : null}
              {errorMessage ? (
                <Text as="div" tone="error">
                  {errorMessage}
                </Text>
              ) : null}
            </CenteredRow>
          )}
        </>
      ) : (
        <Column align="center" justify="center" growWide>
          <Box
            as="img"
            src="/assets/kb-connections-small.png"
            fullWidth
            maxWidth="467px"
            aspect="895/467"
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
              <Trans id="Oal4RA" /* Login to TypingMind Cloud to get started */ />
            </CloudLoginPrompt>
            <ThemedButton data-element-id="kb-files-enable-cloud-button" onClick={onLoginCloudSync}>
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
  );
}
