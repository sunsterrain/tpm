import { McpStoreServerLinks } from "./McpStoreServerLinks.tsx";
import { McpServerApprovalNotice } from "./McpServerApprovalNotice.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";

import { TrustedConnectorsWarning } from "./McpStoreDetailElements.tsx";
import type { McpStoreServer, Translate } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface McpStoreDetailContentProps {
  selectedServer: McpStoreServer;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  isExpanded: boolean;
  name: string;
  oauthCallbackURL: string;
  translate: Translate;
}

export function McpStoreDetailContent({
  selectedServer,
  setIsExpanded,
  isExpanded,
  name,
  oauthCallbackURL,
  translate,
}: McpStoreDetailContentProps) {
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
