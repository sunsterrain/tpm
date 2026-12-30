import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";

import { Trans, useLingui } from "@lingui/react";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";
import { ConnectionField } from "./ui/ConnectionField.tsx";
import { ConnectionSecretInput } from "./ui/ConnectionSecretInput.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface McpOAuthClientFieldsProps {
  hasCustomOAuth: boolean;
  setHasCustomOAuth: Dispatch<SetStateAction<boolean>>;
  locked: boolean;
  callbackURL: string;
  clientID: string;
  setClientID: Dispatch<SetStateAction<string>>;
  clientSecret: string;
  setClientSecret: Dispatch<SetStateAction<string>>;
}

export function McpOAuthClientFields({
  hasCustomOAuth,
  setHasCustomOAuth,
  locked,
  callbackURL,
  clientID,
  setClientID,
  clientSecret,
  setClientSecret,
}: McpOAuthClientFieldsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-3">
      <ConfigurableToggleSwitch
        data-element-id="mcp-new-oauth-toggle"
        enabled={hasCustomOAuth}
        setEnabled={setHasCustomOAuth}
        label={translate("OAuth Client")}
        description={translate("Some MCP connections require OAuth client credentials to connect.")}
        locked={locked}
        labelOrder="last"
      />
      {hasCustomOAuth && (
        <div className="space-y-3">
          {callbackURL ? (
            <>
              <HelpText>
                <Trans
                  id={
                    'To use a custom oauth client, enter your oauth client id/secret here. Here is your workspace callback URL (or "redirect URI"):'
                  }
                />
              </HelpText>
              <div className="flex items-center gap-2">
                <CallbackUrlText>{callbackURL}</CallbackUrlText>
                <CopyContentButton content={callbackURL} />
              </div>
            </>
          ) : null}
          <div>
            <FormFieldLabel htmlFor="oauth-client-id">
              <Trans id="OAuth Client ID" />
            </FormFieldLabel>
            <ConnectionField
              data-element-id="mcp-new-oauth-client-id-input"
              id="oauth-client-id"
              type="text"
              value={clientID}
              onChange={(event) => setClientID(event.target.value)}
              placeholder={translate("Client ID")}
              disabled={locked}
              data-1p-ignore={true}
              data-lpignore="true"
              autoComplete="new-password"
            />
          </div>
          <div>
            <FormFieldLabel htmlFor="oauth-client-secret">
              <Trans id="OAuth Client Secret" />
            </FormFieldLabel>
            <ConnectionSecretInput
              data-element-id="mcp-new-oauth-client-secret-input"
              id="oauth-client-secret"
              value={clientSecret}
              onChange={setClientSecret}
              placeholder={translate("Client Secret")}
              disabled={locked}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function CallbackUrlText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-xs rounded-md px-3 py-2 flex-1 bg-gray-100 dark:bg-gray-700 break-all font-mono dark:text-gray-200"
      {...props}
    />
  );
}
