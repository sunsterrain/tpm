import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ArrowUpRightIcon } from "../icons/ArrowUpRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { toast } from "react-hot-toast";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import "../icons/WarningTriangleIcon.jsx";
import { initiateOAuthAndWaitForCallback } from "../ModelResponse.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { ExpirationInfoView } from "./McpConnectionAuthenticationParts/ExpirationInfoView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    [state, setState] = React.useState(new Date());
  React.useEffect(() => {
    if (!connection.accessExpiredAt) return;
    let setIntervalResult = setInterval(() => {
      setState(new Date());
    }, 3e4);
    return () => clearInterval(setIntervalResult);
  }, [connection.accessExpiredAt]);
  let expirationInfo = React.useMemo(() => {
      if (!connection.accessExpiredAt) return null;
      let amount =
          new Date(connection.accessExpiredAt).getTime() - state.getTime(),
        matches = amount <= 0,
        value = _({
          id: "M1RnFv",
        });
      if (!matches) {
        let value2 = Math.floor(amount / 1e3),
          value3 = Math.floor(value2 / 60),
          value4 = Math.floor(value3 / 60),
          value5 = Math.floor(value4 / 24);
        value =
          value5 > 0
            ? _({
                id: "-wcF9q",
                values: {
                  diffDays: value5,
                },
              })
            : value4 > 0
              ? _({
                  id: "JWtoDd",
                  values: {
                    diffHours: value4,
                  },
                })
              : value3 > 0
                ? _({
                    id: "OVa5p3",
                    values: {
                      diffMinutes: value3,
                    },
                  })
                : _({
                    id: "YwrWkS",
                    values: {
                      diffSeconds: value2,
                    },
                  });
      }
      return {
        isExpired: matches,
        remainingTime: value,
      };
    }, [connection.accessExpiredAt, state, _]),
    value6 =
      via ||
      _({
        id: "ojBKr2",
      }),
    { connectedAccountName } = connection,
    { name, email, preferred_username, sub } = connection.openID || {},
    handleClick = async () => {
      if (authURL && !flag) {
        setFlag(true);
        try {
          let initiateOAuthAndWaitForCallbackResult =
            await initiateOAuthAndWaitForCallback(authURL);
          if (initiateOAuthAndWaitForCallbackResult.error) {
            let error_description =
              initiateOAuthAndWaitForCallbackResult.error_description ||
              initiateOAuthAndWaitForCallbackResult.error ||
              _({
                id: "8rlI7E",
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
            let value = _({
              id: "xpeG98",
            });
            console.error("MCP OAuth Error:", value);
            toast.error(value);
          }
        } catch (error) {
          toast.error(error.message);
        } finally {
          onAuthURLUsed?.();
          setFlag(false);
        }
      }
    },
    handleClick2 = async (event) => {
      event.stopPropagation();
      if (onConnect && !flag2 && !disabled)
        try {
          setFlag2(true);
          await onConnect();
        } catch (error) {
          console.error("Refresh error:", error);
        } finally {
          setFlag2(false);
        }
    },
    callback = async () => {
      if (onDisconnect && !flag3 && !disabled)
        try {
          setFlag3(true);
          await onDisconnect();
        } catch (error) {
          console.error("Disconnect error:", error);
        } finally {
          setFlag3(false);
        }
    };
  return (
    <ReactJsxRuntime.Fragment>
      {!isConnected || authURL ? (
        <Stack
          layout="row"
          align="center"
          justify="between"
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
                  <Trans id="TOWTDS" />
                </p>
                <Text
                  as="p"
                  className="text-yellow-800 dark:text-yellow-200"
                  scale="xs"
                  mt="1"
                >
                  <Trans id="zoFe7D" />
                </Text>
              </Stack>
            ) : isConnected ? null : (
              <Stack textSize="sm">
                <p className="text-slate-700 dark:text-slate-200 font-medium">
                  {onViaTextClicked ? (
                    <Trans
                      id="3Q-hC7"
                      values={{
                        viaLabel: value6,
                      }}
                      components={{
                        0: (
                          <button
                            data-element-id="mcp-connection-connector-button"
                            onClick={onViaTextClicked}
                            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-200 font-medium cursor-pointer"
                          />
                        ),
                      }}
                    />
                  ) : via ? (
                    <Trans
                      id="rkB_2V"
                      values={{
                        via,
                      }}
                      components={{
                        0: (
                          <span className="text-slate-700 dark:text-slate-200 font-medium" />
                        ),
                      }}
                    />
                  ) : (
                    <Trans id="uy_Hat" />
                  )}
                </p>
                <Text
                  as="p"
                  className="text-slate-700 dark:text-slate-200"
                  scale="xs"
                  mt="1"
                >
                  <Trans id="iF3hpY" />
                </Text>
              </Stack>
            )}
          </Stack>
          {authURL ? (
            <ThemedButton
              data-element-id="mcp-connection-authenticate-button"
              onClick={handleClick}
              disabled={flag || disabled}
              theme="slate"
              className="whitespace-nowrap"
            >
              {flag ? (
                <ReactJsxRuntime.Fragment>
                  <RefreshIcon className="w-5 h-5 animate-spin" />
                  <Trans id="2FwEm8" />
                </ReactJsxRuntime.Fragment>
              ) : (
                <ReactJsxRuntime.Fragment>
                  <ArrowUpRightIcon className="w-5 h-5" />
                  <Trans id="OX6vme" />
                </ReactJsxRuntime.Fragment>
              )}
            </ThemedButton>
          ) : isConnected ? null : (
            <ThemedButton
              data-element-id="mcp-connection-refresh-button"
              onClick={handleClick2}
              disabled={flag2 || disabled}
              theme="slate"
              className="whitespace-nowrap"
            >
              {flag2 ? (
                <ReactJsxRuntime.Fragment>
                  <RefreshIcon className="w-5 h-5 animate-spin" />
                  <Trans id="J28zul" />
                </ReactJsxRuntime.Fragment>
              ) : (
                <ReactJsxRuntime.Fragment>
                  <ArrowRightIcon className="w-5 h-5" />
                  <Trans id="iSLIjg" />
                </ReactJsxRuntime.Fragment>
              )}
            </ThemedButton>
          )}
        </Stack>
      ) : null}
      {isConnected ? (
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="4"
          className="bg-slate-50 dark:bg-white/5"
          padding="4"
          rounded="xl"
        >
          <Stack grow layout="row" align="start" gap="3">
            {connection.openID?.picture ? (
              <img
                src={connection.openID.picture}
                alt={
                  connection.openID.name ||
                  _({
                    id: "vERlcd",
                  })
                }
                className="w-12 h-12 rounded-full object-cover border-2 border-green-200 dark:border-green-800"
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <div className="text-slate-700 dark:text-slate-200 text-sm flex-1">
              <Text as="p" layout="row" gap="1">
                <SidebarIconButton className="w-4 h-4 text-green-600 dark:text-green-400" />
                {via ? (
                  onViaTextClicked ? (
                    <Trans
                      id="34Ytzl"
                      values={{
                        via,
                      }}
                      components={{
                        0: (
                          <Button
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
                      values={{
                        via,
                      }}
                      components={{
                        0: (
                          <span className="text-blue-600 dark:text-blue-400 font-medium" />
                        ),
                      }}
                    />
                  )
                ) : (
                  <Trans id="QHcLEN" />
                )}
              </Text>
              {connection.openID ? (
                <Text as="p" scale="xs" mt="1">
                  {[
                    connection.openID.name && (
                      <span key="name">
                        <Trans
                          id="Cm4XhN"
                          values={{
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
                          values={{
                            openIDEmail: email,
                          }}
                        />
                      </span>
                    ),
                    connection.openID.preferred_username && (
                      <span key="username">
                        <Trans
                          id="mylc__"
                          values={{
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
                          values={{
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
                  <ExpirationInfoView expirationInfo={expirationInfo} />
                </Text>
              ) : connection.connectedAccountName ? (
                <Text as="p" scale="xs" mt="1">
                  <Trans
                    id="HWWO9J"
                    values={{
                      connectedAccountName,
                    }}
                  />
                  <ExpirationInfoView expirationInfo={expirationInfo} />
                </Text>
              ) : null}
            </div>
          </Stack>
          <Stack layout="row" align="center" gap="2">
            <SidebarThemedIconButton
              data-element-id="mcp-connection-refresh-button"
              onClick={handleClick2}
              disabled={flag2 || disabled}
              icon={RefreshIcon}
              tooltipContent={_({
                id: "sEw0Tv",
              })}
              size="medium"
              iconClassName={flag2 && "animate-spin"}
              followSidebarTheme={false}
            />
            <Popover className="relative">
              {({ open, close }) => (
                <ReactJsxRuntime.Fragment>
                  <PopoverButton
                    data-element-id="mcp-connection-more-button"
                    className="dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500 p-2 rounded-lg cursor-default justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors"
                    disabled={disabled}
                    aria-label={_({
                      id: "JcD7qf",
                    })}
                  >
                    <MoreVerticalIcon className="w-5 h-5" />
                  </PopoverButton>
                  <PopoverPanel
                    data-element-id="mcp-connection-more-menu"
                    anchor="bottom end"
                    className="z-[60] mt-2 bg-white dark:bg-slate-800 shadow-lg rounded-lg border border-slate-200 dark:border-slate-700 py-1 min-w-[180px]"
                  >
                    <Stack px="1">
                      <ConfirmationButton
                        data-element-id="mcp-connection-disconnect-button"
                        onConfirmed={() => {
                          callback();
                          close();
                        }}
                        disabled={flag3 || disabled}
                        className={joinClassNames(
                          "w-full text-start px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 rounded-md",
                          (flag3 || disabled) &&
                            "opacity-50 cursor-not-allowed",
                        )}
                      >
                        {flag3 ? (
                          <ReactJsxRuntime.Fragment>
                            <RefreshIcon className="w-4 h-4 animate-spin" />
                            <span>
                              <Trans id="P1i39T" />
                            </span>
                          </ReactJsxRuntime.Fragment>
                        ) : (
                          <span>
                            <Trans id="-K0AvT" />
                          </span>
                        )}
                      </ConfirmationButton>
                    </Stack>
                  </PopoverPanel>
                </ReactJsxRuntime.Fragment>
              )}
            </Popover>
          </Stack>
        </Stack>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
export { McpConnectionAuthentication };
