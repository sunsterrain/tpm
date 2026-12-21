import * as NextRouter from "next/router";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { getOAuthStorageKey } from "../ModelResponse.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        padding="4"
      >
        <Stack textAlign="center">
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
          <Button
            data-element-id="oauth-callback-close-button"
            onClick={() => {
              window.close();
            }}
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
          >
            <span>
              <Trans id="aRI3Om" />
            </span>
          </Button>
        </Stack>
        {state ? <div className="text-red-500">{state}</div> : null}
      </Stack>
    </AppDialog>
  );
}
