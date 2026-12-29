import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.ts";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import { getResponseError } from "../../../services/api/responseError.ts";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";

/** Posts one subscription action, keeping the caller's busy flag and error message up to date. */
export async function runSubscriptionRequest({
  i18n,
  action,
  body,
  setIsRunning,
  setErrorMessage,
  onSuccess,
}: {
  i18n: I18n;
  action: string;
  body: any;
  setIsRunning: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  onSuccess: (response: Response) => void;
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
    setErrorMessage(i18n._(somethingWentWrongMessage as any));
    console.error(error);
  }
  setIsRunning(false);
}
