import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";

import { OAuthClientFields } from "./editor/OAuthClientFields.tsx";
import { Notice } from "../../shared/ui/Notice.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";
import { OutlinedFormGroup } from "./ui/OutlinedFormGroup.tsx";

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
    <OutlinedFormGroup>
      {sharedOAuthConnections?.length > 0 ? (
        <Notice tone="warning">
          <Trans
            id="Using a shared OAuth connection allows multiple plugins to use a centrally managed OAuth configuration. To configure this plugin independently, select <0>Manual Configuration</0>."
            components={{
              0: <b />,
            }}
          />
        </Notice>
      ) : null}
      {usesOwnOAuthClient ? (
        <HelpText as="div">
          <Trans
            id="Please provide the configuration for your OAuth connection. The <0>Client ID</0> and <1>Client Secret</1> will be required when this plugin is installed by the user. <2>Read OAuth for Plugins documents</2>"
            components={{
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
        </HelpText>
      ) : null}
      {sharedOAuthConnections?.length > 0 ? (
        <div className="space-y-2">
          <FormLabel>
            <Trans id="OAuth Configuration Source" />
          </FormLabel>
          <PrefixedSelect
            data-element-id="plugins-oauth-source-select"
            value={draftSharedConnectionID || ""}
            onChange={(event) => setDraftSharedConnectionID(event.target.value || null)}
            options={[
              {
                value: "",
                label: translate("Manual Configuration"),
              },
              ...sharedOAuthConnections.map((sharedOAuthConnection) => ({
                value: sharedOAuthConnection.id,
                label: sharedOAuthConnection.title,
              })),
            ]}
          />
        </div>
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
        <div className="flex flex-wrap items-center gap-2">
          <ThemedButton
            icon={<CheckIcon className="w-4 h-4" />}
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
            className="!text-sm"
          >
            <Trans id="Save" />
          </ThemedButton>
          <ThemedButton
            icon={<CloseIcon className="w-4 h-4" />}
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
            className="!text-sm"
          >
            <Trans id="Discard changes" />
          </ThemedButton>
        </div>
      ) : null}
    </OutlinedFormGroup>
  );
}
