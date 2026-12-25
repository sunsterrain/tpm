import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { oauthBodyFormatOptions } from "../Plugins.jsx";
import {
  CARD_BORDER_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { InlineLink } from "../components/ui/InlineLink.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { WarningNotice } from "../components/ui/WarningNotice.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { FieldCaption } from "../components/blocks/FieldCaption.jsx";
export function PluginsOauthDocsLink({
  oauthConfig,
  onUpdated,
  links,
  sharedOAuthConnectionID = null,
  sharedOAuthConnections,
  isAdmin,
}) {
  const { i18n, _: translate } = useLingui();
  const [sharedOAuthConnectionID2, setSharedOAuthConnectionID2] = useState(
    sharedOAuthConnectionID,
  );
  const [scopes, setScopes] = useState(oauthConfig?.scopes || "");
  const [contentType, setContentType] = useState(
    oauthConfig?.contentType || "json",
  );
  const [tokenURL, setTokenURL] = useState(oauthConfig?.tokenURL || "");
  const [authorizationURL, setAuthorizationURL] = useState(
    oauthConfig?.authorizationURL || "",
  );
  const [accessType, setAccessType] = useState(
    oauthConfig?.accessType || "offline",
  );
  const [prompt, setPrompt] = useState(oauthConfig?.prompt || "");
  const matches = sharedOAuthConnectionID2 === null;
  const isDisabled = !matches;
  const sharedConnection = useMemo(() => {
    if (sharedOAuthConnectionID2 !== null) {
      sharedOAuthConnections?.find(
        (sharedOAuthConnection) =>
          sharedOAuthConnection.id === sharedOAuthConnectionID2,
      );
    }
  }, [sharedOAuthConnectionID2, sharedOAuthConnections]);
  useEffect(() => {
    if (sharedConnection) {
      setScopes(sharedConnection.oauthConfig?.scopes || "");
      setContentType(sharedConnection.oauthConfig?.contentType || "json");
      setTokenURL(sharedConnection.oauthConfig?.tokenURL || "");
      setAuthorizationURL(sharedConnection.oauthConfig?.authorizationURL || "");
    } else {
      setScopes(oauthConfig?.scopes || "");
      setContentType(oauthConfig?.contentType || "json");
      setTokenURL(oauthConfig?.tokenURL || "");
      setAuthorizationURL(oauthConfig?.authorizationURL || "");
    }
  }, [sharedConnection, oauthConfig]);
  return (
    <Stack space="4" padding="4" className={joinClassNames(CARD_BORDER_CLASS)}>
      {sharedOAuthConnections?.length > 0 ? (
        <WarningNotice>
          <Trans
            id="If-9as"
            /* Using a shared OAuth connection allows multiple plugins to use a centrally managed OAuth c... */ components={{
              0: <b />,
            }}
          />
        </WarningNotice>
      ) : null}
      {matches ? (
        <MutedText>
          <Trans
            id="s5AiGM"
            /* Please provide the configuration for your OAuth connection. The <0>Client ID</0> and <1>Cl... */ components={{
              0: <b />,
              1: <b />,
              2: (
                <InlineLink
                  data-element-id="plugins-oauth-docs-link"
                  href={
                    links?.pluginsOauthDocs ||
                    "https://docs.typingmind.com/plugins/oauth-2.0-authentication-for-plugins"
                  }
                  target="_blank"
                  rel="noreferrer noopener"
                />
              ),
            }}
          />
        </MutedText>
      ) : null}
      {sharedOAuthConnections?.length > 0 ? (
        <Stack space="2">
          <FormLabel>
            <Trans id="8rcG6m" /* OAuth Configuration Source */ />
          </FormLabel>
          <PrefixedSelect
            data-element-id="plugins-oauth-source-select"
            value={sharedOAuthConnectionID2 || ""}
            onChange={(event) =>
              setSharedOAuthConnectionID2(event.target.value || null)
            }
            options={[
              {
                value: "",
                label: translate({
                  id: "Y3v3wr" /* Manual Configuration */,
                }),
              },
              ...sharedOAuthConnections.map((sharedOAuthConnection) => ({
                value: sharedOAuthConnection.id,
                label: sharedOAuthConnection.title,
              })),
            ]}
          />
        </Stack>
      ) : null}
      <Stack space="4">
        <FieldLabel layout="block" spaceY="2">
          <FieldCaption label={<Trans id="WyzrCD" /* Authorization URL */ />}>
            <Trans
              id="vTNv5F" /* Check your OAuth provider's document for the authorization URL. It is usually something li... */
            />
          </FieldCaption>
          <StyledTextInput
            data-element-id="plugins-oauth-authorization-url-input"
            placeholder="https://example.com/oauth/authorize"
            disabled={isDisabled}
            value={authorizationURL}
            onChange={(event) => setAuthorizationURL(event.target.value)}
          />
        </FieldLabel>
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
              <Text
                block
                mt="1"
                scale="sm"
                className="text-amber-700 dark:text-amber-400"
              >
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
              </Text>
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
        <FieldLabel layout="block" spaceY="2">
          <FieldCaption label={<Trans id="N_rFzD" /* Scopes */ />}>
            <Trans
              id="86dQmw" /* Always include "openid" if the provider supports it. Use white space to separate multiple... */
            />
          </FieldCaption>
          <StyledTextInput
            data-element-id="plugins-oauth-scope-input"
            placeholder="openid email profile"
            disabled={isDisabled}
            value={scopes}
            onChange={(event) => setScopes(event.target.value)}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <FieldCaption label={<Trans id="eF9mAH" /* Access type */ />}>
            <Trans
              id="hFoJs-" /* Check your OAuth provider's documentation for the access type. "offline" is recommended as... */
            />
          </FieldCaption>
          <StyledTextInput
            data-element-id="plugins-oauth-access-type-input"
            placeholder="offline"
            value={accessType}
            onChange={(event) => setAccessType(event.target.value)}
            disabled={isDisabled}
          />
        </FieldLabel>
        <FieldLabel layout="block" spaceY="2">
          <FieldCaption label={<Trans id="W9uQXX" /* Prompt */ />}>
            <Trans
              id="0xdQjs" /* Check your OAuth provider's documentation for the prompt. Some providers require a specifi... */
            />
          </FieldCaption>
          <StyledTextInput
            data-element-id="plugins-oauth-prompt-input"
            placeholder="consent"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            disabled={isDisabled}
          />
        </FieldLabel>
      </Stack>
      {sharedOAuthConnectionID !== sharedOAuthConnectionID2 ||
      (matches &&
        (scopes !== oauthConfig?.scopes ||
          contentType !== oauthConfig?.contentType ||
          tokenURL !== oauthConfig?.tokenURL ||
          authorizationURL !== oauthConfig?.authorizationURL ||
          accessType !== oauthConfig?.accessType ||
          prompt !== oauthConfig?.prompt)) ? (
        <WrappingRow align="center" gap="2">
          <ThemedButton
            data-element-id="plugins-oauth-save-button"
            onClick={() => {
              onUpdated(
                {
                  scopes,
                  contentType,
                  tokenURL,
                  authorizationURL,
                  accessType,
                  prompt,
                },
                sharedOAuthConnectionID2,
              );
            }}
            type="submit"
            className="!text-sm"
          >
            <CheckIcon className="w-4 h-4" />
            <span>
              <Trans id="tfDRzk" /* Save */ />
            </span>
          </ThemedButton>
          <ThemedButton
            data-element-id="plugins-oauth-discard-button"
            theme="light-slate"
            onClick={() => {
              setSharedOAuthConnectionID2(sharedOAuthConnectionID);
              setScopes(oauthConfig?.scopes || "");
              setContentType(oauthConfig?.contentType || "json");
              setTokenURL(oauthConfig?.tokenURL || "");
              setAuthorizationURL(oauthConfig?.authorizationURL || "");
              setPrompt(oauthConfig?.prompt || "");
              setAccessType(oauthConfig?.accessType || "offline");
            }}
            type="submit"
            className="!text-sm"
          >
            <CloseIcon className="w-4 h-4" />
            <span>
              <Trans id="3EbjfR" /* Discard changes */ />
            </span>
          </ThemedButton>
        </WrappingRow>
      ) : null}
    </Stack>
  );
}
