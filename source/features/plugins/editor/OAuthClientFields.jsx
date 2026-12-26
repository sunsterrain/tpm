import { Stack } from "../../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { FormLabel } from "../../../shared/ui/FormLabel.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MUTED_TEXT_CLASS } from "../../../shared/ui/AccountFormStyles.ts";
import { OauthDebugLogsNote } from "../OauthDebugLogsNote.jsx";
import { InlineLink } from "../../../shared/ui/InlineLink.jsx";
import { StyledTextInput } from "../../../shared/ui/StyledTextInput.jsx";
import { FieldCaption } from "../ui/FieldCaption.jsx";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.jsx";
import { oauthBodyFormatOptions } from "../pluginsHelpers.ts";

/** Text input of one OAuth setting, with its caption and hint. */
function OAuthTextField({ label, hint, ...inputProps }) {
  return (
    <FieldLabel layout="block" spaceY="2">
      <FieldCaption label={label}>{hint}</FieldCaption>
      <StyledTextInput {...inputProps} />
    </FieldLabel>
  );
}

/** The settings of the plugin's own OAuth client. */
export function OAuthClientFields({
  isDisabled,
  authorizationURL,
  setAuthorizationURL,
  isAdmin,
  tokenURL,
  setTokenURL,
  contentType,
  setContentType,
  i18n,
  scopes,
  setScopes,
  accessType,
  setAccessType,
  prompt,
  setPrompt,
}) {
  return (
    <Stack space="4">
      <OAuthTextField
        label={<Trans id="WyzrCD" /* Authorization URL */ />}
        hint={
          <Trans
            id="vTNv5F" /* Check your OAuth provider's document for the authorization URL. It is usually something li... */
          />
        }
        data-element-id="plugins-oauth-authorization-url-input"
        placeholder="https://example.com/oauth/authorize"
        disabled={isDisabled}
        value={authorizationURL}
        onChange={(event) => setAuthorizationURL(event.target.value)}
      />
      <FieldLabel layout="block" spaceY="2">
        <Text block>
          <FormLabel as="span">
            <Trans id="vWNv6D" /* Token URL */ />
          </FormLabel>
          <Text block mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
            <Trans
              id="GSIi_s" /* Check your OAuth provider's document for the token URL. It is usually something like https... */
            />
          </Text>
          {isAdmin ? (
            <OauthDebugLogsNote>
              <Trans
                id="b0Xwjp"
                /* To view debug logs for failed token requests, go to <0>Debug Logs</0> */ components={{
                  0: (
                    <InlineLink
                      data-element-id="plugins-oauth-debug-logs-link"
                      href="/admin/audit-logs?tab=debug"
                      target="_blank"
                    />
                  ),
                }}
              />
            </OauthDebugLogsNote>
          ) : null}
        </Text>
        <StyledTextInput
          data-element-id="plugins-oauth-token-url-input"
          placeholder="https://example.com/oauth/token"
          disabled={isDisabled}
          value={tokenURL}
          onChange={(event) => setTokenURL(event.target.value)}
        />
      </FieldLabel>
      <FieldLabel layout="block" spaceY="2">
        <FieldCaption label={<Trans id="IbYr_u" /* Content type */ />}>
          <Trans
            id="O6y01T" /* Select what request content type is used by your provider during the authorization flow. M... */
          />
        </FieldCaption>
        <PrefixedSelect
          data-element-id="plugins-oauth-content-type-select"
          disabled={isDisabled}
          value={contentType}
          onChange={(event) => setContentType(event.target.value)}
          options={oauthBodyFormatOptions.map(({ labelMsg, ...rest }) => ({
            ...rest,
            label: labelMsg ? i18n._(labelMsg) : rest.label,
          }))}
        />
      </FieldLabel>
      <OAuthTextField
        label={<Trans id="N_rFzD" /* Scopes */ />}
        hint={
          <Trans
            id="86dQmw" /* Always include "openid" if the provider supports it. Use white space to separate multiple... */
          />
        }
        data-element-id="plugins-oauth-scope-input"
        placeholder="openid email profile"
        disabled={isDisabled}
        value={scopes}
        onChange={(event) => setScopes(event.target.value)}
      />
      <OAuthTextField
        label={<Trans id="eF9mAH" /* Access type */ />}
        hint={
          <Trans
            id="hFoJs-" /* Check your OAuth provider's documentation for the access type. "offline" is recommended as... */
          />
        }
        data-element-id="plugins-oauth-access-type-input"
        placeholder="offline"
        value={accessType}
        onChange={(event) => setAccessType(event.target.value)}
        disabled={isDisabled}
      />
      <OAuthTextField
        label={<Trans id="W9uQXX" /* Prompt */ />}
        hint={
          <Trans
            id="0xdQjs" /* Check your OAuth provider's documentation for the prompt. Some providers require a specifi... */
          />
        }
        data-element-id="plugins-oauth-prompt-input"
        placeholder="consent"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        disabled={isDisabled}
      />
    </Stack>
  );
}
