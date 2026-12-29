import { Button } from "../../../shared/ui/Button.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { TermLabel } from "../ui/TermLabel.tsx";
import { TermValue } from "../ui/TermValue.tsx";
import { SecuritySettingRow } from "../ui/SecuritySettingRow.tsx";
import { UserSecurityAddAuthenticatorTextLink } from "../AccountSecuritySectionContentElements.tsx";
import { useLingui } from "@lingui/react";
import type { MouseEventHandler } from "react";

interface AuthenticatorRowProps {
  hasAuthenticator: boolean;
  addedDate: string | null;
  hasOnlyPasskeys: boolean;
  hasPasskeys: boolean;
  onAdd: MouseEventHandler<HTMLButtonElement>;
  onRemove: MouseEventHandler<HTMLButtonElement>;
}

/** The authenticator app in the list of two-factor methods. */
export function AuthenticatorRow({
  hasAuthenticator,
  addedDate,
  hasOnlyPasskeys,
  hasPasskeys,
  onAdd,
  onRemove,
}: AuthenticatorRowProps) {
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
            <Text as="p" data-element-id="user-security-backup-note" breakWords>
              <Trans
                id="riZcoL" /* Not set up. Add one to log in where your passkeys don't work, such as the desktop app. */
              />
            </Text>
          ) : null}
        </TermValue>
      </Stack>
      {hasAuthenticator && hasPasskeys ? (
        <Button
          type="button"
          data-element-id="user-security-remove-authenticator-button"
          aria-label={translate({
            id: "OH33zi" /* Remove authenticator app */,
          })}
          variant="dangerLink"
          noShrink
          py="2.5"
          my="-2.5"
          alignSelf="start"
          alignSelfSm="center"
          onClick={onRemove}
        >
          <Trans id="t_YqKh" /* Remove */ />
        </Button>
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
