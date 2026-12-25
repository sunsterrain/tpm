import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { getOAuthStorageKey } from "../ModelResponse.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { RedBlock } from "../components/common/RedBlock.jsx";
export function OauthCallbackDialog() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState(null);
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
        setState(
          i18n._({
            id: "3bFjpl" /* Failed to save authentication data */,
          }),
        );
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
      <Column align="center" justify="center" gap="2" padding="4">
        <Stack textAlign="center">
          {state ? (
            <Stack textSize="xl" weight="semibold">
              <Trans id="htuqBH" /* Authentication failed */ />
            </Stack>
          ) : (
            <Stack textSize="xl" weight="semibold">
              <Trans id="EswTGJ" /* Authentication successful */ />
            </Stack>
          )}
          <Stack my="2">
            <Trans id="acFGPW" /* You can now close this window. */ />
          </Stack>
          <ActionButton
            data-element-id="oauth-callback-close-button"
            onClick={() => {
              window.close();
            }}
            gap="2"
            padding="compact"
          >
            <span>
              <Trans id="aRI3Om" /* Close Window */ />
            </span>
          </ActionButton>
        </Stack>
        {state ? <RedBlock>{state}</RedBlock> : null}
      </Column>
    </AppDialog>
  );
}
