import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { McpAuthenticationRequired } from "./McpAuthenticationRequired.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SpinningRefreshIcon } from "./ui/SpinningRefreshIcon.tsx";
import { Trans } from "@lingui/react";
import { ArrowUpRightIcon } from "../../shared/icons/ArrowUpRightIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import type { MouseEvent, MouseEventHandler, ComponentProps } from "react";

type McpAuthorizationNoticeProps = Omit<ComponentProps<typeof SplitRow>, "needsSignIn"> & {
  needsSignIn: string | null;
};

function McpAuthorizationNotice({ needsSignIn, ...props }: McpAuthorizationNoticeProps) {
  return (
    <SplitRow
      gap="4"
      padding="4"
      rounded="xl"
      className={
        needsSignIn ? "bg-yellow-50 dark:bg-yellow-400/20" : "bg-blue-50 dark:bg-blue-400/20"
      }
      {...props}
    />
  );
}

interface McpAuthorizationButtonsProps {
  authURL: string | null;
  isConnected: boolean;
  onSelectConnector: MouseEventHandler<HTMLButtonElement>;
  connectorLabel: string;
  connectorName: string | null | undefined;
  authorize: (event: MouseEvent<any>) => void;
  isAuthorizing: boolean;
  disabled: boolean;
  connect: (event: MouseEvent<any>) => void;
  isConnecting: boolean;
}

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
}: McpAuthorizationButtonsProps) {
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
