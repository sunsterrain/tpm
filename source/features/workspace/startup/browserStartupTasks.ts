import { isInIframe } from "../../../shared/utils/browser.ts";
import SharedEnvironment from "../../../services/api/SharedEnvironment.ts";

/** Load the extensions the user added, unless the app was opened in safe mode. */
export function loadExtensions(extensionURLs: string[]) {
  if (new URLSearchParams(window.location.search).get("safe_mode")) {
    console.log("Safe mode enabled. Skip loading extensions.");
  } else {
    if (extensionURLs?.length) {
      extensionURLs.forEach((extensionURL: string) => {
        const scriptElement = document.createElement("script");
        scriptElement.src = extensionURL;
        scriptElement.async = true;
        scriptElement.setAttribute("type", "text/javascript");
        console.debug("Loading extension", extensionURL);
        document.body.appendChild(scriptElement);
      });
    }
  }
}

/** Find out whether the browser blocks cookies while the app runs inside another website. */
export function detectBlockedThirdPartyCookies(setAreCookiesBlocked: (value: boolean) => void) {
  if (!isInIframe()) return;
  if (typeof window.document.hasStorageAccess == "function")
    window.document.hasStorageAccess().then(
      (hasAccess) => setAreCookiesBlocked(!hasAccess),
      () => setAreCookiesBlocked(true),
    );
  else {
    try {
      document.cookie = "testcookie=1";
      const areCookiesEnabled = document.cookie.includes("testcookie=1");
      document.cookie = "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      setAreCookiesBlocked(!areCookiesEnabled);
    } catch {
      setAreCookiesBlocked(true);
    }
  }
}

export function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    console.log("Service worker not supported");
  } else {
    window.navigator.serviceWorker
      .register("/sw.js", {
        scope: ".",
      })
      .then(
        (result) => {
          console.log("Service Worker registration successful with scope: ", result.scope);
        },
        (error) => {
          console.log("Service Worker registration failed: ", error);
        },
      );
  }
}

/** Whether the page is opened over plain http on a host that isn't the user's own computer. */
export const isInsecurePage = () =>
  window.location.protocol === "http:" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME;
