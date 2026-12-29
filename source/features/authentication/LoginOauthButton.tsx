import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

export function LoginOauthButton({ connection }: { connection: any }) {
  return (
    <Stack mt="4" textAlign="center" mx="auto">
      <ThemedButton
        icon={
          connection.iconURL ? (
            <Box
              as="img"
              box="5"
              rounded="full"
              overflow="hidden"
              src={connection.iconURL}
              alt={connection.name}
            />
          ) : null
        }
        data-element-id="login-oauth-button"
        data-element-key={connection.id}
        fullWidth
        text="sm"
        height="11"
        theme="outline"
        onClick={() => {
          window.localStorage.setItem("returnURL", window.location.href);
          const redirectURL = `/api/hosted/oauth/redirect-login?connection=${connection.id}`;
          window.location.href = redirectURL;
        }}
      >
        <Trans
          id="e_ToF5"
          /* Sign in with {0} */ values={{
            0: connection.name,
          }}
        />
      </ThemedButton>
    </Stack>
  );
}
