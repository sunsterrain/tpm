import type { McpStoreServer } from "../../shared/types";
import type { Translate } from "../../shared/types";
import {
  RequiresApprovalCard,
  McpsStoreDetailWarningToggle,
  WarningExpandedChevron,
  WarningCollapsedChevron,
  CurrentlyOnlyAccSection,
  CurrentlyOnlyAccText,
  YourWorkspaceRedirectUrlText,
  OauthCallbackText,
} from "./McpStoreDetailElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { Dispatch, SetStateAction } from "react";

interface McpServerApprovalNoticeProps {
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  isExpanded: boolean;
  name: string;
  oauthCallbackURL: string;
  selectedServer: McpStoreServer;
  translate: Translate;
}

export function McpServerApprovalNotice({
  setIsExpanded,
  isExpanded,
  name,
  oauthCallbackURL,
  selectedServer,
  translate,
}: McpServerApprovalNoticeProps) {
  return (
    <RequiresApprovalCard>
      <McpsStoreDetailWarningToggle
        data-element-id="mcps-store-detail-warning-toggle-button"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? <WarningExpandedChevron /> : <WarningCollapsedChevron />}
        <Text tone="dangerStrong" scale="sm" weight="medium">
          <Trans
            id="2ie2kg"
            /* {connectorName} requires approval - registration may be needed */ values={{
              connectorName: name,
            }}
          />
        </Text>
      </McpsStoreDetailWarningToggle>
      {isExpanded ? (
        <CurrentlyOnlyAccSection>
          <CurrentlyOnlyAccText>
            <Trans
              id="CYx1PA"
              /* {connectorName} currently only accepts connections from approved sources. You may need to... */ values={{
                connectorName: name,
              }}
            />
          </CurrentlyOnlyAccText>
          {oauthCallbackURL ? (
            <Stack mb="3">
              <YourWorkspaceRedirectUrlText>
                <Trans id="xYbbJs" /* Your workspace redirect URL: */ />
              </YourWorkspaceRedirectUrlText>
              <Row gap="2">
                <OauthCallbackText>{oauthCallbackURL}</OauthCallbackText>
                <CopyContentButton content={oauthCallbackURL} />
              </Row>
            </Stack>
          ) : null}
          {selectedServer.documentation || selectedServer.support || selectedServer.author?.url ? (
            <Box tone="dangerStrong" textSize="sm">
              <Text weight="medium">
                <Trans
                  id="4NtIm6"
                  /* More info about {connectorName} MCP: */ values={{
                    connectorName: name,
                  }}
                />{" "}
              </Text>
              <WrappingRow align="center" gap="2" mt="1">
                {selectedServer.documentation ? (
                  <>
                    <TextLink
                      data-element-id="mcps-store-detail-warning-docs-link"
                      href={selectedServer.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="danger"
                    >
                      <Trans id="TvY_XA" /* Documentation */ />
                    </TextLink>
                    {(selectedServer.support || selectedServer.author?.url) && (
                      <Text tone="red-400 | red-500">•</Text>
                    )}
                  </>
                ) : null}
                {selectedServer.support ? (
                  <>
                    <TextLink
                      data-element-id="mcps-store-detail-warning-support-link"
                      href={selectedServer.support}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="danger"
                    >
                      <Trans id="XYLcNv" /* Support */ />
                    </TextLink>
                    {selectedServer.author?.url && <Text tone="red-400 | red-500">•</Text>}
                  </>
                ) : null}
                {selectedServer.author?.url ? (
                  <TextLink
                    data-element-id="mcps-store-detail-warning-author-link"
                    href={selectedServer.author.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="danger"
                  >
                    {selectedServer.author.name ||
                      translate({
                        id: "VbeIOx" /* Author */,
                      })}
                  </TextLink>
                ) : null}
              </WrappingRow>
            </Box>
          ) : null}
        </CurrentlyOnlyAccSection>
      ) : null}
    </RequiresApprovalCard>
  );
}
