import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { getOAuthStorageKey } from "../chat/generation/ModelResponse.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";

export function OauthCallbackDialog() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const query = router.query;
  useEffect(() => {
    if (query.state) {
      try {
        const callbackPayload = {
          ...query,
          timestamp: Date.now(),
        };
        const oAuthStorageKey = getOAuthStorageKey(query.state);
        localStorage.setItem(oAuthStorageKey, JSON.stringify(callbackPayload));
        setIsOpen(true);
      } catch (error) {
        console.error("Failed to save OAuth callback params", error);
        setErrorMessage(i18n._("Failed to save authentication data"));
        setIsOpen(true);
      }
    }
  }, [query]);
  return (
    <AppDialog
      data-element-id="oauth-callback-dialog"
      open={isOpen}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <div className="flex flex-col items-center justify-center gap-2 p-4">
        <div className="text-center">
          {errorMessage ? (
            <div className="text-xl font-semibold">
              <Trans id="Authentication failed" />
            </div>
          ) : (
            <div className="text-xl font-semibold">
              <Trans id="Authentication successful" />
            </div>
          )}
          <div className="my-2">
            <Trans id="You can now close this window." />
          </div>
          <ActionButton
            data-element-id="oauth-callback-close-button"
            onClick={() => {
              window.close();
            }}
            className="gap-2"
            padding="compact"
          >
            <span>
              <Trans id="Close Window" />
            </span>
          </ActionButton>
        </div>
        {errorMessage ? <div className="text-red-500">{errorMessage}</div> : null}
      </div>
    </AppDialog>
  );
}
