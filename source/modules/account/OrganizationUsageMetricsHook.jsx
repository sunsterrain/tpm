import { captureException } from "@sentry/browser";
import { HostedUserProvider_y } from "./HostedUserProvider.jsx";
const OrganizationUsageMetricsHook_f = () => {
  let {
    user
  } = HostedUserProvider_y();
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
      console.error("Error on tracking usage", error), captureException(error);
    }
  };
};
export { OrganizationUsageMetricsHook_f };
