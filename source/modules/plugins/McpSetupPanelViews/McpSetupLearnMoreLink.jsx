import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { FieldLabel } from "../../components/ui/FieldLabel.jsx";
import { MonoBlock } from "../../components/common/MonoBlock.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
export function McpSetupLearnMoreLink({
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
      <Stack my="2" textSize="sm">
        <Trans id="FrJa45" />{" "}
        <TextLink
          data-element-id="mcp-setup-learn-more-link"
          className="text-blue-500"
          variant="hoverUnderline"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="cer5ho" />
        </TextLink>
      </Stack>
      {savedMCPConnectorDetails ? (
        <Stack
          space="4"
          mt="4"
          borderTop
          className="border-gray-200"
          pt="4"
          extraClassName="dark:border-slate-700"
        >
          <Stack space="2">
            <FieldLabel weight="semibold" scale="sm">
              {"remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
                <Trans id="oDbxz7" />
              ) : (
                <Trans id="vhvVOh" />
              )}
            </FieldLabel>
            <MonoBlock>{savedMCPConnectorDetails.url}</MonoBlock>
          </Stack>
          {"local" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack space="2">
              <FieldLabel weight="semibold" scale="sm">
                <Trans id="s6wXWY" />
              </FieldLabel>
              <Stack
                weight="semibold"
                className="font-mono"
                textSize="sm"
                extraClassName="bg-gray-200 dark:bg-slate-700"
                padding="2"
                rounded="md"
                my="2"
                layout="row"
                align="center"
                justify="between"
                gap="2"
              >
                <Text truncate className="ps-2">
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
              </Stack>
            </Stack>
          ) : "remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack space="2">
              <FieldLabel weight="semibold" scale="sm">
                <Trans id="yNsVqk" />
              </FieldLabel>
              <MonoBlock>{savedMCPConnectorDetails.token}</MonoBlock>
            </Stack>
          ) : null}
          <div className={""}>
            <FieldLabel weight="semibold" scale="sm" layout="rowStart" gap="2">
              <span>
                <Trans id="uAQUqI" />
              </span>
              <button
                data-element-id="mcp-setup-status-check-button"
                onClick={async () => {
                  N10 ||
                    W10({
                      connectorURL: savedMCPConnectorDetails.url,
                      authToken: savedMCPConnectorDetails.token,
                    });
                }}
                className="p-2 text-blue-500 hover:underline font-semibold"
              >
                <Trans id="vVs0rW" />
              </button>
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
                  tone="error"
                  className="hover:underline"
                  weight="semibold"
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
              <Text tone="error" weight="semibold" className="hover:underline">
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
        </Stack>
      ) : (
        <div>
          <Stack
            layout="row"
            className="items-baseline"
            justify="start"
            gap="2"
          >
            <Stack weight="semibold" textSize="sm" mb="2">
              <Trans id="Xg-9kK" />
            </Stack>
            {S10 ? (
              <Stack
                className="bg-blue-500"
                px="3"
                py="1"
                rounded="lg"
                extraClassName="text-white"
              >
                {"local" === S10
                  ? callback({
                      id: "d5zxa4",
                    })
                  : callback({
                      id: "qlAIQ1",
                    })}
              </Stack>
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
                  <Stack
                    borderBottom
                    className="dark:border-zinc-400 border-gray-200"
                    layout="row"
                    align="center"
                    justify="between"
                    gap="2"
                    py="3"
                    px="4"
                  >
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
                      layout="row"
                      align="center"
                      justify="end"
                      className="sm:justify-center"
                      gap="2"
                      wrapItems
                    >
                      {item.tags.map((tag) => (
                        <Text
                          scale="xs"
                          weight="semibold"
                          tone="captionGray"
                          className="bg-gray-200 dark:bg-slate-700"
                          rounded="full"
                          px="2"
                          py="1"
                          key={tag}
                        >
                          {tag}
                        </Text>
                      ))}
                    </Stack>
                  </Stack>
                  <Stack space="2" padding="4" textSize="sm" weight="normal">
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
            <Stack
              as="form"
              data-element-id="mcp-setup-remote-form"
              onSubmit={(event) => {
                event.preventDefault();
                H10();
              }}
              mt="4"
              space="4"
            >
              <div>
                <FieldLabel weight="semibold" scale="sm">
                  <span>
                    <Trans id="HcoErl" />
                  </span>{" "}
                  <TextLink
                    data-element-id="mcp-setup-remote-help-link"
                    className="text-blue-500"
                    variant="hoverUnderline"
                    href="https://www.typingmind.com/mcp"
                    target="_blank"
                  >
                    <Trans id="iOB_aF" />
                  </TextLink>
                </FieldLabel>
                <Stack my="1" className="text-gray-500" textSize="sm">
                  <Trans id="fH9oBd" />
                </Stack>
                <Stack
                  weight="semibold"
                  className="font-mono"
                  textSize="sm"
                  extraClassName="bg-gray-200 dark:bg-slate-700"
                  padding="2"
                  rounded="md"
                  my="2"
                  layout="row"
                  align="center"
                  justify="between"
                  gap="2"
                >
                  <Text truncate className="ps-2">
                    {Y10}
                  </Text>
                  <CopyContentButton content={Y10} />
                </Stack>
              </div>
              <Stack space="1">
                <FieldLabel weight="semibold" scale="sm">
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
                <FieldLabel weight="semibold" scale="sm">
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
                    mt="4"
                    textSize="sm"
                  >
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="aW2EC2" />
                    </span>
                  </Stack>
                  <Stack mt="4">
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
                  </Stack>
                </div>
              )}
              {"error" === T10 && (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  mt="4"
                  textSize="sm"
                  className="text-red-500"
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
            </Stack>
          ) : "local" === S10 ? (
            <Stack mt="4">
              <FieldLabel weight="semibold" scale="sm">
                <span>
                  <Trans id="jpbjlQ" />
                </span>{" "}
                <TextLink
                  data-element-id="mcp-setup-local-help-link"
                  className="text-blue-500"
                  variant="hoverUnderline"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                >
                  <Trans id="iOB_aF" />
                </TextLink>
              </FieldLabel>
              <Stack my="1" className="text-gray-500" textSize="xs">
                <Trans id="JrVd8v" />
              </Stack>
              <Stack
                weight="semibold"
                className="font-mono"
                textSize="sm"
                extraClassName="bg-gray-200 dark:bg-slate-700"
                padding="2"
                rounded="md"
                my="2"
                layout="row"
                align="center"
                justify="between"
                gap="2"
              >
                <Text truncate className="ps-2">
                  {K10}
                </Text>
                <CopyContentButton content={K10} />
              </Stack>
              <GrayCaptionBlock>
                <Trans id="oBPgv1" />
              </GrayCaptionBlock>
              {"waiting" === T10 ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  mt="4"
                  textSize="sm"
                >
                  <LoadingSpinner />{" "}
                  <span className="text-orange-500">
                    <Trans id="dLkENx" />
                  </span>
                </Stack>
              ) : null}
              {"connected" === T10 ? (
                <Stack my="4" space="1">
                  <Stack
                    layout="row"
                    align="center"
                    justify="start"
                    gap="2"
                    textSize="base"
                    weight="medium"
                    className="text-green-500"
                  >
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="fdmJ32" />
                    </span>
                  </Stack>
                  <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-xs">
                    {value2}
                  </div>
                </Stack>
              ) : null}
              {"error" === T10 ? (
                <Stack
                  layout="row"
                  align="center"
                  justify="start"
                  gap="2"
                  mt="4"
                  textSize="sm"
                  className="text-red-500"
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
              <Stack textSize="sm" weight="semibold" mt="2">
                <Trans id="XVvkuS" />
              </Stack>
              <Stack
                mt="4"
                layout="row"
                align="center"
                justify="between"
                gap="2"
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
            </Stack>
          ) : null}
        </div>
      )}
    </div>
  );
}
