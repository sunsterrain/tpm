import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./HostedUserProvider.jsx";
let OrganizationUsageMetricsHookApi;
var SentryBrowser = SentryBrowserImport,
  HostedUserProviderApi = HostedUserProviderApiImport;
OrganizationUsageMetricsHookApi = {
  f: () => {
    let {
      user
    } = (0, HostedUserProviderApi.y)();
    return async ({
      characterID,
      promptID
    }) => {
      if (user && (characterID || promptID)) try {
        await fetch("/api/hosted-users/org-metrics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            characterID,
            promptID
          })
        });
      } catch (error) {
        console.error("Error on tracking usage", error), SentryBrowser.y(error);
      }
    };
  }
};
export { OrganizationUsageMetricsHookApi };
