import { captureException } from "@sentry/browser";
import { useHostedUser } from "./HostedUserProvider.jsx";
const OrganizationUsageMetricsHook = () => {
  let { user } = useHostedUser();
  return async ({ characterID, promptID }) => {
    if (user && (characterID || promptID))
      try {
        await fetch("/api/hosted-users/org-metrics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            characterID,
            promptID,
          }),
        });
      } catch (error) {
        console.error("Error on tracking usage", error);
        captureException(error);
      }
  };
};
export { OrganizationUsageMetricsHook };
