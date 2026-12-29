import { Trans } from "@lingui/react";

import { FormLabel } from "../../../shared/ui/FormLabel.tsx";

import { InlineLink } from "../../../shared/ui/InlineLink.tsx";
import { StyledTextInput } from "../../../shared/ui/StyledTextInput.tsx";
import { FieldCaption } from "../ui/FieldCaption.tsx";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.tsx";
import { oauthBodyFormatOptions } from "../pluginsHelpers.ts";
import type { I18n } from "@lingui/core";
import type { ComponentProps, ReactNode } from "react";

type OAuthTextFieldProps = Omit<ComponentProps<"input">, "label" | "hint"> & {
  label: ReactNode;
  hint: ReactNode;
};

/** Text input of one OAuth setting, with its caption and hint. */
function OAuthTextField({ label, hint, ...inputProps }: OAuthTextFieldProps) {
  return (
    <label className="block space-y-2">
      <FieldCaption label={label}>{hint}</FieldCaption>
      <StyledTextInput {...inputProps} />
    </label>
  );
}

interface OAuthClientFieldsProps {
  isDisabled: boolean;
  authorizationURL: string | number | string[];
  setAuthorizationURL: (value: string) => void;
  isAdmin: boolean;
  tokenURL: string | number | string[];
  setTokenURL: (value: string) => void;
  contentType: string | number | string[] | Record<string, any>;
  setContentType: (value: string) => void;
  i18n: I18n;
  scopes: string | number | string[];
  setScopes: (value: string) => void;
  accessType: string | number | string[];
  setAccessType: (value: string) => void;
  prompt: string | number | string[];
  setPrompt: (value: string) => void;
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
}: OAuthClientFieldsProps) {
  return (
    <div className="space-y-4">
      <OAuthTextField
        label={<Trans id="Authorization URL" />}
        hint={
          <Trans id="Check your OAuth provider's document for the authorization URL. It is usually something like https://example.com/oauth/authorize." />
        }
        data-element-id="plugins-oauth-authorization-url-input"
        placeholder="https://example.com/oauth/authorize"
        disabled={isDisabled}
        value={authorizationURL}
        onChange={(event) => setAuthorizationURL(event.target.value)}
      />
      <label className="block space-y-2">
        <span className="block">
          <FormLabel as="span">
            <Trans id="Token URL" />
          </FormLabel>
          <span className="block mt-1 text-sm text-slate-600 dark:text-slate-400">
            <Trans id="Check your OAuth provider's document for the token URL. It is usually something like https://example.com/oauth/token." />
          </span>
          {isAdmin ? (
            <span className="block mt-1 text-sm text-amber-700 dark:text-amber-400">
              <Trans
                id="To view debug logs for failed token requests, go to <0>Debug Logs</0>"
                components={{
                  0: (
                    <InlineLink
                      data-element-id="plugins-oauth-debug-logs-link"
                      href="/admin/audit-logs?tab=debug"
                      target="_blank"
                    />
                  ),
                }}
              />
            </span>
          ) : null}
        </span>
        <StyledTextInput
          data-element-id="plugins-oauth-token-url-input"
          placeholder="https://example.com/oauth/token"
          disabled={isDisabled}
          value={tokenURL}
          onChange={(event) => setTokenURL(event.target.value)}
        />
      </label>
      <label className="block space-y-2">
        <FieldCaption label={<Trans id="Content type" />}>
          <Trans id="Select what request content type is used by your provider during the authorization flow. Most providers use JSON." />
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
      </label>
      <OAuthTextField
        label={<Trans id="Scopes" />}
        hint={
          <Trans
            id={
              'Always include "openid" if the provider supports it. Use white space to separate multiple scopes. For the best experience, please specify enough scopes to get the user\'s email, first name, last name, and profile picture.'
            }
          />
        }
        data-element-id="plugins-oauth-scope-input"
        placeholder="openid email profile"
        disabled={isDisabled}
        value={scopes}
        onChange={(event) => setScopes(event.target.value)}
      />
      <OAuthTextField
        label={<Trans id="Access type" />}
        hint={
          <Trans
            id={
              'Check your OAuth provider\'s documentation for the access type. "offline" is recommended as it enables refresh tokens in most providers.'
            }
          />
        }
        data-element-id="plugins-oauth-access-type-input"
        placeholder="offline"
        value={accessType}
        onChange={(event) => setAccessType(event.target.value)}
        disabled={isDisabled}
      />
      <OAuthTextField
        label={<Trans id="Prompt" />}
        hint={
          <Trans
            id={
              'Check your OAuth provider\'s documentation for the prompt. Some providers require a specific prompt (like Google requires "consent") to enable refresh tokens.'
            }
          />
        }
        data-element-id="plugins-oauth-prompt-input"
        placeholder="consent"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        disabled={isDisabled}
      />
    </div>
  );
}
