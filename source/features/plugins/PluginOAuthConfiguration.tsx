import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { OAuthClientFields } from "./editor/OAuthClientFields.tsx";

interface PluginOAuthConfigurationProps {
  oauthConfig: Record<string, any> | null;
  onUpdated: (event: Record<string, any>, sharedOAuthConnectionID: string | null) => void;
  links: any;
  sharedOAuthConnectionID?: string | null;
  sharedOAuthConnections: any[];
  isAdmin: boolean | undefined;
}

export function PluginOAuthConfiguration({
  oauthConfig,
  onUpdated,
  links,
  sharedOAuthConnectionID = null,
  sharedOAuthConnections,
  isAdmin,
}: PluginOAuthConfigurationProps) {
  const { i18n, _: translate } = useLingui();
  const [draftSharedConnectionID, setDraftSharedConnectionID] = useState(sharedOAuthConnectionID);
  const [scopes, setScopes] = useState(oauthConfig?.scopes || "");
  const [contentType, setContentType] = useState(oauthConfig?.contentType || "json");
  const [tokenURL, setTokenURL] = useState(oauthConfig?.tokenURL || "");
  const [authorizationURL, setAuthorizationURL] = useState(oauthConfig?.authorizationURL || "");
  const [accessType, setAccessType] = useState(oauthConfig?.accessType || "offline");
  const [prompt, setPrompt] = useState(oauthConfig?.prompt || "");
  const usesOwnOAuthClient = draftSharedConnectionID === null;
  const isDisabled = !usesOwnOAuthClient;
  const sharedConnection: any = useMemo(() => {
    if (draftSharedConnectionID !== null) {
      sharedOAuthConnections?.find(
        (sharedOAuthConnection) => sharedOAuthConnection.id === draftSharedConnectionID,
      );
    }
  }, [draftSharedConnectionID, sharedOAuthConnections]);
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
    <Stack space="4" padding="4" surface="borderedCard">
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
      {usesOwnOAuthClient ? (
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
            value={draftSharedConnectionID || ""}
            onChange={(event) => setDraftSharedConnectionID(event.target.value || null)}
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
      <OAuthClientFields
        isDisabled={isDisabled}
        authorizationURL={authorizationURL}
        setAuthorizationURL={setAuthorizationURL}
        isAdmin={isAdmin!}
        tokenURL={tokenURL}
        setTokenURL={setTokenURL}
        contentType={contentType}
        setContentType={setContentType}
        i18n={i18n}
        scopes={scopes}
        setScopes={setScopes}
        accessType={accessType}
        setAccessType={setAccessType}
        prompt={prompt}
        setPrompt={setPrompt}
      />
      {sharedOAuthConnectionID !== draftSharedConnectionID ||
      (usesOwnOAuthClient &&
        (scopes !== oauthConfig?.scopes ||
          contentType !== oauthConfig?.contentType ||
          tokenURL !== oauthConfig?.tokenURL ||
          authorizationURL !== oauthConfig?.authorizationURL ||
          accessType !== oauthConfig?.accessType ||
          prompt !== oauthConfig?.prompt)) ? (
        <WrappingRow align="center" gap="2">
          <ThemedButton
            icon={<CheckIcon size="4" />}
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
                draftSharedConnectionID,
              );
            }}
            type="submit"
            text="sm"
          >
            <Trans id="tfDRzk" /* Save */ />
          </ThemedButton>
          <ThemedButton
            icon={<CloseIcon size="4" />}
            data-element-id="plugins-oauth-discard-button"
            theme="light-slate"
            onClick={() => {
              setDraftSharedConnectionID(sharedOAuthConnectionID);
              setScopes(oauthConfig?.scopes || "");
              setContentType(oauthConfig?.contentType || "json");
              setTokenURL(oauthConfig?.tokenURL || "");
              setAuthorizationURL(oauthConfig?.authorizationURL || "");
              setPrompt(oauthConfig?.prompt || "");
              setAccessType(oauthConfig?.accessType || "offline");
            }}
            type="submit"
            text="sm"
          >
            <Trans id="3EbjfR" /* Discard changes */ />
          </ThemedButton>
        </WrappingRow>
      ) : null}
    </Stack>
  );
}
