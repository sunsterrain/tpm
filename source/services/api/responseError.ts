import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import type { I18n } from "@lingui/core";

/**
 * Returns the message to show for a failed cloud response, or `null` when it succeeded.
 * The server's own message is used when it has one; `translate: false` shows it as sent.
 */
export async function getResponseError({
  i18n,
  response,
  translate = true,
}: {
  i18n: I18n;
  response: Response;
  translate?: boolean;
}): Promise<string | null> {
  if (response.ok) return null;
  const fallbackMessage = i18n._(somethingWentWrongMessage as any);
  if (response.status < 400) return fallbackMessage;
  const { userMessage } = await response.json();
  return (
    (translate ? handleI18nMessage({ i18n, message: userMessage }) : userMessage) || fallbackMessage
  );
}
