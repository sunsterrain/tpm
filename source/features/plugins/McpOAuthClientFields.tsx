import { Stack } from "../../shared/ui/Stack.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.tsx";
import { CallbackUrlText } from "./McpConnectionFormElements.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";
import { ConnectionField } from "./ui/ConnectionField.tsx";
import { ConnectionSecretInput } from "./ui/ConnectionSecretInput.tsx";
import type { Dispatch, SetStateAction } from "react";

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
    <Stack space="3">
      <ConfigurableToggleSwitch
        data-element-id="mcp-new-oauth-toggle"
        enabled={hasCustomOAuth}
        setEnabled={setHasCustomOAuth}
        label={translate({
          id: "UBjp3P" /* OAuth Client */,
        })}
        description={translate({
          id: "kSDYjO" /* Some MCP connections require OAuth client credentials to connect. */,
        })}
        locked={locked}
        labelOrder="last"
      />
      {hasCustomOAuth && (
        <Stack space="3">
          {callbackURL ? (
            <>
              <Paragraph scale="sm" tone="body">
                <Trans
                  id="QXR8CD" /* To use a custom oauth client, enter your oauth client id/secret here. Here is your workspa... */
                />
              </Paragraph>
              <Row gap="2">
                <CallbackUrlText>{callbackURL}</CallbackUrlText>
                <CopyContentButton content={callbackURL} />
              </Row>
            </>
          ) : null}
          <div>
            <FormFieldLabel htmlFor="oauth-client-id">
              <Trans id="FHJMtd" /* OAuth Client ID */ />
            </FormFieldLabel>
            <ConnectionField
              data-element-id="mcp-new-oauth-client-id-input"
              id="oauth-client-id"
              type="text"
              value={clientID}
              onChange={(event) => setClientID(event.target.value)}
              placeholder={translate({
                id: "b9Y4up" /* Client ID */,
              })}
              disabled={locked}
              data-1p-ignore={true}
              data-lpignore="true"
              autoComplete="new-password"
            />
          </div>
          <div>
            <FormFieldLabel htmlFor="oauth-client-secret">
              <Trans id="EAEmSC" /* OAuth Client Secret */ />
            </FormFieldLabel>
            <ConnectionSecretInput
              data-element-id="mcp-new-oauth-client-secret-input"
              id="oauth-client-secret"
              value={clientSecret}
              onChange={setClientSecret}
              placeholder={translate({
                id: "Bdj4LI" /* Client Secret */,
              })}
              disabled={locked}
            />
          </div>
        </Stack>
      )}
    </Stack>
  );
}
