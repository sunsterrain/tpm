import { McpStoreServerLinks } from "./McpStoreServerLinks.jsx";
import { McpServerApprovalNotice } from "./McpServerApprovalNotice.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";

import { TrustedConnectorsWarning } from "./McpStoreDetailElements.jsx";

export function McpStoreDetailContent({
  selectedServer,
  setIsExpanded,
  isExpanded,
  name,
  oauthCallbackURL,
  translate,
}) {
  return (
    <Stack space="4">
      <div>
        <Heading level={4} weight="semibold" mb="2">
          <Trans id="Nu4oKW" /* Description */ />
        </Heading>
        <Paragraph tone="grayLabel">{selectedServer.description}</Paragraph>
      </div>
      {selectedServer.author ||
      selectedServer.documentation ||
      selectedServer.support ||
      selectedServer.privacyPolicy ? (
        <McpStoreServerLinks selectedServer={selectedServer} />
      ) : null}
      <TrustedConnectorsWarning>
        <Trans
          id="EJnRVT" /* Only use connectors from developers you trust. TypingMind does not control or verify the c... */
        />
      </TrustedConnectorsWarning>
      {selectedServer.approvedClientsOnly ? (
        <McpServerApprovalNotice
          setIsExpanded={setIsExpanded}
          isExpanded={isExpanded}
          name={name}
          oauthCallbackURL={oauthCallbackURL}
          selectedServer={selectedServer}
          translate={translate}
        />
      ) : null}
    </Stack>
  );
}
