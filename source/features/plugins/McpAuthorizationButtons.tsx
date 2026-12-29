import { McpAuthenticationRequired } from "./McpAuthenticationRequired.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SpinningRefreshIcon } from "./ui/SpinningRefreshIcon.tsx";
import { Trans } from "@lingui/react";
import { ArrowUpRightIcon } from "../../shared/icons/ArrowUpRightIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import type { MouseEvent, MouseEventHandler, ComponentProps } from "react";

type McpAuthorizationNoticeProps = Omit<ComponentProps<"div">, "needsSignIn"> & {
  needsSignIn: string | null;
};

function McpAuthorizationNotice({ needsSignIn, ...props }: McpAuthorizationNoticeProps) {
  return (
    <div
      className={`flex justify-between items-center gap-4 p-4 rounded-xl ${needsSignIn ? "bg-yellow-50 dark:bg-yellow-400/20" : "bg-blue-50 dark:bg-blue-400/20"}`}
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
          className="whitespace-nowrap"
        >
          {isAuthorizing ? (
            <>
              <SpinningRefreshIcon />
              <Trans id="Authenticating..." />
            </>
          ) : (
            <>
              <ArrowUpRightIcon className="w-5 h-5" />
              <Trans id="Authenticate" />
            </>
          )}
        </ThemedButton>
      ) : isConnected ? null : (
        <ThemedButton
          data-element-id="mcp-connection-refresh-button"
          onClick={connect}
          disabled={isConnecting || disabled}
          theme="slate"
          className="whitespace-nowrap"
        >
          {isConnecting ? (
            <>
              <SpinningRefreshIcon />
              <Trans id="Connecting..." />
            </>
          ) : (
            <>
              <ArrowRightIcon className="w-5 h-5" />
              <Trans id="Connect" />
            </>
          )}
        </ThemedButton>
      )}
    </McpAuthorizationNotice>
  );
}
