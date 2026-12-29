import type { ReactNode } from "react"; import { Field } from "../../shared/ui/Field.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SecretInput } from "../../shared/ui/SecretInput.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormView.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ProseBlock } from "../../shared/ui/common/ProseBlock.tsx";
import { FieldTitle } from "./ui/FieldTitle.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import {
  PluginOverviewText,
  SharedCredentialsNote,
} from "./PluginOAuthCredentialsFormElements.tsx";
import type { Plugin } from "../../shared/types";

const inputClassName =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";

interface PluginOAuthCredentialsFormProps {
  getCallbackURL: () => string;
  oauthCredentials: { clientID: string; clientSecret: any };
  disabled?: boolean;
  onUpdated: (event: { clientID: string; clientSecret: any }) => void;
  sharedOAuthConnection?: boolean;
}

export function PluginOAuthCredentialsForm({
  getCallbackURL,
  oauthCredentials,
  disabled,
  onUpdated,
  sharedOAuthConnection,
}: PluginOAuthCredentialsFormProps) {
  const { _ } = useLingui();
  const clientID = oauthCredentials?.clientID || "";
  const clientSecret = oauthCredentials?.clientSecret || "";
  const [draftClientID, setDraftClientID] = useState(clientID);
  const [draftClientSecret, setDraftClientSecret] = useState(clientSecret);
  const hasUnsavedChanges =
    !sharedOAuthConnection && (draftClientID !== clientID || draftClientSecret !== clientSecret);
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
            <FieldTitle label={<Trans id="cPsPnt" /* OAuth Callback URL for this plugin */ />}>
              <Trans id="0WKTdg" /* This URL is only valid for the current plugin. */ />
            </FieldTitle>
            <Field
              data-element-id="plugins-oauth-credentials-redirect-url-input"
              variant="inset"
              scale="tall"
              layout="plain"
              rounded="lg"
              type="text"
              value={getCallbackURL()}
              readOnly={true}
            />
          </Column>
        ) : null}
        <Column gap="2">
          <FieldTitle label={<Trans id="FHJMtd" /* OAuth Client ID */ />}>
            <Trans id="adLo0Q" /* Get the client ID from your OAuth provider. */ />
          </FieldTitle>
          <Field
            data-element-id="plugins-oauth-credentials-client-id-input"
            variant="inset"
            scale="tall"
            layout="plain"
            rounded="lg"
            type="text"
            autoCorrect="off"
            autoComplete="off"
            placeholder={_({
              id: "FHJMtd" /* OAuth Client ID */,
            })}
            disabled={disabled}
            value={draftClientID}
            onChange={(event) => setDraftClientID(event.target.value)}
          />
        </Column>
        <Column gap="2">
          <FieldTitle label={<Trans id="EAEmSC" /* OAuth Client Secret */ />}>
            <Trans id="oKCuHn" /* Get the client secret from your OAuth provider. */ />
          </FieldTitle>
          <SecretInput
            data-element-id="plugins-oauth-credentials-client-secret-input"
            className={inputClassName}
            placeholder={_({
              id: "uDlpb7" /* OAuth Client secret */,
            })}
            disabled={disabled}
            value={draftClientSecret}
            onChange={setDraftClientSecret}
          />
        </Column>
      </Stack>
      <Row gap="2">
        <ThemedButton
          data-element-id="plugins-oauth-credentials-save-button"
          onClick={() => {
            onUpdated({
              clientID: draftClientID,
              clientSecret: draftClientSecret,
            });
          }}
          theme="blue"
          fitWidth
          disabled={disabled || !hasUnsavedChanges}
        >
          <Trans id="YqNpok" /* Save credentials */ />
        </ThemedButton>
        {hasUnsavedChanges ? (
          <ThemedButton
            data-element-id="plugins-oauth-credentials-discard-button"
            onClick={() => {
              setDraftClientID(clientID);
              setDraftClientSecret(clientSecret);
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

interface LocalInput {
  node: any;
  inline: boolean;
  className: string;
  children: ReactNode;
}

interface LocalInput2 {
  node: any;
  inline: boolean;
  className: string;
  children: ReactNode;
}

export function PluginOverview({ plugin }: { plugin: Plugin }) {
  const isToolboxPlugin = plugin.uuid === TOOLBOX_PLUGIN.uuid;
  const remarkPlugins = useMemo(() => [RemarkGfmRemarkGfm, RemarkBreaksRemarkBreaks], []);
  const components = useMemo(
    () => ({
      table: ({ node, inline, className, children, ...rest }: LocalInput) => (
        <Stack overflow="auto">
          <table className={className} {...rest}>
            {children}
          </table>
        </Stack>
      ),
      a: ({ node, inline, className, children, ...rest }: LocalInput2) => (
        <a className={className} {...rest} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),
    }),
    [],
  );
  return (
    <Box
      fill={isToolboxPlugin ? undefined : "mist"}
      padding={isToolboxPlugin ? undefined : "4"}
      rounded={isToolboxPlugin ? undefined : "xl"}
    >
      {plugin.deprecatedMessage ? (
        <PluginOverviewText>
          <MathRenderer remarkPlugins={remarkPlugins} components={components}>
            {plugin.deprecatedMessage}
          </MathRenderer>
        </PluginOverviewText>
      ) : null}
      {isToolboxPlugin ? (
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
