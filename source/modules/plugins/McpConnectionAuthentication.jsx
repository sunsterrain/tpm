import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ArrowUpRightIcon } from "../icons/ArrowUpRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { Popover } from "@headlessui/react";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import "../icons/WarningTriangleIcon.jsx";
import { initiateOAuthAndWaitForCallback } from "../ModelResponse.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { TokenExpirationStatus } from "./McpConnectionAuthenticationParts/TokenExpirationStatus.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
function McpConnectionAuthentication({
  connection,
  isConnected,
  authURL,
  disabled,
  onAuthenticated,
  onConnect,
  onDisconnect,
  onAuthURLUsed,
  via,
  onViaTextClicked,
}) {
  const { _ } = useLingui();
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    if (!connection.accessExpiredAt) return;
    const setIntervalResult = setInterval(() => {
      setDate(new Date());
    }, 3e4);
    return () => clearInterval(setIntervalResult);
  }, [connection.accessExpiredAt]);
  const expirationInfo = useMemo(() => {
    if (!connection.accessExpiredAt) return null;
    const amount =
      new Date(connection.accessExpiredAt).getTime() - date.getTime();
    const matches = amount <= 0;
    let remainingTime = _({
      id: "M1RnFv" /* Expired */,
    });
    if (!matches) {
      const diffSeconds = Math.floor(amount / 1e3);
      const diffMinutes = Math.floor(diffSeconds / 60);
      const diffHours = Math.floor(diffMinutes / 60);
      const diffDays = Math.floor(diffHours / 24);
      remainingTime =
        diffDays > 0
          ? _({
              id: "-wcF9q" /* {diffDays} days */,
              values: {
                diffDays,
              },
            })
          : diffHours > 0
            ? _({
                id: "JWtoDd" /* {diffHours} hours */,
                values: {
                  diffHours,
                },
              })
            : diffMinutes > 0
              ? _({
                  id: "OVa5p3" /* {diffMinutes} minutes */,
                  values: {
                    diffMinutes,
                  },
                })
              : _({
                  id: "YwrWkS" /* {diffSeconds} seconds */,
                  values: {
                    diffSeconds,
                  },
                });
    }
    return {
      isExpired: matches,
      remainingTime,
    };
  }, [connection.accessExpiredAt, date, _]);
  const viaLabel =
    via ||
    _({
      id: "ojBKr2" /* Select Connector */,
    });
  const { connectedAccountName } = connection;
  const { name, email, preferred_username, sub } = connection.openID || {};
  const handleClick = async () => {
    if (authURL && !isAuthorizing) {
      setIsAuthorizing(true);
      try {
        const initiateOAuthAndWaitForCallbackResult =
          await initiateOAuthAndWaitForCallback(authURL);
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
  const handleClick2 = async (event) => {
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
        <SplitRow
          gap="4"
          padding="4"
          rounded="xl"
          className={joinClassNames(
            authURL
              ? "bg-yellow-50 dark:bg-yellow-400/20"
              : "bg-blue-50 dark:bg-blue-400/20",
          )}
        >
          <Stack grow>
            {authURL ? (
              <Stack textSize="sm">
                <p className="text-yellow-900 dark:text-yellow-200 font-medium">
                  <Trans id="TOWTDS" /* Authentication Required */ />
                </p>
                <Paragraph tone="warningInk" scale="xs" mt="1">
                  <Trans
                    id="zoFe7D" /* This connection requires OAuth authentication. */
                  />
                </Paragraph>
              </Stack>
            ) : isConnected ? null : (
              <Stack textSize="sm">
                <Paragraph tone="heading" weight="medium">
                  {onViaTextClicked ? (
                    <Trans
                      id="3Q-hC7"
                      /* Connection Required via <0>{viaLabel}</0> */ values={{
                        viaLabel,
                      }}
                      components={{
                        0: (
                          <Button
                            data-element-id="mcp-connection-connector-button"
                            onClick={onViaTextClicked}
                            tone="link"
                            weight="medium"
                            cursor="pointer"
                            underline
                            className="hover:text-blue-800 dark:hover:text-blue-200"
                          />
                        ),
                      }}
                    />
                  ) : via ? (
                    <Trans
                      id="rkB_2V"
                      /* Connection Required via <0>{via}</0> */ values={{
                        via,
                      }}
                      components={{
                        0: <Text tone="heading" weight="medium" />,
                      }}
                    />
                  ) : (
                    <Trans id="uy_Hat" /* Connection Required */ />
                  )}
                </Paragraph>
                <Paragraph tone="heading" scale="xs" mt="1">
                  <Trans
                    id="iF3hpY" /* Connect to discover available tools. */
                  />
                </Paragraph>
              </Stack>
            )}
          </Stack>
          {authURL ? (
            <ThemedButton
              data-element-id="mcp-connection-authenticate-button"
              onClick={handleClick}
              disabled={isAuthorizing || disabled}
              theme="slate"
              nowrap
            >
              {isAuthorizing ? (
                <>
                  <RefreshIcon className="w-5 h-5 animate-spin" />
                  <Trans id="2FwEm8" /* Authenticating... */ />
                </>
              ) : (
                <>
                  <ArrowUpRightIcon className="w-5 h-5" />
                  <Trans id="OX6vme" /* Authenticate */ />
                </>
              )}
            </ThemedButton>
          ) : isConnected ? null : (
            <ThemedButton
              data-element-id="mcp-connection-refresh-button"
              onClick={handleClick2}
              disabled={isConnecting || disabled}
              theme="slate"
              nowrap
            >
              {isConnecting ? (
                <>
                  <RefreshIcon className="w-5 h-5 animate-spin" />
                  <Trans id="J28zul" /* Connecting... */ />
                </>
              ) : (
                <>
                  <ArrowRightIcon className="w-5 h-5" />
                  <Trans id="iSLIjg" /* Connect */ />
                </>
              )}
            </ThemedButton>
          )}
        </SplitRow>
      ) : null}
      {isConnected ? (
        <SplitRow gap="4" fill="mist" padding="4" rounded="xl">
          <Row grow align="start" gap="3">
            {connection.openID?.picture ? (
              <img
                src={connection.openID.picture}
                alt={
                  connection.openID.name ||
                  _({
                    id: "vERlcd" /* Profile */,
                  })
                }
                className="w-12 h-12 rounded-full object-cover border-2 border-green-200 dark:border-green-800"
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <Box tone="heading" grow textSize="sm">
              <Paragraph layout="row" gap="1">
                <SidebarIconButton className="w-4 h-4 text-green-600 dark:text-green-400" />
                {via ? (
                  onViaTextClicked ? (
                    <Trans
                      id="34Ytzl"
                      /* Connected via <0>{via}</0> */ values={{
                        via,
                      }}
                      components={{
                        0: (
                          <LinkButton
                            data-element-id="mcp-connection-connector-button"
                            onClick={onViaTextClicked}
                            variant="linkSoft"
                            weight="medium"
                            cursor="pointer"
                          />
                        ),
                      }}
                    />
                  ) : (
                    <Trans
                      id="34Ytzl"
                      /* Connected via <0>{via}</0> */ values={{
                        via,
                      }}
                      components={{
                        0: <Text tone="link" weight="medium" />,
                      }}
                    />
                  )
                ) : (
                  <Trans id="QHcLEN" /* Connected */ />
                )}
              </Paragraph>
              {connection.openID ? (
                <Paragraph scale="xs" mt="1">
                  {[
                    connection.openID.name && (
                      <span key="name">
                        <Trans
                          id="Cm4XhN"
                          /* Name: <0>{openIDName}</0> */ values={{
                            openIDName: name,
                          }}
                          components={{
                            0: <Text weight="medium" />,
                          }}
                        />
                      </span>
                    ),
                    connection.openID.email && (
                      <span key="email">
                        <Trans
                          id="ZTjkx1"
                          /* Email: {openIDEmail} */ values={{
                            openIDEmail: email,
                          }}
                        />
                      </span>
                    ),
                    connection.openID.preferred_username && (
                      <span key="username">
                        <Trans
                          id="mylc__"
                          /* Username: <0>{openIDUsername}</0> */ values={{
                            openIDUsername: preferred_username,
                          }}
                          components={{
                            0: <Text weight="medium" />,
                          }}
                        />
                      </span>
                    ),
                    connection.openID.sub && (
                      <span key="id">
                        <Trans
                          id="InpekH"
                          /* ID: <0>{openIDSub}</0> */ values={{
                            openIDSub: sub,
                          }}
                          components={{
                            0: <Text weight="medium" />,
                          }}
                        />
                      </span>
                    ),
                  ]
                    .filter(Boolean)
                    .map((item, index, list) => (
                      <span key={item.key || index}>
                        {item}
                        {index < list.length - 1 ? " • " : null}
                      </span>
                    ))}
                  <TokenExpirationStatus expirationInfo={expirationInfo} />
                </Paragraph>
              ) : connection.connectedAccountName ? (
                <Paragraph scale="xs" mt="1">
                  <Trans
                    id="HWWO9J"
                    /* Access ID: ...{connectedAccountName} */ values={{
                      connectedAccountName,
                    }}
                  />
                  <TokenExpirationStatus expirationInfo={expirationInfo} />
                </Paragraph>
              ) : null}
            </Box>
          </Row>
          <Row gap="2">
            <SidebarThemedIconButton
              data-element-id="mcp-connection-refresh-button"
              onClick={handleClick2}
              disabled={isConnecting || disabled}
              icon={RefreshIcon}
              tooltipContent={_({
                id: "sEw0Tv" /* Refresh connection */,
              })}
              size="medium"
              iconClassName={isConnecting && "animate-spin"}
              followSidebarTheme={false}
            />
            <Popover className="relative">
              {({ open, close }) => (
                <>
                  <PopoverTrigger
                    data-element-id="mcp-connection-more-button"
                    variant="sidebarStrong"
                    layout="inlineCenter"
                    mutedText="sidebarStrong"
                    rounded="lg"
                    transition="colors"
                    padding="iconMd"
                    box="square"
                    cursor="default"
                    outlineColor="blue"
                    disabled={disabled}
                    aria-label={_({
                      id: "JcD7qf" /* More actions */,
                    })}
                  >
                    <MoreVerticalIcon className="w-5 h-5" />
                  </PopoverTrigger>
                  <PopoverCard
                    data-element-id="mcp-connection-more-menu"
                    anchor="bottom end"
                    line="slate"
                    rounded="lg"
                    padding="y1"
                    offset="2"
                    layer="60"
                    shadow="lg"
                    className="bg-white dark:bg-slate-800 min-w-[180px]"
                  >
                    <Stack px="1">
                      <ConfirmationButton
                        data-element-id="mcp-connection-disconnect-button"
                        onConfirmed={() => {
                          disconnect();
                          close();
                        }}
                        disabled={isDisconnecting || disabled}
                        layout="row"
                        padding="md"
                        tone="danger"
                        hoverFill="danger"
                        rounded="md"
                        gap="2"
                        fullWidth
                        scale="sm"
                        align="start"
                        cursor={
                          isDisconnecting || disabled ? "notAllowed" : undefined
                        }
                        opacity={
                          isDisconnecting || disabled ? "half" : undefined
                        }
                      >
                        {isDisconnecting ? (
                          <>
                            <RefreshIcon className="w-4 h-4 animate-spin" />
                            <span>
                              <Trans id="P1i39T" /* Disconnecting... */ />
                            </span>
                          </>
                        ) : (
                          <span>
                            <Trans id="-K0AvT" /* Disconnect */ />
                          </span>
                        )}
                      </ConfirmationButton>
                    </Stack>
                  </PopoverCard>
                </>
              )}
            </Popover>
          </Row>
        </SplitRow>
      ) : null}
    </>
  );
}
export { McpConnectionAuthentication };
