import { McpAuthorizationButtons } from "./McpAuthorizationButtons.jsx";

import { McpConnectedAccount } from "./McpConnectedAccount.jsx";
import { McpConnectionActions } from "./McpConnectionActions.jsx";

import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import { handleRemoveItem } from "../chat/generation/handleRemoveItem.js";

import { Row } from "../../shared/ui/Row.jsx";

import { ConnectionStatusRow } from "./ui/ConnectionStatusRow.jsx";

import { McpAccountPicture } from "./McpConnectionAuthenticationElements.jsx";

function formatTimeUntilExpiry({ diffDays, _, diffHours, diffMinutes, diffSeconds }) {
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
}) {
  const { _ } = useLingui();
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    if (!connection.accessExpiredAt) return;
    const intervalID = setInterval(() => {
      setDate(new Date());
    }, 3e4);
    return () => clearInterval(intervalID);
  }, [connection.accessExpiredAt]);
  const expirationInfo = useMemo(() => {
    if (!connection.accessExpiredAt) return null;
    const amount = new Date(connection.accessExpiredAt).getTime() - date.getTime();
    const isExpired = amount <= 0;
    let remainingTime = _({
      id: "M1RnFv" /* Expired */,
    });
    if (!isExpired) {
      const diffSeconds = Math.floor(amount / 1e3);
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
        const initiateOAuthAndWaitForCallbackResult = await handleRemoveItem(authURL);
        if (initiateOAuthAndWaitForCallbackResult.error) {
          const error_description =
            initiateOAuthAndWaitForCallbackResult.error_description ||
            initiateOAuthAndWaitForCallbackResult.error ||
            _({
              id: "8rlI7E" /* OAuth authentication failed */,
            });
          console.error("MCP OAuth Error:", error_description);
          toast.error(error_description);
          return;
        }
        if (
          initiateOAuthAndWaitForCallbackResult.code &&
          initiateOAuthAndWaitForCallbackResult.state
        )
          onAuthenticated(initiateOAuthAndWaitForCallbackResult);
        else {
          const missingParametersMessage = _({
            id: "xpeG98" /* Missing OAuth parameters */,
          });
          console.error("MCP OAuth Error:", missingParametersMessage);
          toast.error(missingParametersMessage);
        }
      } catch (error) {
        toast.error(error.message);
      } finally {
        onAuthURLUsed?.();
        setIsAuthorizing(false);
      }
    }
  };
  const connect = async (event) => {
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
                onError={(event) => {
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
