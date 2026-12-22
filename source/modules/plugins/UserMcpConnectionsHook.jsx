import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
LocalStateApiImport;
const UserMcpConnectionsHook = (value = []) => {
  let [state, setState] = React.useState(value),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    let callback = async () => {
      setState((await getAppStorage().get("TM_useUserMCPConnections")) || []);
      setFlag(true);
    };
    callback();
    window.addEventListener("update-user-mcp-connections", callback);
    return () => {
      window.removeEventListener("update-user-mcp-connections", callback);
    };
  }, []);
  return [
    state,
    React.useCallback(async (callback) => {
      let value2 =
          (await getAppStorage().get("TM_useUserMCPConnections")) || [],
        state2 = typeof callback == "function" ? callback(value2) : callback;
      setState(state2);
      await getAppStorage().set("TM_useUserMCPConnections", state2);
      window.dispatchEvent(new Event("update-user-mcp-connections"));
      window.dispatchEvent(
        new CustomEvent("async-storage-updated", {
          detail: {
            name: "TM_useUserMCPConnections",
          },
        }),
      );
    }, []),
    flag,
    React.useCallback(
      async () => (await getAppStorage().get("TM_useUserMCPConnections")) || [],
      [],
    ),
  ];
};
export { UserMcpConnectionsHook };
