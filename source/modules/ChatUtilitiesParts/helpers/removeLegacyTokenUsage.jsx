import { getLocalStorage } from "../../Storage.jsx";
export const removeLegacyTokenUsage = async () => {
  getLocalStorage().removeItem("TM_useTokenUsage");
};
