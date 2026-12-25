import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { genericErrorMessage } from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
export function OrgLoginSsoConnectionButton({ hostConfig }) {
  const { _ } = useLingui();
  const [isLoading, setIsLoading] = useState(false);
  const [state, setState] = useState(null);
  const [items, setItems] = useState([]);
  const [isChecked, setIsChecked] = useState(false);
  useEffect(() => {
    loadConnections();
  }, []);
  const loadConnections = async () => {
    setIsLoading(true);
    setState("");
    try {
      const response = await fetch("/api/hosted/public-sso-connections", {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setState(responseData.userMessage || genericErrorMessage);
        setIsLoading(false);
        return;
      }
      if (!response.ok) {
        setState(genericErrorMessage);
        setIsLoading(false);
        return;
      }
      const responseData = await response.json();
      setItems(responseData.connections);
    } catch (error) {
      setState(genericErrorMessage);
      console.error(error);
    }
    setIsLoading(false);
  };
  return (
    <div>
      <Box mx="auto" maxWidth="3xl">
        {isLoading ? (
          <Stack layout="row" align="center" justify="center" padding="4">
            <LoadingSpinner />
          </Stack>
        ) : (
          <Stack my="4" space="4">
            <Stack textSize="sm" weight="semibold">
              <Trans id="AYyOBa" /* Select an identity provider */ />
            </Stack>
            {items?.length > 0 ? (
              <Stack maxWidth="md" mx="auto" space="4">
                {items.map((item) => (
                  <ThemedButton
                    data-element-id="org-login-sso-connection-button"
                    data-element-key={item.clientID}
                    as="a"
                    fullWidth
                    text="sm"
                    height="11"
                    theme="outline"
                    href={
                      "/api/hosted/sso-login?clientID=" +
                      item.clientID +
                      "&redirect_uri=" +
                      encodeURIComponent(window.location.pathname) +
                      (isChecked ? "&relogin=true" : "")
                    }
                    onClick={(event) => {
                      event.target.innerText = _({
                        id: "Z3FXyt" /* Loading... */,
                      });
                    }}
                    key={item.clientID}
                  >
                    {item.name}
                  </ThemedButton>
                ))}
                <CenteredRow my="2" gap="1.5">
                  <LabeledCheckbox
                    data-element-id="org-login-force-relogin-checkbox"
                    checked={isChecked}
                    onChange={(event) => setIsChecked(event.target.checked)}
                    label={_({
                      id: "WsEnIq" /* Force show login page */,
                    })}
                    labelClassName="text-sm"
                    containerClassName="cursor-pointer"
                  />
                  <Button
                    data-element-id="org-login-force-relogin-help-button"
                    type="button"
                    aria-label={_({
                      id: "SIJ3KY" /* About forcing the login page */,
                    })}
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "Aq7VYs" /* SSO remembers your login. Turn this on to switch to a different account. */,
                    })}
                    data-tooltip-place="top"
                    tone="faint"
                    noShrink
                    className="hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    <InfoCircleIcon className="h-4 w-4" />
                  </Button>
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
        {state ? (
          <Box textAlign="center" tone="error">
            {state}
          </Box>
        ) : null}
      </Box>
    </div>
  );
}
