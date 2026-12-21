import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
LocalStateApiImport;
const UserMcpConnectionsHook = (e = []) => {
  let [i, n] = React.useState(e),
    [s, o] = React.useState(false);
  React.useEffect(() => {
    let e = async () => {
      n((await getAppStorage().get("TM_useUserMCPConnections")) || []);
      o(true);
    };
    e();
    window.addEventListener("update-user-mcp-connections", e);
    return () => {
      window.removeEventListener("update-user-mcp-connections", e);
    };
  }, []);
  return [
    i,
    React.useCallback(async (e) => {
      let t = (await getAppStorage().get("TM_useUserMCPConnections")) || [],
        i = "function" == typeof e ? e(t) : e;
      n(i);
      await getAppStorage().set("TM_useUserMCPConnections", i);
      window.dispatchEvent(new Event("update-user-mcp-connections"));
      window.dispatchEvent(
        new CustomEvent("async-storage-updated", {
          detail: {
            name: "TM_useUserMCPConnections",
          },
        }),
      );
    }, []),
    s,
    React.useCallback(
      async () => (await getAppStorage().get("TM_useUserMCPConnections")) || [],
      [],
    ),
  ];
};
export { UserMcpConnectionsHook };
