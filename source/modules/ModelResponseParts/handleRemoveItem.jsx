import { getOAuthStorageKey } from "../ModelResponse.jsx";
export const handleRemoveItem = async (
  url,
  { pollInterval = 500, timeout = 3e5 } = {},
) => {
  let queryState;
  try {
    queryState = new URL(url).searchParams.get("state");
    if (!queryState) throw Error("State parameter not found in authURL");
  } catch (error) {
    throw Error(`Invalid authURL: ${error.message}`);
  }
  const oAuthStorageKey = getOAuthStorageKey(queryState);
  localStorage.removeItem(oAuthStorageKey);
  if (
    !window.open(
      url,
      "oauth_popup",
      `width=800,height=800,left=${window.screen.width / 2 - 400},top=${window.screen.height / 2 - 300}`,
    )
  )
    throw Error("Popup blocked. Please allow popups for this site.");
  const now = Date.now();
  return new Promise((resolve, reject) => {
    const setIntervalResult = setInterval(() => {
      if (Date.now() - now > timeout) {
        clearInterval(setIntervalResult);
        localStorage.removeItem(oAuthStorageKey);
        reject(Error("OAuth flow timed out"));
        return;
      }
      const storedValue = localStorage.getItem(oAuthStorageKey);
      if (storedValue) {
        try {
          const parsed = JSON.parse(storedValue);
          clearInterval(setIntervalResult);
          localStorage.removeItem(oAuthStorageKey);
          resolve(parsed);
        } catch (error) {
          clearInterval(setIntervalResult);
          localStorage.removeItem(oAuthStorageKey);
          reject(Error(`Failed to parse callback data: ${error.message}`));
        }
      }
    }, pollInterval);
  });
};
