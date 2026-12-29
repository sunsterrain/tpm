import { TextLinkButton } from "../../../shared/ui/TextLinkButton.tsx";
import { Button } from "../../../shared/ui/Button.tsx";

import { Trans, useLingui } from "@lingui/react";

import { TermLabel } from "../ui/TermLabel.tsx";
import { TermValue } from "../ui/TermValue.tsx";
import { SecuritySettingRow } from "../ui/SecuritySettingRow.tsx";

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
    <SecuritySettingRow data-element-id="user-security-authenticator-row" className="pb-3">
      <div className="min-w-0 flex-1">
        <TermLabel>
          <Trans id="Authenticator app" />
        </TermLabel>
        <TermValue>
          {hasAuthenticator && addedDate ? (
            <Trans
              id="Added {addedDate}"
              values={{
                addedDate,
              }}
            />
          ) : null}
          {hasOnlyPasskeys ? (
            <p data-element-id="user-security-backup-note" className="break-words">
              <Trans id="Not set up. Add one to log in where your passkeys don't work, such as the desktop app." />
            </p>
          ) : null}
        </TermValue>
      </div>
      {hasAuthenticator && hasPasskeys ? (
        <Button
          type="button"
          data-element-id="user-security-remove-authenticator-button"
          aria-label={translate("Remove authenticator app")}
          variant="dangerLink"
          className="shrink-0 py-2.5 -my-2.5 self-start sm:self-center"
          onClick={onRemove}
        >
          <Trans id="Remove" />
        </Button>
      ) : null}
      {hasAuthenticator ? null : (
        <TextLinkButton
          className="shrink-0 self-start -my-2.5 py-2.5 sm:self-center"
          type="button"
          data-element-id="user-security-add-authenticator-button"
          onClick={onAdd}
        >
          <Trans id="Add an authenticator app" />
        </TextLinkButton>
      )}
    </SecuritySettingRow>
  );
}
