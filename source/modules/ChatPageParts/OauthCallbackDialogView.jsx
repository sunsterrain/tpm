import * as NextRouter from "next/router";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { getOAuthStorageKey } from "../ModelResponse.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PrimaryButtonSmall } from "../components/buttons/PrimaryButtons.jsx";
export function OauthCallbackDialogView() {
  let value = (0, NextRouter.useRouter)(),
    [isOpen, setIsOpen] = React.useState(false),
    [state, setState] = React.useState(null),
    query = value.query;
  React.useEffect(() => {
    if (query.state)
      try {
        let value2 = {
            ...query,
            timestamp: Date.now(),
          },
          oAuthStorageKey = getOAuthStorageKey(query.state);
        localStorage.setItem(oAuthStorageKey, JSON.stringify(value2));
        setIsOpen(true);
      } catch (error) {
        console.error("Failed to save OAuth callback params", error);
        setState(
          i18n._({
            id: "3bFjpl",
          }),
        );
        setIsOpen(true);
      }
  }, [query]);
  return (
    <AppDialog
      data-element-id="oauth-callback-dialog"
      open={isOpen}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <div className="p-4 flex items-center justify-center flex-col gap-2">
        <div className="text-center">
          {state ? (
            <div className="text-xl font-semibold">
              <Trans id="htuqBH" />
            </div>
          ) : (
            <div className="text-xl font-semibold">
              <Trans id="EswTGJ" />
            </div>
          )}
          <div className="my-2">
            <Trans id="acFGPW" />
          </div>
          <PrimaryButtonSmall
            data-element-id="oauth-callback-close-button"
            onClick={() => {
              window.close();
            }}
          >
            <span>
              <Trans id="aRI3Om" />
            </span>
          </PrimaryButtonSmall>
        </div>
        {state ? <div className="text-red-500">{state}</div> : null}
      </div>
    </AppDialog>
  );
}
