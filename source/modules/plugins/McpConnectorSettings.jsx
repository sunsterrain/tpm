import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { CodeFileIcon } from "../icons/CodeFileIcon.jsx";
import { HammerIcon } from "../icons/HammerIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { CodeFileIconApi as CodeFileIconApiImport } from "../icons/CodeFileIcon.jsx";
import { GlobeIconApi as GlobeIconApiImport } from "../icons/GlobeIcon.jsx";
import { HammerIconApi as HammerIconApiImport } from "../icons/HammerIcon.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { SecretInputApi as SecretInputApiImport } from "../ui/SecretInput.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let McpConnectorSettingsApi;
let McpConnectorSettingsSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var CodeFileIconApi = CodeFileIconApiImport;
var GlobeIconApi = GlobeIconApiImport;
var HammerIconApi = HammerIconApiImport;
McpConnectorSettingsApi = {
  f: function ({
    type
  }) {
    return <div className={"w-8 h-8 shrink-0 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white"}>
        {"mcp" === type || "mcp_http" === type ? <HammerIcon className={"w-4 h-4"} /> : "javascript" === type ? <CodeFileIcon className={"w-4 h-4"} /> : "http" === type ? <GlobeIcon className={"w-4 h-4"} /> : <span className={"text-[10px] font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full"}>
            {type?.substring(0, 2).toUpperCase() || "?"}
          </span>}
      </div>;
  }
};
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var SecretInputApi = SecretInputApiImport;
var React = ReactImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
McpConnectorSettingsSection1 = {
  f: function ({
    credentials = {},
    setCredentials,
    disabled,
    connectionTestFunction
  }) {
    let {
        _: c
      } = (0, LinguiReact.z)(),
      [u, m] = (0, React.useState)(false),
      [p, x] = (0, React.useState)(""),
      [f, h] = (0, React.useState)(credentials?.connectorURL || ""),
      [g, b] = (0, React.useState)(credentials?.connectorAuthToken || ""),
      [j, v] = (0, React.useState)(!connectionTestFunction),
      y = async () => {
        m(true), x("");
        try {
          await connectionTestFunction?.({
            url: f,
            authToken: g
          }), v(true);
        } catch (error) {
          console.error("Error testing connection:", error);
          let {
            message
          } = error;
          x(c({
            id: "WeMceQ",
            values: {
              message
            }
          })), v(false);
        } finally {
          m(false);
        }
      },
      w = () => f !== (credentials?.connectorURL || "") || g !== (credentials?.connectorAuthToken || "");
    return <div className={"space-y-2"}>
        {[<div className={"space-y-1"}>
            {[<div className={"font-medium"}>{<LinguiReact.O id={"FDKbTp"} />}</div>, <div className={"text-gray-500 text-xs"}>
                {<LinguiReact.O id={"syvk9G"} components={{
            0: <a data-element-id={"plugins-mcp-connector-learn-more-link"} className={"text-blue-500 font-semibold hover:underline"} href={"https://www.typingmind.com/mcp"} target={"_blank"} />
          }} />}
              </div>]}
          </div>, <div className={(0, ChatUtilitiesApi.joinClassNames)("text-sm space-y-4 p-4 rounded-lg border border-gray-300 dark:border-gray-500 bg-white dark:bg-zinc-800 shadow-md", w() ? "outline outline-2 outline-orange-500" : "")}>
            {[<div className={"w-full"}>
                {[<label className={"font-semibold"}>
                    {[<LinguiReact.O id={"drkIWs"} />, "*"]}
                  </label>, <div className={"w-full my-1"}>
                    {<input data-element-id={"plugins-mcp-connector-url-input"} disabled={disabled || u} type={"text"} placeholder={c({
              id: "SAMK08"
            })} className={"w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"} autoComplete={"off"} value={f} onChange={e => h(e.target.value)} />}
                  </div>]}
              </div>, <div className={"w-full"}>
                {[<label className={"font-semibold"}>
                    {[<LinguiReact.O id={"qk_EkE"} />, "*"]}
                  </label>, <div className={"w-full my-1"}>
                    {<SecretInput data-element-id={"plugins-mcp-connector-token-input"} disabled={disabled || u} placeholder={c({
              id: "WIY4Wi"
            })} className={"w-full px-3 py-2 border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"} value={g} onChange={b} />}
                  </div>]}
              </div>, connectionTestFunction && j ? <div className={"text-green-500 text-sm"}>
                  {<LinguiReact.O id={"_8WJU7"} />}
                </div> : null, p ? <div className={"text-red-500 text-sm line-clamp-3"}>{p}</div> : null, w() ? <div className={"flex items-center justify-between gap-2 my-4"}>
                  {[<div className={"flex items-center justify-start gap-2"}>
                      {[connectionTestFunction ? <button data-element-id={"plugins-mcp-connector-test-button"} onClick={y} type={"submit"} data-tooltip-id={"global"} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} disabled={disabled || u}>
                            {[u ? <LoadingSpinner /> : null, <span>{<LinguiReact.O id={"s7uMvM"} />}</span>]}
                          </button> : null, <button data-element-id={"plugins-mcp-connector-save-button"} onClick={() => {
              setCredentials({
                connectorURL: f,
                connectorAuthToken: g
              }), v(!connectionTestFunction);
            }} type={"submit"} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"} disabled={disabled || !j || u}>
                          {<span>{<LinguiReact.O id={"tfDRzk"} />}</span>}
                        </button>]}
                    </div>, <button data-element-id={"plugins-mcp-connector-discard-button"} onClick={() => {
            v(!connectionTestFunction), h(credentials?.connectorURL || ""), b(credentials?.connectorAuthToken || "");
          }} type={"submit"} className={"inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"} disabled={disabled || u}>
                      {<span>{<LinguiReact.O id={"9C6X7Q"} />}</span>}
                    </button>]}
                </div> : null]}
          </div>]}
      </div>;
  }
};
export { McpConnectorSettingsSection1, McpConnectorSettingsApi };
