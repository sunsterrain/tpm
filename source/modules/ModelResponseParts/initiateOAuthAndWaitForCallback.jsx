import { getOAuthStorageKey } from "../ModelResponse.jsx";
export const initiateOAuthAndWaitForCallback = async (
  url,
  { pollInterval = 500, timeout = 3e5 } = {},
) => {
  let value;
  try {
    if (!(value = new URL(url).searchParams.get("state")))
      throw Error("State parameter not found in authURL");
  } catch (error2) {
    throw Error(`Invalid authURL: ${error2.message}`);
  }
  let oAuthStorageKey = getOAuthStorageKey(value);
  localStorage.removeItem(oAuthStorageKey);
  if (
    !window.open(
      url,
      "oauth_popup",
      `width=800,height=800,left=${window.screen.width / 2 - 400},top=${window.screen.height / 2 - 300}`,
    )
  )
    throw Error("Popup blocked. Please allow popups for this site.");
  let now = Date.now();
  return new Promise((resolve, reject) => {
    let setIntervalResult = setInterval(() => {
      if (Date.now() - now > timeout) {
        clearInterval(setIntervalResult);
        localStorage.removeItem(oAuthStorageKey);
        reject(Error("OAuth flow timed out"));
        return;
      }
      let storedValue = localStorage.getItem(oAuthStorageKey);
      if (storedValue)
        try {
          let parsed = JSON.parse(storedValue);
          clearInterval(setIntervalResult);
          localStorage.removeItem(oAuthStorageKey);
          resolve(parsed);
        } catch (error2) {
          clearInterval(setIntervalResult);
          localStorage.removeItem(oAuthStorageKey);
          reject(Error(`Failed to parse callback data: ${error2.message}`));
        }
    }, pollInterval);
  });
};
