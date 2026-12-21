import { getOAuthStorageKey } from "../ModelResponse.jsx";
export const initiateOAuthAndWaitForCallback = async (
  o,
  { pollInterval = 500, timeout = 3e5 } = {},
) => {
  let u;
  try {
    if (!(u = new URL(o).searchParams.get("state")))
      throw Error("State parameter not found in authURL");
  } catch (error2) {
    throw Error(`Invalid authURL: ${error2.message}`);
  }
  let c = getOAuthStorageKey(u);
  localStorage.removeItem(c);
  if (
    !window.open(
      o,
      "oauth_popup",
      `width=800,height=800,left=${window.screen.width / 2 - 400},top=${window.screen.height / 2 - 300}`,
    )
  )
    throw Error("Popup blocked. Please allow popups for this site.");
  let d = Date.now();
  return new Promise((o, u) => {
    let p = setInterval(() => {
      if (Date.now() - d > timeout) {
        clearInterval(p);
        localStorage.removeItem(c);
        u(Error("OAuth flow timed out"));
        return;
      }
      let s = localStorage.getItem(c);
      if (s)
        try {
          let l = JSON.parse(s);
          clearInterval(p);
          localStorage.removeItem(c);
          o(l);
        } catch (error2) {
          clearInterval(p);
          localStorage.removeItem(c);
          u(Error(`Failed to parse callback data: ${error2.message}`));
        }
    }, pollInterval);
  });
};
