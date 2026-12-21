import { getLocalStorage } from "../../Storage.jsx";
export let removeLegacyTokenUsage = async () => {
  getLocalStorage().removeItem("TM_useTokenUsage");
};
