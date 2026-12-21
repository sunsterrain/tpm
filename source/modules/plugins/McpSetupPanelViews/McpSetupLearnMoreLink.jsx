import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { BlueLink } from "../../components/links/Links.jsx";
import { Stack1, Stack2 } from "../../components/layout/Stack.jsx";
import { SmallFieldLabel } from "../../components/forms/Labels.jsx";
import { McpSetupStatusCheckButton } from "../../components/buttons/McpSetupStatusCheckButton.jsx";
import { RowBetween2, RowStart2 } from "../../components/layout/Row.jsx";
import { Column4 } from "../../components/layout/Column.jsx";
import { McpSetupRemoteForm } from "../../components/forms/McpSetupRemoteForm.jsx";
import { GrayCaptionBlock } from "../../components/text/Muted.jsx";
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
      <h3 className="text-xl font-semibold">
        <Trans id="8jseD1" />
      </h3>
      <div className="my-2 text-sm">
        <Trans id="FrJa45" />{" "}
        <BlueLink
          data-element-id="mcp-setup-learn-more-link"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="cer5ho" />
        </BlueLink>
      </div>
      {savedMCPConnectorDetails ? (
        <div className="space-y-4 mt-4 border-t border-gray-200 pt-4 dark:border-slate-700">
          <Stack2>
            <SmallFieldLabel>
              {"remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
                <Trans id="oDbxz7" />
              ) : (
                <Trans id="vhvVOh" />
              )}
            </SmallFieldLabel>
            <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
              {savedMCPConnectorDetails.url}
            </div>
          </Stack2>
          {"local" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack2>
              <SmallFieldLabel>
                <Trans id="s6wXWY" />
              </SmallFieldLabel>
              <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                <span className="truncate ps-2">
                  {handleConnectorURLAuthToken({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                </span>
                <CopyContentButton
                  content={handleConnectorURLAuthToken({
                    connectorURL: savedMCPConnectorDetails.url,
                    authToken: savedMCPConnectorDetails.token,
                  })}
                />
              </div>
            </Stack2>
          ) : "remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <Stack2>
              <SmallFieldLabel>
                <Trans id="yNsVqk" />
              </SmallFieldLabel>
              <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
                {savedMCPConnectorDetails.token}
              </div>
            </Stack2>
          ) : null}
          <div className={""}>
            <label className="font-semibold text-sm flex items-center justify-start gap-2">
              <span>
                <Trans id="uAQUqI" />
              </span>
              <McpSetupStatusCheckButton
                onClick={async () => {
                  N10 ||
                    W10({
                      connectorURL: savedMCPConnectorDetails.url,
                      authToken: savedMCPConnectorDetails.token,
                    });
                }}
              >
                <Trans id="vVs0rW" />
              </McpSetupStatusCheckButton>
            </label>
            <RowStart2>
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
                      <span className="text-gray-500 text-xs font-normal">
                        <Trans
                          id="Er13Wt"
                          values={{
                            lastCheckedTimeAgo: X10,
                          }}
                        />
                      </span>
                    ) : null}
                  </div>
                )
              ) : null}
            </RowStart2>
          </div>
          <div className=" flex items-center justify-between gap-2">
            <ConfirmationButton
              data-element-id="mcp-setup-reset-button"
              confirmText={() => (
                <span className="text-red-500 hover:underline font-semibold">
                  <Trans id="2LzVdb" />
                </span>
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
              <span className="text-red-500 font-semibold hover:underline">
                <Trans id="U_put-" />
              </span>
            </ConfirmationButton>
            <ThemedButton
              data-element-id="mcp-setup-done-button"
              onClick={onDoneClick}
              theme="slate"
            >
              <Trans id="DPfwMq" />
            </ThemedButton>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-baseline justify-start gap-2">
            <div className="font-semibold text-sm mb-2">
              <Trans id="Xg-9kK" />
            </div>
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
          </div>
          {"" === S10 ? (
            <Column4>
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
                    <RowStart2>
                      <input
                        data-element-id="mcp-setup-mode-radio-input"
                        data-element-key={item.id}
                        type="radio"
                        checked={item.id === value}
                        onChange={() => callback2(item.id)}
                      />
                      <p className="font-bold whitespace-nowrap">
                        {item.label}
                      </p>
                    </RowStart2>
                    <div className="flex items-center justify-end sm:justify-center gap-2 flex-wrap">
                      {item.tags.map((tag) => (
                        <span
                          className="text-xs font-semibold text-gray-500 bg-gray-200 dark:bg-slate-700 rounded-full px-2 py-1"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 p-4 text-sm font-normal">
                    {item.features.map((feature) => (
                      <div className={""} key={feature}>
                        <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" />{" "}
                        {feature}
                      </div>
                    ))}
                  </div>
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
            </Column4>
          ) : null}
          {"remote" === S10 ? (
            <McpSetupRemoteForm
              onSubmit={(event) => {
                event.preventDefault();
                H10();
              }}
            >
              <div>
                <SmallFieldLabel>
                  <span>
                    <Trans id="HcoErl" />
                  </span>{" "}
                  <BlueLink
                    data-element-id="mcp-setup-remote-help-link"
                    href="https://www.typingmind.com/mcp"
                    target="_blank"
                  >
                    <Trans id="iOB_aF" />
                  </BlueLink>
                </SmallFieldLabel>
                <div className="my-1 text-gray-500 text-sm">
                  <Trans id="fH9oBd" />
                </div>
                <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                  <span className="truncate ps-2">{Y10}</span>
                  <CopyContentButton content={Y10} />
                </div>
              </div>
              <Stack1>
                <SmallFieldLabel>
                  <Trans id="JzzUuP" />
                </SmallFieldLabel>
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
              </Stack1>
              <Stack1>
                <SmallFieldLabel>
                  <Trans id="qh_ejJ" />
                </SmallFieldLabel>
                <div>
                  <StyledTextInput
                    data-element-id="mcp-setup-remote-token-input"
                    placeholder="xxxxxxxxxxxxxxxxxxxxxxx"
                    value={_}
                    onChange={(event) => L10(event.target.value)}
                  />
                </div>
              </Stack1>
              <RowBetween2>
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
                  <div className="flex items-center justify-start gap-2 text-sm">
                    <LoadingSpinner />{" "}
                    <span>
                      <Trans id="_BBXeA" />
                    </span>
                  </div>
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
              </RowBetween2>
              {"connected" === T10 && (
                <div>
                  <div className="flex items-center justify-start gap-2 mt-4 text-sm">
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="aW2EC2" />
                    </span>
                  </div>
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
                <div className="flex items-center justify-start gap-2 mt-4 text-sm text-red-500">
                  <span>
                    <Trans
                      id="Uhcg5w"
                      values={{
                        errorMessage: E10,
                      }}
                    />
                  </span>
                </div>
              )}
            </McpSetupRemoteForm>
          ) : "local" === S10 ? (
            <div className="mt-4">
              <SmallFieldLabel>
                <span>
                  <Trans id="jpbjlQ" />
                </span>{" "}
                <BlueLink
                  data-element-id="mcp-setup-local-help-link"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                >
                  <Trans id="iOB_aF" />
                </BlueLink>
              </SmallFieldLabel>
              <div className="my-1 text-gray-500 text-xs">
                <Trans id="JrVd8v" />
              </div>
              <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                <span className="truncate ps-2">{K10}</span>
                <CopyContentButton content={K10} />
              </div>
              <GrayCaptionBlock>
                <Trans id="oBPgv1" />
              </GrayCaptionBlock>
              {"waiting" === T10 ? (
                <div className="flex items-center justify-start gap-2 mt-4 text-sm">
                  <LoadingSpinner />{" "}
                  <span className="text-orange-500">
                    <Trans id="dLkENx" />
                  </span>
                </div>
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
                <div className="flex items-center justify-start gap-2 mt-4 text-sm text-red-500">
                  <span>
                    <Trans
                      id="woJuuO"
                      values={{
                        errorMessage: E10,
                      }}
                    />
                  </span>
                </div>
              ) : null}
              <div className="text-sm font-semibold mt-2">
                <Trans id="XVvkuS" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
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
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
