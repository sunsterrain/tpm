import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { FieldLabel } from "../../components/ui/FieldLabel.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
export function renderMcpSetupLearnMoreLink({
  savedMCPConnectorDetails,
  handleConnectorURLAuthToken,
  N: N10,
  W: W10,
  lastConnectorChecked,
  P: P10,
  X: X10,
  setSavedMCPConnectorDetails,
  C: C10,
  L: L10,
  $: $10,
  M: M10,
  I: I10,
  onDoneClick,
  S: S10,
  b: callback,
  y: value,
  v: callback2,
  V: V10,
  H: H10,
  Y: Y10,
  D: D10,
  R: R10,
  _,
  T: T10,
  J: J10,
  E: E10,
  K: K10,
  z: value2,
}) {
  return (
    <div>
      <Text as="h3" scale="xl" weight="semibold">
        <Trans id="8jseD1" />
      </Text>
      <div className="my-2 text-sm">
        <Trans id="FrJa45" />{" "}
        <TextLink
          data-element-id="mcp-setup-learn-more-link"
          variant="link"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="cer5ho" />
        </TextLink>
      </div>
      {savedMCPConnectorDetails ? (
        <div className="space-y-4 mt-4 border-t border-gray-200 pt-4 dark:border-slate-700">
          <Stack space="2">
            <FieldLabel scale="sm" weight="semibold">
              {"remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
                <Trans id="oDbxz7" />
              ) : (
                <Trans id="vhvVOh" />
              )}
            </FieldLabel>
            <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
              {savedMCPConnectorDetails.url}
            </div>
          </Stack>
          {"local" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack space="2">
              <FieldLabel scale="sm" weight="semibold">
                <Trans id="s6wXWY" />
              </FieldLabel>
              <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                <Text as="span" truncate className="ps-2">
                  {handleConnectorURLAuthToken({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                </Text>
                <CopyContentButton
                  content={handleConnectorURLAuthToken({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                />
              </div>
            </Stack>
          ) : "remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack space="2">
              <FieldLabel scale="sm" weight="semibold">
                <Trans id="yNsVqk" />
              </FieldLabel>
              <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
                {savedMCPConnectorDetails.token}
              </div>
            </Stack>
          ) : null}
          <div className={""}>
            <FieldLabel scale="sm" weight="semibold" layout="rowStart" gap="2">
              <span>
                <Trans id="uAQUqI" />
              </span>
              <Button
                data-element-id="mcp-setup-status-check-button"
                onClick={async () => {
                  N10 ||
                    W10({
                      connectorURL: savedMCPConnectorDetails.url,
                      authToken: savedMCPConnectorDetails.token,
                    });
                }}
                variant="link"
                weight="semibold"
                padding="iconMd"
              >
                <Trans id="vVs0rW" />
              </Button>
            </FieldLabel>
            <Stack layout="row" align="center" justify="start" gap="2">
              {N10 ? (
                <LoadingSpinner />
              ) : lastConnectorChecked ? (
                P10 ? (
                  <div className="text-red-500 font-semibold">
                    <Trans
                      id="HrLM4i"
                      values={{
                        connectorCheckError: P10,
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-green-500 font-semibold">
                    <Trans id="ckH3fT" />{" "}
                    {lastConnectorChecked ? (
                      <Text
                        as="span"
                        tone="captionGray"
                        scale="xs"
                        className="font-normal"
                      >
                        <Trans
                          id="Er13Wt"
                          values={{
                            lastCheckedTimeAgo: X10,
                          }}
                        />
                      </Text>
                    ) : null}
                  </div>
                )
              ) : null}
            </Stack>
          </div>
          <Stack layout="row" align="center" justify="between" gap="2">
            <ConfirmationButton
              data-element-id="mcp-setup-reset-button"
              confirmText={() => (
                <Text
                  as="span"
                  tone="error"
                  weight="semibold"
                  className="hover:underline"
                >
                  <Trans id="2LzVdb" />
                </Text>
              )}
              onConfirmed={() => {
                setSavedMCPConnectorDetails(void 0);
                C10("");
                L10("");
                $10("waiting");
                M10("");
                I10();
              }}
            >
              <Text
                as="span"
                tone="error"
                weight="semibold"
                className="hover:underline"
              >
                <Trans id="U_put-" />
              </Text>
            </ConfirmationButton>
            <ThemedButton
              data-element-id="mcp-setup-done-button"
              onClick={onDoneClick}
              theme="slate"
            >
              <Trans id="DPfwMq" />
            </ThemedButton>
          </Stack>
        </div>
      ) : (
        <div>
          <Stack
            layout="row"
            justify="start"
            gap="2"
            className="items-baseline"
          >
            <Stack textSize="sm" weight="semibold" className="mb-2">
              <Trans id="Xg-9kK" />
            </Stack>
            {S10 ? (
              <div className="bg-blue-500 px-3 py-1 rounded-lg text-white">
                {"local" === S10
                  ? callback({
                      id: "d5zxa4",
                    })
                  : callback({
                      id: "qlAIQ1",
                    })}
              </div>
            ) : null}
          </Stack>
          {"" === S10 ? (
            <Stack layout="column" gap="4">
              {[
                {
                  id: "local",
                  label: callback({
                    id: "xqoJ1u",
                  }),
                  features: [
                    callback({
                      id: "3WkBgA",
                    }),
                    callback({
                      id: "BwAUx_",
                    }),
                    callback({
                      id: "9l4ATe",
                    }),
                  ],
                  tags: [
                    callback({
                      id: "SPNbMN",
                    }),
                    callback({
                      id: "dDfWQx",
                    }),
                  ],
                },
                {
                  id: "remote",
                  label: callback({
                    id: "91qraF",
                  }),
                  features: [
                    callback({
                      id: "8lyIgp",
                    }),
                    callback({
                      id: "qJw3vL",
                    }),
                    callback({
                      id: "rBPHiL",
                    }),
                  ],
                  tags: [
                    callback({
                      id: "eiGNYb",
                    }),
                    callback({
                      id: "Pg-8AP",
                    }),
                  ],
                },
              ].map((item) => (
                <label
                  className={joinClassNames(
                    "block rounded-lg border  shadow-md cursor-pointer",
                    item.id === value
                      ? "border-blue-500 ring-1 ring-blue-500"
                      : "dark:border-zinc-600 border-gray-200",
                  )}
                  key={item.label}
                >
                  <div className="border-b dark:border-zinc-400 border-gray-200 flex items-center justify-between gap-2 py-3 px-4">
                    <Stack layout="row" align="center" justify="start" gap="2">
                      <input
                        data-element-id="mcp-setup-mode-radio-input"
                        data-element-key={item.id}
                        type="radio"
                        checked={item.id === value}
                        onChange={() => callback2(item.id)}
                      />
                      <Text as="p" weight="bold" nowrap>
                        {item.label}
                      </Text>
                    </Stack>
                    <Stack
                      layout="wrap"
                      align="center"
                      justify="end"
                      gap="2"
                      className="sm:justify-center"
                    >
                      {item.tags.map((tag) => (
                        <Text
                          as="span"
                          tone="captionGray"
                          scale="xs"
                          weight="semibold"
                          rounded="full"
                          className="bg-gray-200 dark:bg-slate-700 px-2 py-1"
                          key={tag}
                        >
                          {tag}
                        </Text>
                      ))}
                    </Stack>
                  </div>
                  <Stack
                    space="2"
                    padding="4"
                    textSize="sm"
                    className="font-normal"
                  >
                    {item.features.map((feature) => (
                      <div className={""} key={feature}>
                        <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" />{" "}
                        {feature}
                      </div>
                    ))}
                  </Stack>
                </label>
              ))}
              <div>
                <ThemedButton
                  data-element-id="mcp-setup-mode-next-button"
                  disabled={!value}
                  onClick={() => {
                    V10(value);
                  }}
                  className="w-full"
                >
                  <Trans id="hXzOVo" />
                </ThemedButton>
              </div>
            </Stack>
          ) : null}
          {"remote" === S10 ? (
            <form
              data-element-id="mcp-setup-remote-form"
              onSubmit={(event) => {
                event.preventDefault();
                H10();
              }}
              className="mt-4 space-y-4"
            >
              <div>
                <FieldLabel scale="sm" weight="semibold">
                  <span>
                    <Trans id="HcoErl" />
                  </span>{" "}
                  <TextLink
                    data-element-id="mcp-setup-remote-help-link"
                    variant="link"
                    href="https://www.typingmind.com/mcp"
                    target="_blank"
                  >
                    <Trans id="iOB_aF" />
                  </TextLink>
                </FieldLabel>
                <div className="my-1 text-gray-500 text-sm">
                  <Trans id="fH9oBd" />
                </div>
                <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                  <Text as="span" truncate className="ps-2">
                    {Y10}
                  </Text>
                  <CopyContentButton content={Y10} />
                </div>
              </div>
              <Stack space="1">
                <FieldLabel scale="sm" weight="semibold">
                  <Trans id="JzzUuP" />
                </FieldLabel>
                <div>
                  <StyledTextInput
                    data-element-id="mcp-setup-remote-url-input"
                    placeholder={callback({
                      id: "qaFowd",
                    })}
                    value={D10}
                    onChange={(event) => R10(event.target.value)}
                  />
                </div>
              </Stack>
              <Stack space="1">
                <FieldLabel scale="sm" weight="semibold">
                  <Trans id="qh_ejJ" />
                </FieldLabel>
                <div>
                  <StyledTextInput
                    data-element-id="mcp-setup-remote-token-input"
                    placeholder="xxxxxxxxxxxxxxxxxxxxxxx"
                    value={_}
                    onChange={(event) => L10(event.target.value)}
                  />
                </div>
              </Stack>
              <Stack layout="row" align="center" justify="between" gap="2">
                {"" !== S10 ? (
                  <ThemedButton
                    data-element-id="mcp-setup-back-button"
                    onClick={() => {
                      V10("");
                    }}
                    theme="slate"
                  >
                    <Trans id="iH8pgl" />
                  </ThemedButton>
                ) : null}
                {"waiting" === T10 ? (
                  <Stack
                    layout="row"
                    align="center"
                    justify="start"
                    gap="2"
                    textSize="sm"
                  >
                    <LoadingSpinner />{" "}
                    <span>
                      <Trans id="_BBXeA" />
                    </span>
                  </Stack>
                ) : (
                  <div />
                )}
                <ThemedButton
                  data-element-id="mcp-setup-remote-connect-button"
                  disabled={"waiting" === T10}
                  type="submit"
                >
                  <Trans id="iSLIjg" />
                </ThemedButton>
              </Stack>
              {"connected" === T10 && (
                <div>
                  <Stack
                    layout="row"
                    align="center"
                    justify="start"
                    gap="2"
                    textSize="sm"
                    className="mt-4"
                  >
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="aW2EC2" />
                    </span>
                  </Stack>
                  <div className="mt-4">
                    <ThemedButton
                      data-element-id="mcp-setup-get-started-button"
                      onClick={J10}
                      className="w-full"
                    >
                      <span>→</span>
                      <span>
                        <Trans id="ZDIydz" />
                      </span>
                    </ThemedButton>
                  </div>
                </div>
              )}
              {"error" === T10 && (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  textSize="sm"
                  className="mt-4 text-red-500"
                >
                  <span>
                    <Trans
                      id="Uhcg5w"
                      values={{
                        errorMessage: E10,
                      }}
                    />
                  </span>
                </Stack>
              )}
            </form>
          ) : "local" === S10 ? (
            <div className="mt-4">
              <FieldLabel scale="sm" weight="semibold">
                <span>
                  <Trans id="jpbjlQ" />
                </span>{" "}
                <TextLink
                  data-element-id="mcp-setup-local-help-link"
                  variant="link"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                >
                  <Trans id="iOB_aF" />
                </TextLink>
              </FieldLabel>
              <div className="my-1 text-gray-500 text-xs">
                <Trans id="JrVd8v" />
              </div>
              <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                <Text as="span" truncate className="ps-2">
                  {K10}
                </Text>
                <CopyContentButton content={K10} />
              </div>
              <GrayCaptionBlock>
                <Trans id="oBPgv1" />
              </GrayCaptionBlock>
              {"waiting" === T10 ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  textSize="sm"
                  className="mt-4"
                >
                  <LoadingSpinner />{" "}
                  <span className="text-orange-500">
                    <Trans id="dLkENx" />
                  </span>
                </Stack>
              ) : null}
              {"connected" === T10 ? (
                <div className="my-4 space-y-1">
                  <div className="flex items-center justify-start gap-2 text-base font-medium text-green-500">
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="fdmJ32" />
                    </span>
                  </div>
                  <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-xs">
                    {value2}
                  </div>
                </div>
              ) : null}
              {"error" === T10 ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  textSize="sm"
                  className="mt-4 text-red-500"
                >
                  <span>
                    <Trans
                      id="woJuuO"
                      values={{
                        errorMessage: E10,
                      }}
                    />
                  </span>
                </Stack>
              ) : null}
              <Stack textSize="sm" weight="semibold" className="mt-2">
                <Trans id="XVvkuS" />
              </Stack>
              <Stack
                layout="row"
                align="center"
                justify="between"
                gap="2"
                className="mt-4"
              >
                {"" !== S10 ? (
                  <ThemedButton
                    data-element-id="mcp-setup-back-button"
                    onClick={() => {
                      V10("");
                    }}
                    theme="slate"
                  >
                    <Trans id="iH8pgl" />
                  </ThemedButton>
                ) : null}
                {"connected" === T10 ? (
                  <ThemedButton
                    data-element-id="mcp-setup-get-started-button"
                    onClick={J10}
                    className="w-full"
                  >
                    <span>→</span>
                    <span>
                      <Trans id="ZDIydz" />
                    </span>
                  </ThemedButton>
                ) : null}
              </Stack>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
