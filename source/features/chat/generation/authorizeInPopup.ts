import { getOAuthStorageKey } from "./ModelResponse.ts";

export const authorizeInPopup = async (
  url: string,
  { pollInterval = 500, timeout = 300_000 }: { pollInterval?: number; timeout?: number } = {},
) => {
  let queryState;
  try {
    queryState = new URL(url).searchParams.get("state");
    if (!queryState) throw Error("State parameter not found in authURL");
  } catch (error: any) {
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
  return new Promise<any>((resolve, reject) => {
    const intervalID = setInterval(() => {
      if (Date.now() - now > timeout) {
        clearInterval(intervalID);
        localStorage.removeItem(oAuthStorageKey);
        reject(Error("OAuth flow timed out"));
        return;
      }
      const storedValue = localStorage.getItem(oAuthStorageKey);
      if (storedValue) {
        try {
          const parsed = JSON.parse(storedValue);
          clearInterval(intervalID);
          localStorage.removeItem(oAuthStorageKey);
          resolve(parsed);
        } catch (error: any) {
          clearInterval(intervalID);
          localStorage.removeItem(oAuthStorageKey);
          reject(Error(`Failed to parse callback data: ${error.message}`));
        }
      }
    }, pollInterval);
  });
};
