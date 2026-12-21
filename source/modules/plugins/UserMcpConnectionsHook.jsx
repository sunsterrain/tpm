import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { Storage_T } from "../Storage.jsx";
LocalStateApiImport;
const UserMcpConnectionsHook_f = (e = []) => {
  let [i, n] = React.useState(e),
    [s, o] = React.useState(false);
  return React.useEffect(() => {
    let e = async () => {
      n((await Storage_T().get("TM_useUserMCPConnections")) || []), o(true);
    };
    return e(), window.addEventListener("update-user-mcp-connections", e), () => {
      window.removeEventListener("update-user-mcp-connections", e);
    };
  }, []), [i, React.useCallback(async e => {
    let t = (await Storage_T().get("TM_useUserMCPConnections")) || [],
      i = "function" == typeof e ? e(t) : e;
    n(i), await Storage_T().set("TM_useUserMCPConnections", i), window.dispatchEvent(new Event("update-user-mcp-connections")), window.dispatchEvent(new CustomEvent("async-storage-updated", {
      detail: {
        name: "TM_useUserMCPConnections"
      }
    }));
  }, []), s, React.useCallback(async () => (await Storage_T().get("TM_useUserMCPConnections")) || [], [])];
};
export { UserMcpConnectionsHook_f };
