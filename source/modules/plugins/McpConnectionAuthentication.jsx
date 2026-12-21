import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { SidebarIconButton } from "../ui/SidebarIconButton.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ArrowUpRightIcon } from "../icons/ArrowUpRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  V: HeadlessuiReactPackage["Popover"],
  J: HeadlessuiReactPackage["PopoverButton"],
  P: HeadlessuiReactPackage["PopoverPanel"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "../ui/ConfirmationButton.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { SidebarIconButtonSection1 as SidebarIconButtonSection1Import } from "../ui/SidebarIconButton.jsx";
import { ArrowRightIconApi as ArrowRightIconApiImport } from "../icons/ArrowRightIcon.jsx";
import { ArrowUpRightIconApi as ArrowUpRightIconApiImport } from "../icons/ArrowUpRightIcon.jsx";
import { SidebarIconButtonApi as SidebarIconButtonApiImport } from "../ui/SidebarIconButton.jsx";
import { MoreVerticalIconApi as MoreVerticalIconApiImport } from "../icons/MoreVerticalIcon.jsx";
import { ChatStorageSection12 as ChatStorageSection12Import } from "../ChatStorage.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
import { ModelResponseSection7 as ModelResponseSection7Import } from "../ModelResponse.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let McpConnectionAuthenticationApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var HeadlessuiReact = HeadlessuiReactImport;
var LinguiReact = LinguiReactImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var React = ReactImport;
var ReactHotToast = ReactHotToastImport;
var ThemedButtonApi = ThemedButtonApiImport;
var SidebarIconButtonSection1 = SidebarIconButtonSection1Import;
var ArrowRightIconApi = ArrowRightIconApiImport;
var ArrowUpRightIconApi = ArrowUpRightIconApiImport;
var SidebarIconButtonApi = SidebarIconButtonApiImport;
var MoreVerticalIconApi = MoreVerticalIconApiImport;
var ChatStorageSection12 = ChatStorageSection12Import;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var ModelResponseSection7 = ModelResponseSection7Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { ExpirationInfoView } from "./McpConnectionAuthenticationParts/ExpirationInfoView.jsx";
McpConnectionAuthenticationApi = {
  f: function ({
    connection,
    isConnected,
    authURL,
    disabled,
    onAuthenticated,
    onConnect,
    onDisconnect,
    onAuthURLUsed,
    via,
    onViaTextClicked
  }) {
    let {
        _: S
      } = (0, LinguiReact.z)(),
      [C, O] = (0, React.useState)(false),
      [I, P] = (0, React.useState)(false),
      [T, E] = (0, React.useState)(false),
      [A, L] = (0, React.useState)(new Date());
    (0, React.useEffect)(() => {
      if (!connection.accessExpiredAt) return;
      let t = setInterval(() => {
        L(new Date());
      }, 3e4);
      return () => clearInterval(t);
    }, [connection.accessExpiredAt]);
    let D = (0, React.useMemo)(() => {
        if (!connection.accessExpiredAt) return null;
        let t = new Date(connection.accessExpiredAt).getTime() - A.getTime(),
          s = t <= 0,
          a = S({
            id: "M1RnFv"
          });
        if (!s) {
          let e = Math.floor(t / 1e3),
            s = Math.floor(e / 60),
            r = Math.floor(s / 60),
            n = Math.floor(r / 24);
          a = n > 0 ? S({
            id: "-wcF9q",
            values: {
              diffDays: n
            }
          }) : r > 0 ? S({
            id: "JWtoDd",
            values: {
              diffHours: r
            }
          }) : s > 0 ? S({
            id: "OVa5p3",
            values: {
              diffMinutes: s
            }
          }) : S({
            id: "YwrWkS",
            values: {
              diffSeconds: e
            }
          });
        }
        return {
          isExpired: s,
          remainingTime: a
        };
      }, [connection.accessExpiredAt, A, S]),
      R = via || S({
        id: "ojBKr2"
      }),
      {
        connectedAccountName
      } = connection,
      {
        name,
        email,
        preferred_username,
        sub
      } = connection.openID || {},
      B = async () => {
        if (authURL && !C) {
          O(true);
          try {
            let e = await (0, ModelResponseSection7.Z)(authURL);
            if (e.error) {
              let t = e.error_description || e.error || S({
                id: "8rlI7E"
              });
              console.error("MCP OAuth Error:", t), ReactHotToast.c.error(t);
              return;
            }
            if (e.code && e.state) onAuthenticated(e);else {
              let e = S({
                id: "xpeG98"
              });
              console.error("MCP OAuth Error:", e), ReactHotToast.c.error(e);
            }
          } catch (error) {
            ReactHotToast.c.error(error.message);
          } finally {
            onAuthURLUsed?.(), O(false);
          }
        }
      },
      K = async e => {
        if (e.stopPropagation(), onConnect && !I && !disabled) try {
          P(true), await onConnect();
        } catch (error) {
          console.error("Refresh error:", error);
        } finally {
          P(false);
        }
      },
      V = async () => {
        if (onDisconnect && !T && !disabled) try {
          E(true), await onDisconnect();
        } catch (error) {
          console.error("Disconnect error:", error);
        } finally {
          E(false);
        }
      };
    return <ReactJsxRuntime.Fragment>
        {[!isConnected || authURL ? <div className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center justify-between gap-4 p-4 rounded-xl", authURL ? "bg-yellow-50 dark:bg-yellow-400/20" : "bg-blue-50 dark:bg-blue-400/20")}>
              {[<div className={"flex-1"}>
                  {authURL ? <div className={"text-sm"}>
                      {[<p className={"text-yellow-900 dark:text-yellow-200 font-medium"}>
                          {<LinguiReact.O id={"TOWTDS"} />}
                        </p>, <p className={"text-yellow-800 dark:text-yellow-200 text-xs mt-1"}>
                          {<LinguiReact.O id={"zoFe7D"} />}
                        </p>]}
                    </div> : isConnected ? null : <div className={"text-sm"}>
                      {[<p className={"text-slate-700 dark:text-slate-200 font-medium"}>
                          {onViaTextClicked ? <LinguiReact.O id={"3Q-hC7"} values={{
                viaLabel: R
              }} components={{
                0: <button data-element-id={"mcp-connection-connector-button"} onClick={onViaTextClicked} className={"text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-200 font-medium cursor-pointer"} />
              }} /> : via ? <LinguiReact.O id={"rkB_2V"} values={{
                via
              }} components={{
                0: <span className={"text-slate-700 dark:text-slate-200 font-medium"} />
              }} /> : <LinguiReact.O id={"uy_Hat"} />}
                        </p>, <p className={"text-slate-700 dark:text-slate-200 text-xs mt-1"}>
                          {<LinguiReact.O id={"iF3hpY"} />}
                        </p>]}
                    </div>}
                </div>, authURL ? <ThemedButton data-element-id={"mcp-connection-authenticate-button"} onClick={B} disabled={C || disabled} theme={"slate"} className={"whitespace-nowrap"}>
                    {C ? <ReactJsxRuntime.Fragment>
                        {[<ChatStorageSection12.f className={"w-5 h-5 animate-spin"} />, <LinguiReact.O id={"2FwEm8"} />]}
                      </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                        {[<ArrowUpRightIcon className={"w-5 h-5"} />, <LinguiReact.O id={"OX6vme"} />]}
                      </ReactJsxRuntime.Fragment>}
                  </ThemedButton> : isConnected ? null : <ThemedButton data-element-id={"mcp-connection-refresh-button"} onClick={K} disabled={I || disabled} theme={"slate"} className={"whitespace-nowrap"}>
                    {I ? <ReactJsxRuntime.Fragment>
                        {[<ChatStorageSection12.f className={"w-5 h-5 animate-spin"} />, <LinguiReact.O id={"J28zul"} />]}
                      </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                        {[<ArrowRightIcon className={"w-5 h-5"} />, <LinguiReact.O id={"iSLIjg"} />]}
                      </ReactJsxRuntime.Fragment>}
                  </ThemedButton>]}
            </div> : null, isConnected ? <div className={"flex items-center justify-between gap-4 bg-slate-50 dark:bg-white/5 p-4 rounded-xl"}>
              {[<div className={"flex-1 flex items-start gap-3"}>
                  {[connection.openID?.picture ? <img src={connection.openID.picture} alt={connection.openID.name || S({
            id: "vERlcd"
          })} className={"w-12 h-12 rounded-full object-cover border-2 border-green-200 dark:border-green-800"} onError={e => {
            e.target.style.display = "none";
          }} /> : null, <div className={"text-slate-700 dark:text-slate-200 text-sm flex-1"}>
                      {[<p className={"flex items-center gap-1"}>
                          {[<SidebarIconButton className={"w-4 h-4 text-green-600 dark:text-green-400"} />, via ? onViaTextClicked ? <LinguiReact.O id={"34Ytzl"} values={{
                via
              }} components={{
                0: <button data-element-id={"mcp-connection-connector-button"} onClick={onViaTextClicked} className={"text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"} />
              }} /> : <LinguiReact.O id={"34Ytzl"} values={{
                via
              }} components={{
                0: <span className={"text-blue-600 dark:text-blue-400 font-medium"} />
              }} /> : <LinguiReact.O id={"QHcLEN"} />]}
                        </p>, connection.openID ? <p className={"text-xs mt-1"}>
                            {[[connection.openID.name && <span key={"name"}>
                                    {<LinguiReact.O id={"Cm4XhN"} values={{
                  openIDName: name
                }} components={{
                  0: <span className={"font-medium"} />
                }} />}
                                  </span>, connection.openID.email && <span key={"email"}>
                                    {<LinguiReact.O id={"ZTjkx1"} values={{
                  openIDEmail: email
                }} />}
                                  </span>, connection.openID.preferred_username && <span key={"username"}>
                                    {<LinguiReact.O id={"mylc__"} values={{
                  openIDUsername: preferred_username
                }} components={{
                  0: <span className={"font-medium"} />
                }} />}
                                  </span>, connection.openID.sub && <span key={"id"}>
                                    {<LinguiReact.O id={"InpekH"} values={{
                  openIDSub: sub
                }} components={{
                  0: <span className={"font-medium"} />
                }} />}
                                  </span>].filter(Boolean).map((e, s, a) => <span key={e.key || s}>
                                    {[e, s < a.length - 1 ? " • " : null]}
                                  </span>), <ExpirationInfoView expirationInfo={D} />]}
                          </p> : connection.connectedAccountName ? <p className={"text-xs mt-1"}>
                            {[<LinguiReact.O id={"HWWO9J"} values={{
                connectedAccountName
              }} />, <ExpirationInfoView expirationInfo={D} />]}
                          </p> : null]}
                    </div>]}
                </div>, <div className={"flex items-center gap-2"}>
                  {[<SidebarIconButtonSection1.f data-element-id={"mcp-connection-refresh-button"} onClick={K} disabled={I || disabled} icon={ChatStorageSection12.f} tooltipContent={S({
            id: "sEw0Tv"
          })} size={"medium"} iconClassName={I && "animate-spin"} followSidebarTheme={false} />, <HeadlessuiReact.V className={"relative"}>
                      {({
              open,
              close
            }) => <ReactJsxRuntime.Fragment>
                          {[<HeadlessuiReact.J data-element-id={"mcp-connection-more-button"} className={"dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500 p-2 rounded-lg cursor-default justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors"} disabled={disabled} aria-label={S({
                id: "JcD7qf"
              })}>
                              {<MoreVerticalIcon className={"w-5 h-5"} />}
                            </HeadlessuiReact.J>, <HeadlessuiReact.P data-element-id={"mcp-connection-more-menu"} anchor={"bottom end"} className={"z-[60] mt-2 bg-white dark:bg-slate-800 shadow-lg rounded-lg border border-slate-200 dark:border-slate-700 py-1 min-w-[180px]"}>
                              {<div className={"px-1"}>
                                  {<ConfirmationButton data-element-id={"mcp-connection-disconnect-button"} onConfirmed={() => {
                    V(), close();
                  }} disabled={T || disabled} className={(0, ChatUtilitiesApi.joinClassNames)("w-full text-start px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 rounded-md", (T || disabled) && "opacity-50 cursor-not-allowed")}>
                                      {T ? <ReactJsxRuntime.Fragment>
                                          {[<ChatStorageSection12.f className={"w-4 h-4 animate-spin"} />, <span>
                                              {<LinguiReact.O id={"P1i39T"} />}
                                            </span>]}
                                        </ReactJsxRuntime.Fragment> : <span>{<LinguiReact.O id={"-K0AvT"} />}</span>}
                                    </ConfirmationButton>}
                                </div>}
                            </HeadlessuiReact.P>]}
                        </ReactJsxRuntime.Fragment>}
                    </HeadlessuiReact.V>]}
                </div>]}
            </div> : null]}
      </ReactJsxRuntime.Fragment>;
  }
};
export { McpConnectionAuthenticationApi };
export { LinguiReact, WarningTriangleIconApi };
