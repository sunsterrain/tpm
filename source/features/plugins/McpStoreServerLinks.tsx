import type { McpStoreServer } from "../../shared/types";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { Text } from "../../shared/ui/Text.tsx";

export function McpStoreServerLinks({ selectedServer }: { selectedServer: McpStoreServer }) {
  return (
    <div>
      <Heading level={4} weight="semibold" mb="1">
        <Trans id="NCIYDF" /* Created by */ />
      </Heading>
      <WrappingRow tone="grayLabel" align="center" gap="2">
        {selectedServer.author ? (
          <>
            {selectedServer.author.url ? (
              <TextLink
                data-element-id="mcps-store-detail-author-link"
                href={selectedServer.author.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="link"
              >
                {selectedServer.author.name}
              </TextLink>
            ) : (
              <span>{selectedServer.author.name}</span>
            )}
          </>
        ) : null}
        {(selectedServer.documentation || selectedServer.support || selectedServer.privacyPolicy) &&
        selectedServer.author ? (
          <Text tone="faintGray">•</Text>
        ) : null}
        {selectedServer.documentation ? (
          <>
            <TextLink
              data-element-id="mcps-store-detail-docs-link"
              href={selectedServer.documentation}
              target="_blank"
              rel="noopener noreferrer"
              variant="link"
            >
              <Trans id="TvY_XA" /* Documentation */ />
            </TextLink>
            {(selectedServer.support || selectedServer.privacyPolicy) && (
              <Text tone="faintGray">•</Text>
            )}
          </>
        ) : null}
        {selectedServer.support ? (
          <>
            <TextLink
              data-element-id="mcps-store-detail-support-link"
              href={selectedServer.support}
              target="_blank"
              rel="noopener noreferrer"
              variant="link"
            >
              <Trans id="XYLcNv" /* Support */ />
            </TextLink>
            {selectedServer.privacyPolicy && <Text tone="faintGray">•</Text>}
          </>
        ) : null}
        {selectedServer.privacyPolicy ? (
          <TextLink
            data-element-id="mcps-store-detail-privacy-link"
            href={selectedServer.privacyPolicy}
            target="_blank"
            rel="noopener noreferrer"
            variant="link"
          >
            <Trans id="LcET2C" /* Privacy Policy */ />
          </TextLink>
        ) : null}
      </WrappingRow>
    </div>
  );
}
