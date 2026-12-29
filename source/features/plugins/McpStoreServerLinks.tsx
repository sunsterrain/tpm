import type { McpStoreServer } from "../../shared/types";

import { Trans } from "@lingui/react";

export function McpStoreServerLinks({ selectedServer }: { selectedServer: McpStoreServer }) {
  return (
    <div>
      <h4 className="font-semibold mb-1">
        <Trans id="Created by" />
      </h4>
      <div className="flex flex-wrap text-gray-700 dark:text-gray-300 items-center gap-2">
        {selectedServer.author ? (
          <>
            {selectedServer.author.url ? (
              <a
                data-element-id="mcps-store-detail-author-link"
                href={selectedServer.author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-blue-500"
              >
                {selectedServer.author.name}
              </a>
            ) : (
              <span>{selectedServer.author.name}</span>
            )}
          </>
        ) : null}
        {(selectedServer.documentation || selectedServer.support || selectedServer.privacyPolicy) &&
        selectedServer.author ? (
          <span className="text-gray-400 dark:text-gray-500">•</span>
        ) : null}
        {selectedServer.documentation ? (
          <>
            <a
              data-element-id="mcps-store-detail-docs-link"
              href={selectedServer.documentation}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-blue-500"
            >
              <Trans id="Documentation" />
            </a>
            {(selectedServer.support || selectedServer.privacyPolicy) && (
              <span className="text-gray-400 dark:text-gray-500">•</span>
            )}
          </>
        ) : null}
        {selectedServer.support ? (
          <>
            <a
              data-element-id="mcps-store-detail-support-link"
              href={selectedServer.support}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-blue-500"
            >
              <Trans id="Support" />
            </a>
            {selectedServer.privacyPolicy && (
              <span className="text-gray-400 dark:text-gray-500">•</span>
            )}
          </>
        ) : null}
        {selectedServer.privacyPolicy ? (
          <a
            data-element-id="mcps-store-detail-privacy-link"
            href={selectedServer.privacyPolicy}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-blue-500"
          >
            <Trans id="Privacy Policy" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
