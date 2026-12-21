import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { i18n } from "@lingui/core";
import { McpConnectorClient } from "./McpConnectorClient.jsx";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { v5 } from "uuid";
import { tryParseJson } from "../ChatUtilities.jsx";
let d = (0, React.createContext)(),
  useSavedMCPConnectorDetails = LocalState("useSavedMCPConnectorDetails"),
  useSavedMCPServersJSON = LocalState("useSavedMCPServersJSON");
class McpConnectorClientNotInitializedError extends Error {
  constructor(e) {
    super(e);
    this.name = "MCPConnectorClientNotInitializedError";
  }
}
function McpConnectorProvider({ children }) {
  let [savedMCPConnectorDetails, setSavedMCPConnectorDetails] =
      useSavedMCPConnectorDetails(),
    [savedMCPServersJSON, setSavedMCPServersJSON] = useSavedMCPServersJSON(""),
    [g, y] = React.useState([]);
  MountEffectHook(() => {
    _();
  });
  let x = React.useCallback(
      () =>
        savedMCPConnectorDetails
          ? new McpConnectorClient({
              url: savedMCPConnectorDetails.url,
              authToken: savedMCPConnectorDetails.token,
            })
          : null,
      [savedMCPConnectorDetails],
    ),
    b = async (e) => {
      if (e || savedMCPServersJSON)
        return await x().startServers(JSON.parse(e || savedMCPServersJSON));
    },
    w = React.useCallback(async () => await x().getServers(), [x]),
    v = React.useCallback(async (e) => await x().stopServer(e), [x]),
    j = React.useCallback(
      async (e, t) => {
        let a = x();
        if (!a)
          throw new McpConnectorClientNotInitializedError(
            i18n._({
              id: "X6Z49I",
            }),
          );
        return await a.fetch(e, t);
      },
      [x],
    ),
    k = async ({ serverID, name, params } = {}) =>
      await x().callTool({
        serverID,
        name,
        params,
      }),
    N = async (e) =>
      await x().getTools({
        serverID: e,
      }),
    _ = React.useCallback(async () => {
      if (!savedMCPConnectorDetails) return [];
      y(await w());
    }, [w, savedMCPConnectorDetails]),
    E = React.useCallback(async () => await x()?.ping(), [x]),
    A = React.useMemo(
      () => tryParseJson(savedMCPServersJSON)?.mcpServers || {},
      [savedMCPServersJSON],
    ),
    S = React.useMemo(
      () =>
        Object.keys(A)
          .sort()
          .map((e) => {
            let t = v5(e, "c06bebc2-234b-4987-9abc-914d9a042cbb"),
              r = {
                implementationType: "mcp",
                outputType: "respond_to_ai",
                mcpDetails: {
                  staticServerID: e,
                  generated: true,
                  connector: savedMCPConnectorDetails
                    ? {
                        url: savedMCPConnectorDetails.url,
                        authToken: savedMCPConnectorDetails.token,
                      }
                    : null,
                  serverConfig: A[e],
                },
              };
            return {
              id: t,
              uuid: t,
              title: e,
              pluginFunctions: [
                {
                  id: "LEGACY_DEFAULT_FUNCTION",
                  name: e,
                  ...r,
                },
              ],
              pluginType: "PLUGIN_TYPE_MCP",
              ...r,
            };
          }),
      [A, savedMCPConnectorDetails],
    );
  return (
    <d.Provider
      value={{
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
        getReadyStatus: E,
      }}
    >
      {children}
    </d.Provider>
  );
}
const useMcpConnector = () => React.useContext(d);
export {
  McpConnectorProvider,
  useMcpConnector,
  McpConnectorClientNotInitializedError,
};
