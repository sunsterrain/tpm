import type { Translate } from "../../shared/types";
import { McpAuthorizationButtons } from "./McpAuthorizationButtons.tsx";

import { McpConnectedAccount } from "./McpConnectedAccount.tsx";
import { McpConnectionActions } from "./McpConnectionActions.tsx";

import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import { authorizeInPopup } from "../chat/generation/authorizeInPopup.ts";

import { Row } from "../../shared/ui/Row.tsx";

import { ConnectionStatusRow } from "./ui/ConnectionStatusRow.tsx";

import { McpAccountPicture } from "./McpConnectionAuthenticationElements.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface FormatTimeUntilExpiryInput {
  diffDays: number;
  _: Translate;
  diffHours: number;
  diffMinutes: number;
  diffSeconds: number;
}

function formatTimeUntilExpiry({
  diffDays,
  _,
  diffHours,
  diffMinutes,
  diffSeconds,
}: FormatTimeUntilExpiryInput) {
  if (diffDays > 0)
    return _({
      id: "-wcF9q" /* {diffDays} days */,
      values: {
        diffDays,
      },
    });
  if (diffHours > 0)
    return _({
      id: "JWtoDd" /* {diffHours} hours */,
      values: {
        diffHours,
      },
    });
  if (diffMinutes > 0)
    return _({
      id: "OVa5p3" /* {diffMinutes} minutes */,
      values: {
        diffMinutes,
      },
    });
  return _({
    id: "YwrWkS" /* {diffSeconds} seconds */,
    values: {
      diffSeconds,
    },
  });
}

interface McpConnectionAuthenticationProps {
  connection: any;
  isConnected: boolean;
  authURL: string | null;
  disabled: boolean;
  onAuthenticated: (params: Record<string, any>) => void;
  onConnect: () => void;
  onDisconnect: () => void;
  onAuthURLUsed: () => void;
  connectorName: string | null | undefined;
  onSelectConnector: MouseEventHandler<HTMLButtonElement>;
}

export function McpConnectionAuthentication({
  connection,
  isConnected,
  authURL,
  disabled,
  onAuthenticated,
  onConnect,
  onDisconnect,
  onAuthURLUsed,
  connectorName,
  onSelectConnector,
}: McpConnectionAuthenticationProps) {
  const { _ } = useLingui();
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    if (!connection.accessExpiredAt) return;
    const intervalID = setInterval(() => {
      setDate(new Date());
    }, 30_000);
    return () => clearInterval(intervalID);
  }, [connection.accessExpiredAt]);
  const expirationInfo = useMemo(() => {
    if (!connection.accessExpiredAt) return null;
    const millisecondsLeft = new Date(connection.accessExpiredAt).getTime() - date.getTime();
    const isExpired = millisecondsLeft <= 0;
    let remainingTime = _({
      id: "M1RnFv" /* Expired */,
    });
    if (!isExpired) {
      const diffSeconds = Math.floor(millisecondsLeft / 1000);
      const diffMinutes = Math.floor(diffSeconds / 60);
      const diffHours = Math.floor(diffMinutes / 60);
      const diffDays = Math.floor(diffHours / 24);
      remainingTime = formatTimeUntilExpiry({ diffDays, _, diffHours, diffMinutes, diffSeconds });
    }
    return {
      isExpired,
      remainingTime,
    };
  }, [connection.accessExpiredAt, date, _]);
  const connectorLabel =
    connectorName ||
    _({
      id: "ojBKr2" /* Select Connector */,
    });
  const { connectedAccountName } = connection;
  const { name, email, preferred_username, sub } = connection.openID || {};
  const authorize = async () => {
    if (authURL && !isAuthorizing) {
      setIsAuthorizing(true);
      try {
        const authorizationResult = await authorizeInPopup(authURL);
        if (authorizationResult.error) {
          const error_description =
            authorizationResult.error_description ||
            authorizationResult.error ||
            _({
              id: "8rlI7E" /* OAuth authentication failed */,
            });
          console.error("MCP OAuth Error:", error_description);
          toast.error(error_description);
          return;
        }
        if (authorizationResult.code && authorizationResult.state)
          onAuthenticated(authorizationResult);
        else {
          const missingParametersMessage = _({
            id: "xpeG98" /* Missing OAuth parameters */,
          });
          console.error("MCP OAuth Error:", missingParametersMessage);
          toast.error(missingParametersMessage);
        }
      } catch (error: any) {
        toast.error(error.message);
      } finally {
        onAuthURLUsed?.();
        setIsAuthorizing(false);
      }
    }
  };
  const connect = async (event: MouseEvent<any> | MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (onConnect && !isConnecting && !disabled) {
      try {
        setIsConnecting(true);
        await onConnect();
      } catch (error) {
        console.error("Refresh error:", error);
      } finally {
        setIsConnecting(false);
      }
    }
  };
  const disconnect = async () => {
    if (onDisconnect && !isDisconnecting && !disabled) {
      try {
        setIsDisconnecting(true);
        await onDisconnect();
      } catch (error) {
        console.error("Disconnect error:", error);
      } finally {
        setIsDisconnecting(false);
      }
    }
  };
  return (
    <>
      {!isConnected || authURL ? (
        <McpAuthorizationButtons
          authURL={authURL}
          isConnected={isConnected}
          onSelectConnector={onSelectConnector}
          connectorLabel={connectorLabel}
          connectorName={connectorName}
          authorize={authorize}
          isAuthorizing={isAuthorizing}
          disabled={disabled}
          connect={connect}
          isConnecting={isConnecting}
        />
      ) : null}
      {isConnected ? (
        <ConnectionStatusRow>
          <Row grow align="start" gap="3">
            {connection.openID?.picture ? (
              <McpAccountPicture
                src={connection.openID.picture}
                alt={
                  connection.openID.name ||
                  _({
                    id: "vERlcd" /* Profile */,
                  })
                }
                onError={(event: any) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <McpConnectedAccount
              via={connectorName}
              onViaTextClicked={onSelectConnector}
              connection={connection}
              name={name}
              email={email}
              preferred_username={preferred_username}
              sub={sub}
              expirationInfo={expirationInfo}
              connectedAccountName={connectedAccountName}
            />
          </Row>
          <McpConnectionActions
            connect={connect}
            isConnecting={isConnecting}
            disabled={disabled}
            disconnect={disconnect}
            isDisconnecting={isDisconnecting}
          />
        </ConnectionStatusRow>
      ) : null}
    </>
  );
}
