import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import { McpConnectorClientApi as McpConnectorClientApiImport } from "./McpConnectorClient.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import * as UuidPackage from "uuid";
const UuidImport = {
  f: UuidPackage["v5"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let McpConnectorProviderApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiCore = LinguiCoreImport,
  MountEffectHookApi = MountEffectHookApiImport,
  McpConnectorClientApi = McpConnectorClientApiImport,
  React = ReactImport,
  LocalStateApi = LocalStateApiImport,
  Uuid = UuidImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let d = (0, React.createContext)(),
  useSavedMCPConnectorDetails = (0, LocalStateApi.f)("useSavedMCPConnectorDetails"),
  useSavedMCPServersJSON = (0, LocalStateApi.f)("useSavedMCPServersJSON");
class m extends Error {
  constructor(e) {
    super(e), this.name = "MCPConnectorClientNotInitializedError";
  }
}
McpConnectorProviderApi = {
  G: m,
  U: function ({
    children
  }) {
    let [savedMCPConnectorDetails, setSavedMCPConnectorDetails] = useSavedMCPConnectorDetails(),
      [savedMCPServersJSON, setSavedMCPServersJSON] = useSavedMCPServersJSON(""),
      [g, y] = (0, React.useState)([]);
    (0, MountEffectHook)(() => {
      _();
    });
    let x = (0, React.useCallback)(() => savedMCPConnectorDetails ? new McpConnectorClientApi.U({
        url: savedMCPConnectorDetails.url,
        authToken: savedMCPConnectorDetails.token
      }) : null, [savedMCPConnectorDetails]),
      b = async e => {
        if (e || savedMCPServersJSON) return await x().startServers(JSON.parse(e || savedMCPServersJSON));
      },
      w = (0, React.useCallback)(async () => await x().getServers(), [x]),
      v = (0, React.useCallback)(async e => await x().stopServer(e), [x]),
      j = (0, React.useCallback)(async (e, t) => {
        let a = x();
        if (!a) throw new m(LinguiCore.f._({
          id: "X6Z49I"
        }));
        return await a.fetch(e, t);
      }, [x]),
      k = async ({
        serverID,
        name,
        params
      } = {}) => await x().callTool({
        serverID,
        name,
        params
      }),
      N = async e => await x().getTools({
        serverID: e
      }),
      _ = (0, React.useCallback)(async () => {
        if (!savedMCPConnectorDetails) return [];
        y(await w());
      }, [w, savedMCPConnectorDetails]),
      E = (0, React.useCallback)(async () => await x()?.ping(), [x]),
      A = (0, React.useMemo)(() => (0, ChatUtilitiesApi.tryParseJson)(savedMCPServersJSON)?.mcpServers || {}, [savedMCPServersJSON]),
      S = (0, React.useMemo)(() => Object.keys(A).sort().map(e => {
        let t = (0, Uuid.f)(e, "c06bebc2-234b-4987-9abc-914d9a042cbb"),
          r = {
            implementationType: "mcp",
            outputType: "respond_to_ai",
            mcpDetails: {
              staticServerID: e,
              generated: true,
              connector: savedMCPConnectorDetails ? {
                url: savedMCPConnectorDetails.url,
                authToken: savedMCPConnectorDetails.token
              } : null,
              serverConfig: A[e]
            }
          };
        return {
          id: t,
          uuid: t,
          title: e,
          pluginFunctions: [{
            id: "LEGACY_DEFAULT_FUNCTION",
            name: e,
            ...r
          }],
          pluginType: "PLUGIN_TYPE_MCP",
          ...r
        };
      }), [A, savedMCPConnectorDetails]);
    return <d.Provider value={{
      savedMCPConnectorDetails,
      setSavedMCPConnectorDetails,
      mcpAsPlugins: S,
      savedMCPConnectorDetails,
      callMCPTool: k,
      getToolsByServer: N,
      savedMCPServersJSON,
      setSavedMCPServersJSON,
      startServers: b,
      loadServers: _,
      mcpServers: g,
      stopServer: v,
      mcpConnectFetch: j,
      getReadyStatus: E
    }}>
        {children}
      </d.Provider>;
  },
  x: () => (0, React.useContext)(d)
};
export { McpConnectorProviderApi };
