import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
let UserCharactersHookApi;
var React = ReactImport;
LocalStateApiImport;
var StorageApi = StorageApiImport;
UserCharactersHookApi = {
  f: (e = []) => {
    let [r, a] = (0, React.useState)(e);
    return (0, React.useEffect)(() => {
      let e = async () => {
        a((await (0, StorageApi.T)().get("TM_useUserCharacters")) || []);
      };
      return e(), window.addEventListener("update-user-characters", e), () => {
        window.removeEventListener("update-user-characters", e);
      };
    }, []), [r, (0, React.useCallback)(async e => {
      let t = (await (0, StorageApi.T)().get("TM_useUserCharacters")) || [],
        r = "function" == typeof e ? e(t) : e;
      a(r), await (0, StorageApi.T)().set("TM_useUserCharacters", r);
      {
        let e = new Event("update-user-characters");
        window.dispatchEvent(e);
      }
    }, [])];
  }
};
export { UserCharactersHookApi };
