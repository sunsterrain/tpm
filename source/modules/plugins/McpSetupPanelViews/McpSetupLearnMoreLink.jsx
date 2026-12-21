import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ChatUtilities.jsx";
export function renderMcpSetupLearnMoreLink({
  savedMCPConnectorDetails,
  handleConnectorURLAuthToken,
  N,
  W,
  lastConnectorChecked,
  P,
  X,
  setSavedMCPConnectorDetails,
  C,
  L,
  $,
  M,
  I,
  onDoneClick,
  S,
  b,
  y,
  v,
  V,
  H,
  Y,
  D,
  R,
  _,
  T,
  J,
  E,
  K,
  z,
}) {
  return (
    <div>
      <h3 className="text-xl font-semibold">
        <Trans id="8jseD1" />
      </h3>
      <div className="my-2 text-sm">
        <Trans id="FrJa45" />{" "}
        <a
          data-element-id="mcp-setup-learn-more-link"
          className="text-blue-500 hover:underline"
          href="https://www.typingmind.com/mcp"
          target="_blank"
        >
          <Trans id="cer5ho" />
        </a>
      </div>
      {savedMCPConnectorDetails ? (
        <div className="space-y-4 mt-4 border-t border-gray-200 pt-4 dark:border-slate-700">
          <div className="space-y-2">
            <label className="font-semibold text-sm">
              {"remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
                <Trans id="oDbxz7" />
              ) : (
                <Trans id="vhvVOh" />
              )}
            </label>
            <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
              {savedMCPConnectorDetails.url}
            </div>
          </div>
          {"local" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <div className="space-y-2">
              <label className="font-semibold text-sm">
                <Trans id="s6wXWY" />
              </label>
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
            </div>
          ) : "remote" === savedMCPConnectorDetails.lastSetupServerMode ? (
            <div className="space-y-2">
              <label className="font-semibold text-sm">
                <Trans id="yNsVqk" />
              </label>
              <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm">
                {savedMCPConnectorDetails.token}
              </div>
            </div>
          ) : null}
          <div className={""}>
            <label className="font-semibold text-sm flex items-center justify-start gap-2">
              <span>
                <Trans id="uAQUqI" />
              </span>
              <button
                data-element-id="mcp-setup-status-check-button"
                onClick={async () => {
                  N ||
                    W({
                      connectorURL: savedMCPConnectorDetails.url,
                      authToken: savedMCPConnectorDetails.token,
                    });
                }}
                className="p-2 text-blue-500 hover:underline font-semibold"
              >
                <Trans id="vVs0rW" />
              </button>
            </label>
            <div className="flex items-center justify-start gap-2">
              {N ? (
                <LoadingSpinner />
              ) : lastConnectorChecked ? (
                P ? (
                  <div className="text-red-500 font-semibold">
                    <Trans
                      id="HrLM4i"
                      values={{
                        connectorCheckError: P,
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
                            lastCheckedTimeAgo: X,
                          }}
                        />
                      </span>
                    ) : null}
                  </div>
                )
              ) : null}
            </div>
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
                C("");
                L("");
                $("waiting");
                M("");
                I();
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
            {S ? (
              <div className="bg-blue-500 px-3 py-1 rounded-lg text-white">
                {"local" === S
                  ? b({
                      id: "d5zxa4",
                    })
                  : b({
                      id: "qlAIQ1",
                    })}
              </div>
            ) : null}
          </div>
          {"" === S ? (
            <div className="flex flex-col gap-4">
              {[
                {
                  id: "local",
                  label: b({
                    id: "xqoJ1u",
                  }),
                  features: [
                    b({
                      id: "3WkBgA",
                    }),
                    b({
                      id: "BwAUx_",
                    }),
                    b({
                      id: "9l4ATe",
                    }),
                  ],
                  tags: [
                    b({
                      id: "SPNbMN",
                    }),
                    b({
                      id: "dDfWQx",
                    }),
                  ],
                },
                {
                  id: "remote",
                  label: b({
                    id: "91qraF",
                  }),
                  features: [
                    b({
                      id: "8lyIgp",
                    }),
                    b({
                      id: "qJw3vL",
                    }),
                    b({
                      id: "rBPHiL",
                    }),
                  ],
                  tags: [
                    b({
                      id: "eiGNYb",
                    }),
                    b({
                      id: "Pg-8AP",
                    }),
                  ],
                },
              ].map((e) => (
                <label
                  className={joinClassNames(
                    "block rounded-lg border  shadow-md cursor-pointer",
                    e.id === y
                      ? "border-blue-500 ring-1 ring-blue-500"
                      : "dark:border-zinc-600 border-gray-200",
                  )}
                  key={e.label}
                >
                  <div className="border-b dark:border-zinc-400 border-gray-200 flex items-center justify-between gap-2 py-3 px-4">
                    <div className="flex items-center justify-start gap-2">
                      <input
                        data-element-id="mcp-setup-mode-radio-input"
                        data-element-key={e.id}
                        type="radio"
                        checked={e.id === y}
                        onChange={() => v(e.id)}
                      />
                      <p className="font-bold whitespace-nowrap">{e.label}</p>
                    </div>
                    <div className="flex items-center justify-end sm:justify-center gap-2 flex-wrap">
                      {e.tags.map((e) => (
                        <span
                          className="text-xs font-semibold text-gray-500 bg-gray-200 dark:bg-slate-700 rounded-full px-2 py-1"
                          key={e}
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 p-4 text-sm font-normal">
                    {e.features.map((e) => (
                      <div className={""} key={e}>
                        <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" />{" "}
                        {e}
                      </div>
                    ))}
                  </div>
                </label>
              ))}
              <div>
                <ThemedButton
                  data-element-id="mcp-setup-mode-next-button"
                  disabled={!y}
                  onClick={() => {
                    V(y);
                  }}
                  className="w-full"
                >
                  <Trans id="hXzOVo" />
                </ThemedButton>
              </div>
            </div>
          ) : null}
          {"remote" === S ? (
            <form
              data-element-id="mcp-setup-remote-form"
              onSubmit={(e) => {
                e.preventDefault();
                H();
              }}
              className="mt-4 space-y-4"
            >
              <div>
                <label className="font-semibold text-sm">
                  <span>
                    <Trans id="HcoErl" />
                  </span>{" "}
                  <a
                    data-element-id="mcp-setup-remote-help-link"
                    className="text-blue-500 hover:underline"
                    href="https://www.typingmind.com/mcp"
                    target="_blank"
                  >
                    <Trans id="iOB_aF" />
                  </a>
                </label>
                <div className="my-1 text-gray-500 text-sm">
                  <Trans id="fH9oBd" />
                </div>
                <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                  <span className="truncate ps-2">{Y}</span>
                  <CopyContentButton content={Y} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-sm">
                  <Trans id="JzzUuP" />
                </label>
                <div>
                  <StyledTextInput
                    data-element-id="mcp-setup-remote-url-input"
                    placeholder={b({
                      id: "qaFowd",
                    })}
                    value={D}
                    onChange={(e) => R(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-sm">
                  <Trans id="qh_ejJ" />
                </label>
                <div>
                  <StyledTextInput
                    data-element-id="mcp-setup-remote-token-input"
                    placeholder="xxxxxxxxxxxxxxxxxxxxxxx"
                    value={_}
                    onChange={(e) => L(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                {"" !== S ? (
                  <ThemedButton
                    data-element-id="mcp-setup-back-button"
                    onClick={() => {
                      V("");
                    }}
                    theme="slate"
                  >
                    <Trans id="iH8pgl" />
                  </ThemedButton>
                ) : null}
                {"waiting" === T ? (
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
                  disabled={"waiting" === T}
                  type="submit"
                >
                  <Trans id="iSLIjg" />
                </ThemedButton>
              </div>
              {"connected" === T && (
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
                      onClick={J}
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
              {"error" === T && (
                <div className="flex items-center justify-start gap-2 mt-4 text-sm text-red-500">
                  <span>
                    <Trans
                      id="Uhcg5w"
                      values={{
                        errorMessage: E,
                      }}
                    />
                  </span>
                </div>
              )}
            </form>
          ) : "local" === S ? (
            <div className="mt-4">
              <label className="font-semibold text-sm">
                <span>
                  <Trans id="jpbjlQ" />
                </span>{" "}
                <a
                  data-element-id="mcp-setup-local-help-link"
                  className="text-blue-500 hover:underline"
                  href="https://www.typingmind.com/mcp"
                  target="_blank"
                >
                  <Trans id="iOB_aF" />
                </a>
              </label>
              <div className="my-1 text-gray-500 text-xs">
                <Trans id="JrVd8v" />
              </div>
              <div className="font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 flex items-center justify-between gap-2">
                <span className="truncate ps-2">{K}</span>
                <CopyContentButton content={K} />
              </div>
              <div className="text-xs text-gray-500">
                <Trans id="oBPgv1" />
              </div>
              {"waiting" === T ? (
                <div className="flex items-center justify-start gap-2 mt-4 text-sm">
                  <LoadingSpinner />{" "}
                  <span className="text-orange-500">
                    <Trans id="dLkENx" />
                  </span>
                </div>
              ) : null}
              {"connected" === T ? (
                <div className="my-4 space-y-1">
                  <div className="flex items-center justify-start gap-2 text-base font-medium text-green-500">
                    <CheckIcon className="w-4 h-4 text-green-500" />{" "}
                    <span>
                      <Trans id="fdmJ32" />
                    </span>
                  </div>
                  <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-xs">
                    {z}
                  </div>
                </div>
              ) : null}
              {"error" === T ? (
                <div className="flex items-center justify-start gap-2 mt-4 text-sm text-red-500">
                  <span>
                    <Trans
                      id="woJuuO"
                      values={{
                        errorMessage: E,
                      }}
                    />
                  </span>
                </div>
              ) : null}
              <div className="text-sm font-semibold mt-2">
                <Trans id="XVvkuS" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                {"" !== S ? (
                  <ThemedButton
                    data-element-id="mcp-setup-back-button"
                    onClick={() => {
                      V("");
                    }}
                    theme="slate"
                  >
                    <Trans id="iH8pgl" />
                  </ThemedButton>
                ) : null}
                {"connected" === T ? (
                  <ThemedButton
                    data-element-id="mcp-setup-get-started-button"
                    onClick={J}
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
