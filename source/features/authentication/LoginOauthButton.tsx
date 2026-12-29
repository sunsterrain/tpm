import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

export function LoginOauthButton({ connection }: { connection: any }) {
  return (
    <div className="mt-4 text-center mx-auto">
      <ThemedButton
        icon={
          connection.iconURL ? (
            <img
              className="h-5 w-5 rounded-full overflow-hidden"
              src={connection.iconURL}
              alt={connection.name}
            />
          ) : null
        }
        data-element-id="login-oauth-button"
        data-element-key={connection.id}
        className="w-full !text-sm !h-11"
        theme="outline"
        onClick={() => {
          window.localStorage.setItem("returnURL", window.location.href);
          const redirectURL = `/api/hosted/oauth/redirect-login?connection=${connection.id}`;
          window.location.href = redirectURL;
        }}
      >
        <Trans
          id="Sign in with {0}"
          values={{
            0: connection.name,
          }}
        />
      </ThemedButton>
    </div>
  );
}
