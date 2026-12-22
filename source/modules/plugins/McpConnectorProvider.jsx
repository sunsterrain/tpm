import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { i18n } from "@lingui/core";
import { McpConnectorClient } from "./McpConnectorClient.jsx";
import * as React from "react";
import { createContext } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { v5 } from "uuid";
import { tryParseJson } from "../ChatUtilities.jsx";
let value = createContext(),
  useSavedMCPConnectorDetails = createPersistedState(
    "useSavedMCPConnectorDetails",
  ),
  useSavedMCPServersJSON = createPersistedState("useSavedMCPServersJSON");
class McpConnectorClientNotInitializedError extends Error {
  constructor(value2) {
    super(value2);
    this.name = "MCPConnectorClientNotInitializedError";
  }
}
function McpConnectorProvider({ children }) {
  let [savedMCPConnectorDetails, setSavedMCPConnectorDetails] =
      useSavedMCPConnectorDetails(),
    [savedMCPServersJSON, setSavedMCPServersJSON] = useSavedMCPServersJSON(""),
    [items, setItems] = React.useState([]);
  useMountEffect(() => {
    _();
  });
  let callback = React.useCallback(
      () =>
        savedMCPConnectorDetails
          ? new McpConnectorClient({
              url: savedMCPConnectorDetails.url,
              authToken: savedMCPConnectorDetails.token,
            })
          : null,
      [savedMCPConnectorDetails],
    ),
    helper = async (value2) => {
      if (value2 || savedMCPServersJSON)
        return await callback().startServers(
          JSON.parse(value2 || savedMCPServersJSON),
        );
    },
    callback2 = React.useCallback(
      async () => await callback().getServers(),
      [callback],
    ),
    value3 = React.useCallback(
      async (value2) => await callback().stopServer(value2),
      [callback],
    ),
    value4 = React.useCallback(
      async (value2, value5) => {
        let callbackResult = callback();
        if (!callbackResult)
          throw new McpConnectorClientNotInitializedError(
            i18n._({
              id: "X6Z49I",
            }),
          );
        return await callbackResult.fetch(value2, value5);
      },
      [callback],
    ),
    helper2 = async ({ serverID, name, params } = {}) =>
      await callback().callTool({
        serverID,
        name,
        params,
      }),
    helper3 = async (value2) =>
      await callback().getTools({
        serverID: value2,
      }),
    _ = React.useCallback(async () => {
      if (!savedMCPConnectorDetails) return [];
      setItems(await callback2());
    }, [callback2, savedMCPConnectorDetails]),
    value6 = React.useCallback(
      async () => await callback()?.ping(),
      [callback],
    ),
    record = React.useMemo(
      () => tryParseJson(savedMCPServersJSON)?.mcpServers || {},
      [savedMCPServersJSON],
    ),
    value7 = React.useMemo(
      () =>
        Object.keys(record)
          .sort()
          .map((item) => {
            let value2 = v5(item, "c06bebc2-234b-4987-9abc-914d9a042cbb"),
              options = {
                implementationType: "mcp",
                outputType: "respond_to_ai",
                mcpDetails: {
                  staticServerID: item,
                  generated: true,
                  connector: savedMCPConnectorDetails
                    ? {
                        url: savedMCPConnectorDetails.url,
                        authToken: savedMCPConnectorDetails.token,
                      }
                    : null,
                  serverConfig: record[item],
                },
              };
            return {
              id: value2,
              uuid: value2,
              title: item,
              pluginFunctions: [
                {
                  id: "LEGACY_DEFAULT_FUNCTION",
                  name: item,
                  ...options,
                },
              ],
              pluginType: "PLUGIN_TYPE_MCP",
              ...options,
            };
          }),
      [record, savedMCPConnectorDetails],
    );
  return (
    <value.Provider
      value={{
        savedMCPConnectorDetails,
        setSavedMCPConnectorDetails,
        mcpAsPlugins: value7,
        savedMCPConnectorDetails,
        callMCPTool: helper2,
        getToolsByServer: helper3,
        savedMCPServersJSON,
        setSavedMCPServersJSON,
        startServers: helper,
        loadServers: _,
        mcpServers: items,
        stopServer: value3,
        mcpConnectFetch: value4,
        getReadyStatus: value6,
      }}
    >
      {children}
    </value.Provider>
  );
}
const useMcpConnector = () => React.useContext(value);
export {
  McpConnectorProvider,
  useMcpConnector,
  McpConnectorClientNotInitializedError,
};
