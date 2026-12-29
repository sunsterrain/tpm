import { Text } from "../../shared/ui/Text.tsx";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { getOAuthStorageKey } from "../chat/generation/ModelResponse.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function AuthenticationFailedColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="2" padding="4" {...props} />;
}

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
        setErrorMessage(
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
      <AuthenticationFailedColumn>
        <Stack textAlign="center">
          {errorMessage ? (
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
        {errorMessage ? (
          <Text as="div" tone="error">
            {errorMessage}
          </Text>
        ) : null}
      </AuthenticationFailedColumn>
    </AppDialog>
  );
}
