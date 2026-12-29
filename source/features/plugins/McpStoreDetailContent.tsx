import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { McpStoreServerLinks } from "./McpStoreServerLinks.tsx";
import { McpServerApprovalNotice } from "./McpServerApprovalNotice.tsx";

import { Trans } from "@lingui/react";

import type { McpStoreServer, Translate } from "../../shared/types";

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
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold mb-2">
          <Trans id="Description" />
        </h4>
        <p className="text-gray-700 dark:text-gray-300">{selectedServer.description}</p>
      </div>
      {selectedServer.author ||
      selectedServer.documentation ||
      selectedServer.support ||
      selectedServer.privacyPolicy ? (
        <McpStoreServerLinks selectedServer={selectedServer} />
      ) : null}
      <TrustedConnectorsWarning>
        <Trans id="Only use connectors from developers you trust. TypingMind does not control or verify the content or behavior of third-party MCP connectors." />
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
    </div>
  );
}

function TrustedConnectorsWarning(props: ComponentProps<"p">) {
  return (
    <p
      className="bg-amber-50 dark:bg-amber-900/20 text-sm font-medium rounded-md px-3 py-2 border border-amber-200 dark:border-amber-700 text-amber-800 dark:text-amber-300"
      {...props}
    />
  );
}
