import { tooltip } from "../../shared/ui/tooltip.ts";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { genericErrorMessage } from "../../shared/constants/genericErrorMessage.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { HostConfig } from "../../shared/types";

function SsoLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" padding="4" {...props} />;
}

function OrgLoginForceReloginHelpButton(props: ButtonProps) {
  return (
    <Button
      tone="faint"
      noShrink
      className="hover:text-slate-600 dark:hover:text-slate-300"
      {...props}
    />
  );
}

export function SsoConnectionList({ hostConfig }: { hostConfig: HostConfig }) {
  const { _ } = useLingui();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [connections, setConnections] = useState<any>([]);
  const [forcesRelogin, setForcesRelogin] = useState(false);
  useEffect(() => {
    loadConnections();
  }, []);
  const loadConnections = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/hosted/public-sso-connections", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(responseData.userMessage || genericErrorMessage);
        setIsLoading(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(genericErrorMessage);
        setIsLoading(false);
        return;
      }
      const responseData = await response.json();
      setConnections(responseData.connections);
    } catch (error) {
      setErrorMessage(genericErrorMessage);
      console.error(error);
    }
    setIsLoading(false);
  };
  return (
    <div>
      <Box mx="auto" maxWidth="3xl">
        {isLoading ? (
          <SsoLoadingRow>
            <LoadingSpinner />
          </SsoLoadingRow>
        ) : (
          <Stack my="4" space="4">
            <Stack textSize="sm" weight="semibold">
              <Trans id="AYyOBa" /* Select an identity provider */ />
            </Stack>
            {connections?.length > 0 ? (
              <Stack maxWidth="md" mx="auto" space="4">
                {connections.map((connection: any) => (
                  <ThemedButton
                    data-element-id="org-login-sso-connection-button"
                    data-element-key={connection.clientID}
                    as="a"
                    fullWidth
                    text="sm"
                    height="11"
                    theme="outline"
                    href={
                      "/api/hosted/sso-login?clientID=" +
                      connection.clientID +
                      "&redirect_uri=" +
                      encodeURIComponent(window.location.pathname) +
                      (forcesRelogin ? "&relogin=true" : "")
                    }
                    onClick={(event: any) => {
                      event.target.innerText = _({
                        id: "Z3FXyt" /* Loading... */,
                      });
                    }}
                    key={connection.clientID}
                  >
                    {connection.name}
                  </ThemedButton>
                ))}
                <CenteredRow my="2" gap="1.5">
                  <LabeledCheckbox
                    data-element-id="org-login-force-relogin-checkbox"
                    checked={forcesRelogin}
                    onChange={(event) => setForcesRelogin(event.target.checked)}
                    label={_({
                      id: "WsEnIq" /* Force show login page */,
                    })}
                    labelClassName="text-sm"
                    containerClassName="cursor-pointer"
                  />
                  <OrgLoginForceReloginHelpButton
                    data-element-id="org-login-force-relogin-help-button"
                    type="button"
                    aria-label={_({
                      id: "SIJ3KY" /* About forcing the login page */,
                    })}
                    {...tooltip(
                      _({
                        id: "Aq7VYs" /* SSO remembers your login. Turn this on to switch to a different account. */,
                      }),
                      { place: "top" },
                    )}
                  >
                    <InfoCircleIcon size="4" />
                  </OrgLoginForceReloginHelpButton>
                </CenteredRow>
              </Stack>
            ) : (
              <Box tone="body" textSize="sm" mt="2">
                <Trans
                  id="ksNPZj" /* This instance does't have any SSO connections yet. If you are an admin, you can add a new... */
                />
              </Box>
            )}
          </Stack>
        )}
        {errorMessage ? (
          <Box textAlign="center" tone="error">
            {errorMessage}
          </Box>
        ) : null}
      </Box>
    </div>
  );
}
