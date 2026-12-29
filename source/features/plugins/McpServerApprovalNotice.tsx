import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { Button } from "../../shared/ui/Button.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";

import type { McpStoreServer, Translate } from "../../shared/types";

import { Trans } from "@lingui/react";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";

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
      <Button
        className="w-full flex items-center gap-2 text-start"
        data-element-id="mcps-store-detail-warning-toggle-button"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? (
          <ChevronDownIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
        ) : (
          <ChevronRightIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
        )}
        <span className="text-red-800 dark:text-red-300 text-sm font-medium">
          <Trans
            id="{connectorName} requires approval - registration may be needed"
            values={{
              connectorName: name,
            }}
          />
        </span>
      </Button>
      {isExpanded ? (
        <div className="mt-3 pt-3 border-t border-red-200 dark:border-red-600">
          <p className="text-red-800 dark:text-red-300 text-sm font-medium mb-3">
            <Trans
              id="{connectorName} currently only accepts connections from approved sources. You may need to register your workspace redirect URL with {connectorName} before using this connector."
              values={{
                connectorName: name,
              }}
            />
          </p>
          {oauthCallbackURL ? (
            <div className="mb-3">
              <p className="text-red-800 dark:text-red-300 text-sm font-medium mb-1">
                <Trans id="Your workspace redirect URL:" />
              </p>
              <div className="flex items-center gap-2">
                <OauthCallbackText>{oauthCallbackURL}</OauthCallbackText>
                <CopyContentButton content={oauthCallbackURL} />
              </div>
            </div>
          ) : null}
          {selectedServer.documentation || selectedServer.support || selectedServer.author?.url ? (
            <div className="text-red-800 dark:text-red-300 text-sm">
              <span className="font-medium">
                <Trans
                  id="More info about {connectorName} MCP:"
                  values={{
                    connectorName: name,
                  }}
                />{" "}
              </span>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                {selectedServer.documentation ? (
                  <>
                    <a
                      data-element-id="mcps-store-detail-warning-docs-link"
                      href={selectedServer.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dark:text-red-400 hover:underline text-red-600"
                    >
                      <Trans id="Documentation" />
                    </a>
                    {(selectedServer.support || selectedServer.author?.url) && (
                      <span className="text-red-400 dark:text-red-500">•</span>
                    )}
                  </>
                ) : null}
                {selectedServer.support ? (
                  <>
                    <a
                      data-element-id="mcps-store-detail-warning-support-link"
                      href={selectedServer.support}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dark:text-red-400 hover:underline text-red-600"
                    >
                      <Trans id="Support" />
                    </a>
                    {selectedServer.author?.url && (
                      <span className="text-red-400 dark:text-red-500">•</span>
                    )}
                  </>
                ) : null}
                {selectedServer.author?.url ? (
                  <a
                    data-element-id="mcps-store-detail-warning-author-link"
                    href={selectedServer.author.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark:text-red-400 hover:underline text-red-600"
                  >
                    {selectedServer.author.name || translate("Author")}
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </RequiresApprovalCard>
  );
}

function RequiresApprovalCard(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-red-50 dark:bg-red-900/20 rounded-md px-3 py-3 border border-red-200 dark:border-red-700"
      {...props}
    />
  );
}

function OauthCallbackText(props: ComponentProps<"code">) {
  return (
    <code
      className="bg-white dark:bg-gray-800 text-xs rounded px-2 py-1 flex-1 border-red-200 border break-all dark:border-red-600 text-red-900 dark:text-red-100"
      {...props}
    />
  );
}
