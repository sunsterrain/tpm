import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { DANGER_LINK_CLASS } from "../../../shared/ui/AccountFormStyles.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { TermLabel } from "../ui/TermLabel.jsx";
import { TermValue } from "../ui/TermValue.jsx";
import { SecuritySettingRow } from "../ui/SecuritySettingRow.jsx";
import { UserSecurityAddAuthenticatorTextLink } from "../AccountSecuritySectionContentElements.jsx";
import { useLingui } from "@lingui/react";

/** The authenticator app in the list of two-factor methods. */
export function AuthenticatorRow({
  hasAuthenticator,
  addedDate,
  hasOnlyPasskeys,
  hasPasskeys,
  onAdd,
  onRemove,
}) {
  const { _: translate } = useLingui();
  return (
    <SecuritySettingRow data-element-id="user-security-authenticator-row" pb="3">
      <Stack minZero grow>
        <TermLabel>
          <Trans id="H7qgYQ" /* Authenticator app */ />
        </TermLabel>
        <TermValue>
          {hasAuthenticator && addedDate ? (
            <Trans
              id="-4lEiN"
              /* Added {addedDate} */ values={{
                addedDate,
              }}
            />
          ) : null}
          {hasOnlyPasskeys ? (
            <p data-element-id="user-security-backup-note" className="break-words">
              <Trans
                id="riZcoL" /* Not set up. Add one to log in where your passkeys don't work, such as the desktop app. */
              />
            </p>
          ) : null}
        </TermValue>
      </Stack>
      {hasAuthenticator && hasPasskeys ? (
        <button
          type="button"
          data-element-id="user-security-remove-authenticator-button"
          aria-label={translate({
            id: "OH33zi" /* Remove authenticator app */,
          })}
          className={joinClassNames(
            DANGER_LINK_CLASS,
            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
          )}
          onClick={onRemove}
        >
          <Trans id="t_YqKh" /* Remove */ />
        </button>
      ) : null}
      {hasAuthenticator ? null : (
        <UserSecurityAddAuthenticatorTextLink
          type="button"
          data-element-id="user-security-add-authenticator-button"
          onClick={onAdd}
        >
          <Trans id="ULm7Fz" /* Add an authenticator app */ />
        </UserSecurityAddAuthenticatorTextLink>
      )}
    </SecuritySettingRow>
  );
}
