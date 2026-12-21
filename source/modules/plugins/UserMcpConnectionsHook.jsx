import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
let UserMcpConnectionsHookApi;
var React = ReactImport;
LocalStateApiImport;
var StorageApi = StorageApiImport;
UserMcpConnectionsHookApi = {
  f: (e = []) => {
    let [i, n] = (0, React.useState)(e),
      [s, o] = (0, React.useState)(false);
    return (0, React.useEffect)(() => {
      let e = async () => {
        n((await (0, StorageApi.T)().get("TM_useUserMCPConnections")) || []), o(true);
      };
      return e(), window.addEventListener("update-user-mcp-connections", e), () => {
        window.removeEventListener("update-user-mcp-connections", e);
      };
    }, []), [i, (0, React.useCallback)(async e => {
      let t = (await (0, StorageApi.T)().get("TM_useUserMCPConnections")) || [],
        i = "function" == typeof e ? e(t) : e;
      n(i), await (0, StorageApi.T)().set("TM_useUserMCPConnections", i), window.dispatchEvent(new Event("update-user-mcp-connections")), window.dispatchEvent(new CustomEvent("async-storage-updated", {
        detail: {
          name: "TM_useUserMCPConnections"
        }
      }));
    }, []), s, (0, React.useCallback)(async () => (await (0, StorageApi.T)().get("TM_useUserMCPConnections")) || [], [])];
  }
};
export { UserMcpConnectionsHookApi };
