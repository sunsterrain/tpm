import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { CloudOutlineIcon } from "../../icons/CloudOutlineIcon.jsx";
import { DisconnectedPlugIcon } from "../../icons/DisconnectedPlugIcon.jsx";
import { SidebarLayoutIcon } from "../../icons/SidebarLayoutIcon.jsx";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import { OAuthClientApi, McpConnectorProviderApi, CloudTokenHookApi, DialogApi, McpSetupPanelApi, ChevronLeftIconApi, LinguiReact, CloudLoginFormApi, SidebarLayoutIconApi, DisconnectedPlugIconApi, CloudOutlineIconApi, ChatUtilitiesApi, ReactIconsLargeSolidPackApi, LoadingSpinnerApi, LinguiCore, ChatStorageSection12, ThemedButtonApi, LabeledCheckboxApi } from "../McpConnectorDialog.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ConnectorDialog({
  open,
  setOpen,
  onSelect,
  currentConnectorID
}) {
  let {
      getAvailableConnectors
    } = (0, OAuthClientApi.f)(),
    {
      savedMCPConnectorDetails
    } = (0, McpConnectorProviderApi.x)(),
    {
      cloudTokenPayload
    } = (0, CloudTokenHookApi.f)(),
    O = getAvailableConnectors(),
    [I, P] = (0, React.useState)(currentConnectorID || null),
    [T, E] = (0, React.useState)(false),
    [A, L] = (0, React.useState)({}),
    [D, R] = (0, React.useState)({}),
    [M, F] = (0, React.useState)(false),
    [U, z] = (0, React.useState)(false),
    G = (0, React.useCallback)(async () => {
      let e = getAvailableConnectors(),
        t = {};
      for (let s of e) try {
        t[s.id] = "checking", L({
          ...t
        });
        let e = await s.getReadyStatus();
        t[s.id] = e ? "ready" : "not-ready", L({
          ...t
        });
      } catch (error) {
        console.error(`Error checking status for ${s.id}:`, error), t[s.id] = "not-ready", L({
          ...t
        });
      }
    }, [getAvailableConnectors]),
    B = (0, React.useCallback)(async e => {
      try {
        L(t => ({
          ...t,
          [e.id]: "checking"
        })), await new Promise(e => setTimeout(e, 1e3));
        let t = await e.getReadyStatus();
        L(s => ({
          ...s,
          [e.id]: t ? "ready" : "not-ready"
        }));
      } catch (error) {
        console.error(`Error checking status for ${e.id}:`, error), L(t => ({
          ...t,
          [e.id]: "not-ready"
        }));
      }
    }, []);
  (0, React.useEffect)(() => {
    open ? (P(currentConnectorID || null), E(false), F(false), z(false), G()) : (L({}), R({}), F(false), z(false));
  }, [open, currentConnectorID, G]);
  let K = async (e, t) => {
      e.stopPropagation(), R(e => ({
        ...e,
        [t.id]: true
      })), L(e => ({
        ...e,
        [t.id]: "checking"
      }));
      let s = +Math.random() + 0.5;
      await new Promise(e => setTimeout(e, 1e3 * s)), await B(t), R(e => ({
        ...e,
        [t.id]: false
      }));
    },
    V = cloudTokenPayload?.user?.email,
    $ = (() => {
      if (!savedMCPConnectorDetails?.url) return null;
      try {
        let uRL = new URL(savedMCPConnectorDetails.url),
          hostname = uRL.hostname,
          s = uRL.port || ("https:" === uRL.protocol ? "443" : "80");
        return `${hostname}:${s}`;
      } catch {
        return savedMCPConnectorDetails.url;
      }
    })(),
    W = () => {
      setOpen(false), P(null), E(false);
    };
  return <DialogApi.f data-element-id={"mcp-connector-dialog"} position={"top"} open={open} setOpen={W} wide2={true} showCloseButton={false}>
      {M ? <McpSetupPanelApi.f onDoneClick={async () => {
      F(false);
      let e = O.find(e => "MCP_CONNECTOR_PRIVATE" === e.id);
      e && (await B(e));
    }} /> : U ? <div className={"flex flex-col items-center"}>
          {<div className={"w-full max-w-[350px]"}>
              {[<button data-element-id={"mcp-connector-login-back-button"} onClick={() => z(false)} className={"flex items-center gap-2 mb-4 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"}>
                  {[<ChevronLeftIcon className={"w-4 h-4"} />, <span className={"text-sm"}>{<LinguiReact.O id={"iH8pgl"} />}</span>]}
                </button>, <CloudLoginFormApi.f onLoggedIn={async () => {
          z(false);
          let e = O.find(e => "MCP_CONNECTOR_TM_CLOUD" === e.id);
          e && (await B(e));
        }} />]}
            </div>}
        </div> : <div>
          {[<div className={"flex items-center justify-center mb-4"}>
              {<h2 className={"text-xl font-bold text-center"}>
                  {<LinguiReact.O id={"vjLwPu"} />}
                </h2>}
            </div>, <div className={"mb-6"}>
              {<div className={"flex items-start justify-center gap-3 sm:gap-6"}>
                  {[<div className={"flex flex-col items-center gap-2 flex-1 max-w-[120px]"}>
                      {[<div className={"p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0"}>
                          {<SidebarLayoutIcon className={"w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400"} />}
                        </div>, <span className={"text-xs text-gray-600 dark:text-gray-400 font-medium text-center"}>
                          {<LinguiReact.O id={"kv2GrU"} />}
                        </span>]}
                    </div>, <div className={"flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]"}>
                      {<div className={"flex-1 h-px bg-gray-300 dark:bg-gray-600 relative"}>
                          {[<div className={"absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"} />, <div className={"absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"} />]}
                        </div>}
                    </div>, <div className={"flex flex-col items-center gap-2 flex-1 max-w-[120px]"}>
                      {[<div className={"p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0"}>
                          {<DisconnectedPlugIcon className={"w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400"} />}
                        </div>, <span className={"text-xs text-gray-600 dark:text-gray-400 font-medium text-center"}>
                          {<LinguiReact.O id={"wIGJyX"} />}
                        </span>]}
                    </div>, <div className={"flex items-center text-gray-400 dark:text-gray-500 flex-1 min-w-0 px-2 self-start pt-[28px] sm:pt-[32px]"}>
                      {<div className={"flex-1 h-px bg-gray-300 dark:bg-gray-600 relative"}>
                          {[<div className={"absolute start-0 top-1/2 -translate-y-1/2 w-0 h-0 border-e-[6px] border-e-gray-400 dark:border-e-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"} />, <div className={"absolute end-0 top-1/2 -translate-y-1/2 w-0 h-0 border-s-[6px] border-s-gray-400 dark:border-s-gray-500 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent"} />]}
                        </div>}
                    </div>, <div className={"flex flex-col items-center gap-2 flex-1 max-w-[120px]"}>
                      {[<div className={"p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center flex-shrink-0"}>
                          {<CloudOutlineIcon className={"w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400"} />}
                        </div>, <span className={"text-xs text-gray-600 dark:text-gray-400 font-medium text-center"}>
                          {<LinguiReact.O id={"9NBDhx"} />}
                        </span>]}
                    </div>]}
                </div>}
            </div>, <div className={"space-y-3 mb-6"}>
              {O.map(e => <button data-element-id={"mcp-connector-item"} data-element-key={e.id} onClick={() => P(e.id)} className={(0, ChatUtilitiesApi.joinClassNames)("w-full text-start p-4 rounded-lg border-2 transition-all", I === e.id ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600")} key={e.id}>
                  {<div className={"flex flex-col sm:flex-row sm:items-start gap-3"}>
                      {[<div className={(0, ChatUtilitiesApi.joinClassNames)("w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center flex-shrink-0", I === e.id ? "border-blue-500 bg-blue-500" : "border-gray-400 dark:border-gray-500")}>
                          {I === e.id ? <div className={"w-2 h-2 rounded-full bg-white"} /> : null}
                        </div>, <div className={"flex-1 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3"}>
                          {[<div className={"flex-1"}>
                              {[<div className={"flex items-center gap-2 font-semibold text-gray-900 dark:text-white"}>
                                  {["MCP_CONNECTOR_TM_CLOUD" === e.id ? <ReactIconsLargeSolidPackApi.h className={"w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0"} /> : "MCP_CONNECTOR_PRIVATE" === e.id ? <DisconnectedPlugIcon className={"w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0"} /> : null, <span>{e.name}</span>]}
                                </div>, e.description ? <div className={"text-xs text-gray-600 dark:text-gray-400 mt-1"}>
                                    {e.description}
                                  </div> : null]}
                            </div>, A[e.id] ? <div className={"flex items-center gap-2 flex-shrink-0"}>
                                {"checking" === A[e.id] ? <ReactJsxRuntime.Fragment>
                                    {[<LoadingSpinner className={"w-3 h-3 text-gray-400"} />, <span className={"text-xs text-gray-600 dark:text-gray-400"}>
                                        {<LinguiReact.O id={"pWT04I"} />}
                                      </span>]}
                                  </ReactJsxRuntime.Fragment> : "ready" === A[e.id] ? <ReactJsxRuntime.Fragment>
                                    {[<button data-element-id={"mcp-connector-refresh-button"} onClick={t => K(t, e)} disabled={D[e.id]} className={(0, ChatUtilitiesApi.joinClassNames)("p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500", D[e.id] && "opacity-50 cursor-not-allowed")} title={LinguiCore.f._({
                    id: "pTGa_J"
                  })}>
                                        {<ChatStorageSection12.f className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3", D[e.id] && "animate-spin")} />}
                                      </button>, <div className={"w-3 h-3 rounded-full bg-green-500"} />, <span className={"text-xs text-green-600 dark:text-green-400 font-medium"}>
                                        {<LinguiReact.O id={"oXOSPE"} />}
                                      </span>]}
                                  </ReactJsxRuntime.Fragment> : "not-ready" === A[e.id] ? <ReactJsxRuntime.Fragment>
                                    {[<button data-element-id={"mcp-connector-refresh-button"} onClick={t => K(t, e)} disabled={D[e.id]} className={(0, ChatUtilitiesApi.joinClassNames)("p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500", D[e.id] && "opacity-50 cursor-not-allowed")} title={LinguiCore.f._({
                    id: "pTGa_J"
                  })}>
                                        {<ChatStorageSection12.f className={(0, ChatUtilitiesApi.joinClassNames)("w-3 h-3", D[e.id] && "animate-spin")} />}
                                      </button>, <div className={"w-3 h-3 rounded-full bg-gray-400"} />, <span className={"text-xs text-yellow-600 dark:text-yellow-400 font-medium"}>
                                        {<LinguiReact.O id={"rrvhQC"} />}
                                      </span>]}
                                  </ReactJsxRuntime.Fragment> : null}
                              </div> : null]}
                        </div>]}
                    </div>}
                </button>)}
            </div>, "MCP_CONNECTOR_TM_CLOUD" === I && "ready" === A[I] && cloudTokenPayload?.user?.email ? <div className={"mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"}>
                {<div>
                    {[<p className={"text-sm font-medium text-green-900 dark:text-green-100"}>
                        {<LinguiReact.O id={"jm8fwM"} values={{
              cloudUserEmail: V
            }} components={{
              0: <span className={"font-mono"} />
            }} />}
                      </p>, <p className={"text-xs text-green-700 dark:text-green-300 mt-1"}>
                        {<LinguiReact.O id={"yiqGVh"} />}
                      </p>]}
                  </div>}
              </div> : "MCP_CONNECTOR_PRIVATE" === I && "ready" === A[I] && savedMCPConnectorDetails?.url ? <div className={"mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"}>
                {<div>
                    {[<p className={"text-sm font-medium text-green-900 dark:text-green-100"}>
                        {<LinguiReact.O id={"esxpva"} values={{
              privateConnectorAddress: $
            }} components={{
              0: <button data-element-id={"mcp-connector-private-setup-link-button"} onClick={e => {
                e.stopPropagation(), F(true);
              }} className={"font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"} />
            }} />}
                      </p>, <p className={"text-xs text-green-700 dark:text-green-300 mt-1"}>
                        {<LinguiReact.O id={"Z2tX7W"} />}
                      </p>]}
                  </div>}
              </div> : I && "not-ready" === A[I] ? <div className={"mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"}>
                {<div className={"flex items-center justify-between gap-4"}>
                    {[<div className={"flex-1"}>
                        {[<p className={"text-sm font-medium text-yellow-900 dark:text-yellow-100"}>
                            {"MCP_CONNECTOR_TM_CLOUD" === I ? LinguiCore.f._({
                id: "SYIxS6"
              }) : LinguiCore.f._({
                id: "rrvhQC"
              })}
                          </p>, <p className={"text-xs text-yellow-700 dark:text-yellow-300 mt-1"}>
                            {"MCP_CONNECTOR_TM_CLOUD" === I ? LinguiCore.f._({
                id: "D1RVvv"
              }) : LinguiCore.f._({
                id: "iGmdso"
              })}
                          </p>]}
                      </div>, "MCP_CONNECTOR_TM_CLOUD" === I ? <ThemedButton data-element-id={"mcp-connector-login-button"} theme={"blue"} onClick={e => {
            e.stopPropagation(), z(true);
          }} className={"px-6"}>
                          {<div className={"flex items-center gap-2"}>
                              {[<ReactIconsLargeSolidPackApi.h className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"z0t9bb"} />}</span>]}
                            </div>}
                        </ThemedButton> : "MCP_CONNECTOR_PRIVATE" === I ? <ThemedButton data-element-id={"mcp-connector-private-setup-button"} theme={"slate"} onClick={e => {
            e.stopPropagation(), F(true);
          }} className={"px-6"}>
                          {<LinguiReact.O id={"RDjuBN"} />}
                        </ThemedButton> : null]}
                  </div>}
              </div> : null, <div className={"mb-6"}>
              {<LabeledCheckbox data-element-id={"mcp-connector-remember-checkbox"} checked={T} onChange={e => E(e.target.checked)} label={LinguiCore.f._({
          id: "18_9zf"
        })} labelClassName={"text-sm"} />}
            </div>, <div className={"flex gap-3 justify-end"}>
              {[<ThemedButton data-element-id={"mcp-connector-cancel-button"} theme={"slate"} onClick={W} className={"px-6"}>
                  {<LinguiReact.O id={"dEgA5A"} />}
                </ThemedButton>, <ThemedButton data-element-id={"mcp-connector-select-button"} theme={"blue"} onClick={() => {
          I && (onSelect({
            connectorID: I,
            rememberChoice: T
          }), setOpen(false), P(null), E(false));
        }} disabled={!I || "ready" !== A[I]} className={"px-6"}>
                  {<LinguiReact.O id={"ojBKr2"} />}
                </ThemedButton>]}
            </div>]}
        </div>}
    </DialogApi.f>;
}
