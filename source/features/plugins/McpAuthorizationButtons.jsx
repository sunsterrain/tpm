import { McpAuthorizationNotice } from "./McpAuthorizationButtonsElements.jsx";
import { McpAuthenticationRequired } from "./McpAuthenticationRequired.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SpinningRefreshIcon } from "./ui/SpinningRefreshIcon.jsx";
import { Trans } from "@lingui/react";
import { ArrowUpRightIcon } from "../../shared/icons/ArrowUpRightIcon.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";

export function McpAuthorizationButtons({
  authURL,
  isConnected,
  onSelectConnector,
  connectorLabel,
  connectorName,
  authorize,
  isAuthorizing,
  disabled,
  connect,
  isConnecting,
}) {
  return (
    <McpAuthorizationNotice needsSignIn={authURL}>
      <McpAuthenticationRequired
        authURL={authURL}
        isConnected={isConnected}
        onViaTextClicked={onSelectConnector}
        viaLabel={connectorLabel}
        via={connectorName}
      />
      {authURL ? (
        <ThemedButton
          data-element-id="mcp-connection-authenticate-button"
          onClick={authorize}
          disabled={isAuthorizing || disabled}
          theme="slate"
          nowrap
        >
          {isAuthorizing ? (
            <>
              <SpinningRefreshIcon />
              <Trans id="2FwEm8" /* Authenticating... */ />
            </>
          ) : (
            <>
              <ArrowUpRightIcon size="5" />
              <Trans id="OX6vme" /* Authenticate */ />
            </>
          )}
        </ThemedButton>
      ) : isConnected ? null : (
        <ThemedButton
          data-element-id="mcp-connection-refresh-button"
          onClick={connect}
          disabled={isConnecting || disabled}
          theme="slate"
          nowrap
        >
          {isConnecting ? (
            <>
              <SpinningRefreshIcon />
              <Trans id="J28zul" /* Connecting... */ />
            </>
          ) : (
            <>
              <ArrowRightIcon size="5" />
              <Trans id="iSLIjg" /* Connect */ />
            </>
          )}
        </ThemedButton>
      )}
    </McpAuthorizationNotice>
  );
}
