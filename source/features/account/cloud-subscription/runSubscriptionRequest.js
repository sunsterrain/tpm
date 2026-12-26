import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.js";
import { resolveApiOrigin } from "../../../services/api/appUrls.js";
import { getResponseError } from "../../../services/api/responseError.js";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";

/** Posts one subscription action, keeping the caller's busy flag and error message up to date. */
export async function runSubscriptionRequest({
  i18n,
  action,
  body,
  setIsRunning,
  setErrorMessage,
  onSuccess,
}) {
  setIsRunning(true);
  setErrorMessage("");
  try {
    const response = await fetchAsCloudUser(
      `${resolveApiOrigin()}/api/cloud/subscriptions/${action}`,
      { method: "POST", body },
    );
    const responseError = await getResponseError({ i18n, response });
    if (responseError) {
      setErrorMessage(responseError);
    } else {
      await onSuccess(response);
    }
  } catch (error) {
    setErrorMessage(i18n._(somethingWentWrongMessage));
    console.error(error);
  }
  setIsRunning(false);
}
