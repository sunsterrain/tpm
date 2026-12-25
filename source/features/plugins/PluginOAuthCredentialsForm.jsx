import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SecretInput } from "../../shared/ui/SecretInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { MathRenderer } from "../../shared/ui/MathRenderer.jsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { TOOLBOX_PLUGIN } from "./Toolbox.js";
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormView.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ProseBlock } from "../../shared/ui/common/ProseBlock.jsx";
import { FieldTitle } from "../../shared/ui/blocks/FieldTitle.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import {
  PluginOverviewText,
  SharedCredentialsNote,
} from "./PluginOAuthCredentialsFormElements.jsx";

const inputClassName =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";

export function PluginOAuthCredentialsForm({
  getCallbackURL,
  oauthCredentials,
  disabled,
  onUpdated,
  sharedOAuthConnection,
}) {
  const { _ } = useLingui();
  const clientID = oauthCredentials?.clientID || "";
  const clientSecret = oauthCredentials?.clientSecret || "";
  const [clientID2, setClientID] = useState(clientID);
  const [clientSecret2, setClientSecret] = useState(clientSecret);
  const isMissing =
    !sharedOAuthConnection &&
    (clientID2 !== clientID || clientSecret2 !== clientSecret);
  return (
    <Column gap="4">
      {sharedOAuthConnection ? (
        <SharedCredentialsNote>
          <Trans
            id="Uq12gN" /* This plugin is using a shared OAuth connection. You can edit the connection settings in th... */
          />
        </SharedCredentialsNote>
      ) : null}
      <Stack space="2">
        {getCallbackURL ? (
          <Column gap="2">
            <FieldTitle
              label={
                <Trans id="cPsPnt" /* OAuth Callback URL for this plugin */ />
              }
            >
              <Trans
                id="0WKTdg" /* This URL is only valid for the current plugin. */
              />
            </FieldTitle>
            <input
              data-element-id="plugins-oauth-credentials-redirect-url-input"
              className={inputClassName}
              type="text"
              value={getCallbackURL()}
              readOnly={true}
            />
          </Column>
        ) : null}
        <Column gap="2">
          <FieldTitle label={<Trans id="FHJMtd" /* OAuth Client ID */ />}>
            <Trans
              id="adLo0Q" /* Get the client ID from your OAuth provider. */
            />
          </FieldTitle>
          <input
            data-element-id="plugins-oauth-credentials-client-id-input"
            className={inputClassName}
            type="text"
            autoCorrect="off"
            autoComplete="off"
            placeholder={_({
              id: "FHJMtd" /* OAuth Client ID */,
            })}
            disabled={disabled}
            value={clientID2}
            onChange={(event) => setClientID(event.target.value)}
          />
        </Column>
        <Column gap="2">
          <FieldTitle label={<Trans id="EAEmSC" /* OAuth Client Secret */ />}>
            <Trans
              id="oKCuHn" /* Get the client secret from your OAuth provider. */
            />
          </FieldTitle>
          <SecretInput
            data-element-id="plugins-oauth-credentials-client-secret-input"
            className={inputClassName}
            placeholder={_({
              id: "uDlpb7" /* OAuth Client secret */,
            })}
            disabled={disabled}
            value={clientSecret2}
            onChange={setClientSecret}
          />
        </Column>
      </Stack>
      <Row gap="2">
        <ThemedButton
          data-element-id="plugins-oauth-credentials-save-button"
          onClick={() => {
            onUpdated({
              clientID: clientID2,
              clientSecret: clientSecret2,
            });
          }}
          theme="blue"
          fitWidth
          disabled={disabled || !isMissing}
        >
          <Trans id="YqNpok" /* Save credentials */ />
        </ThemedButton>
        {isMissing ? (
          <ThemedButton
            data-element-id="plugins-oauth-credentials-discard-button"
            onClick={() => {
              setClientID(clientID);
              setClientSecret(clientSecret);
            }}
            theme="transparent"
            disabled={disabled}
          >
            <Trans id="3EbjfR" /* Discard changes */ />
          </ThemedButton>
        ) : null}
      </Row>
    </Column>
  );
}

export function PluginOverview({ plugin }) {
  const matches = plugin.uuid === TOOLBOX_PLUGIN.uuid;
  const remarkPlugins = useMemo(
    () => [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks],
    [],
  );
  const components = useMemo(
    () => ({
      table: ({ node, inline, className, children, ...rest }) => (
        <Stack overflow="auto">
          <table className={className} {...rest}>
            {children}
          </table>
        </Stack>
      ),
      a: ({ node, inline, className, children, ...rest }) => (
        <a
          className={className}
          {...rest}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      ),
    }),
    [],
  );
  return (
    <Box
      fill={matches ? undefined : "mist"}
      padding={matches ? undefined : "4"}
      rounded={matches ? undefined : "xl"}
    >
      {plugin.deprecatedMessage ? (
        <PluginOverviewText>
          <MathRenderer remarkPlugins={remarkPlugins} components={components}>
            {plugin.deprecatedMessage}
          </MathRenderer>
        </PluginOverviewText>
      ) : null}
      {matches ? (
        <PluginOAuthCredentialsFormView />
      ) : (
        <ProseBlock>
          <MathRenderer remarkPlugins={remarkPlugins} components={components}>
            {plugin.overviewMarkdown}
          </MathRenderer>
        </ProseBlock>
      )}
    </Box>
  );
}
