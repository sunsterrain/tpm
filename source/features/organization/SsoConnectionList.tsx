import { tooltip } from "../../shared/ui/tooltip.ts";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { genericErrorMessage } from "../../shared/constants/genericErrorMessage.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";

import { Button } from "../../shared/ui/Button.tsx";

import type { HostConfig } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

export function SsoConnectionList({ hostConfig }: { hostConfig: HostConfig }) {
  const { _: translate } = useLingui();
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
      <div className="mx-auto max-w-3xl">
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="my-4 space-y-4">
            <div className="text-sm font-semibold">
              <Trans id="Select an identity provider" />
            </div>
            {connections?.length > 0 ? (
              <div className="max-w-md mx-auto space-y-4">
                {connections.map((connection: any) => (
                  <ThemedButton
                    data-element-id="org-login-sso-connection-button"
                    data-element-key={connection.clientID}
                    as="a"
                    className="w-full !text-sm !h-11"
                    theme="outline"
                    href={
                      "/api/hosted/sso-login?clientID=" +
                      connection.clientID +
                      "&redirect_uri=" +
                      encodeURIComponent(window.location.pathname) +
                      (forcesRelogin ? "&relogin=true" : "")
                    }
                    onClick={(event: any) => {
                      event.target.innerText = translate("Loading...");
                    }}
                    key={connection.clientID}
                  >
                    {connection.name}
                  </ThemedButton>
                ))}
                <div className="flex items-center justify-center my-2 gap-1.5">
                  <LabeledCheckbox
                    data-element-id="org-login-force-relogin-checkbox"
                    checked={forcesRelogin}
                    onChange={(event) => setForcesRelogin(event.target.checked)}
                    label={translate("Force show login page")}
                    labelClassName="text-sm"
                    containerClassName="cursor-pointer"
                  />
                  <Button
                    className="text-slate-400 dark:text-slate-500 shrink-0 hover:text-slate-600 dark:hover:text-slate-300"
                    data-element-id="org-login-force-relogin-help-button"
                    type="button"
                    aria-label={translate("About forcing the login page")}
                    {...tooltip(
                      translate(
                        "SSO remembers your login. Turn this on to switch to a different account.",
                      ),
                      { place: "top" },
                    )}
                  >
                    <InfoCircleIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <HelpText as="div" className="mt-2">
                <Trans id="This instance does't have any SSO connections yet. If you are an admin, you can add a new SSO connection in the Admin Panel." />
              </HelpText>
            )}
          </div>
        )}
        {errorMessage ? <div className="text-center text-red-500">{errorMessage}</div> : null}
      </div>
    </div>
  );
}
