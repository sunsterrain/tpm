import { type ComponentProps, type ReactNode, useMemo, useState } from "react";

import { Field } from "../../shared/ui/Field.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SecretInput } from "../../shared/ui/SecretInput.tsx";
import { useLingui, Trans } from "@lingui/react";
import { MathRenderer } from "../../shared/ui/MathRenderer.tsx";
import RemarkBreaksRemarkBreaks from "remark-breaks";
import RemarkGfmRemarkGfm from "remark-gfm";
import { TOOLBOX_PLUGIN } from "./Toolbox.ts";
import { PluginOAuthCredentialsFormView } from "./PluginOAuthCredentialsFormView.tsx";

import { ProseBlock } from "../../shared/ui/common/ProseBlock.tsx";
import { FieldTitle } from "./ui/FieldTitle.tsx";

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
  const { _: translate } = useLingui();
  const clientID = oauthCredentials?.clientID || "";
  const clientSecret = oauthCredentials?.clientSecret || "";
  const [draftClientID, setDraftClientID] = useState(clientID);
  const [draftClientSecret, setDraftClientSecret] = useState(clientSecret);
  const hasUnsavedChanges =
    !sharedOAuthConnection && (draftClientID !== clientID || draftClientSecret !== clientSecret);
  return (
    <div className="flex flex-col gap-4">
      {sharedOAuthConnection ? (
        <p className="text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-white/5 text-sm rounded-xl p-4">
          <Trans id="This plugin is using a shared OAuth connection. You can edit the connection settings in the shared OAuth connections section." />
        </p>
      ) : null}
      <div className="space-y-2">
        {getCallbackURL ? (
          <div className="flex flex-col gap-2">
            <FieldTitle label={<Trans id="OAuth Callback URL for this plugin" />}>
              <Trans id="This URL is only valid for the current plugin." />
            </FieldTitle>
            <Field
              data-element-id="plugins-oauth-credentials-redirect-url-input"
              variant="inset"
              scale="tall"
              layout="plain"
              className="rounded-lg"
              type="text"
              value={getCallbackURL()}
              readOnly={true}
            />
          </div>
        ) : null}
        <div className="flex flex-col gap-2">
          <FieldTitle label={<Trans id="OAuth Client ID" />}>
            <Trans id="Get the client ID from your OAuth provider." />
          </FieldTitle>
          <Field
            data-element-id="plugins-oauth-credentials-client-id-input"
            variant="inset"
            scale="tall"
            layout="plain"
            className="rounded-lg"
            type="text"
            autoCorrect="off"
            autoComplete="off"
            placeholder={translate("OAuth Client ID")}
            disabled={disabled}
            value={draftClientID}
            onChange={(event) => setDraftClientID(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <FieldTitle label={<Trans id="OAuth Client Secret" />}>
            <Trans id="Get the client secret from your OAuth provider." />
          </FieldTitle>
          <SecretInput
            data-element-id="plugins-oauth-credentials-client-secret-input"
            className={inputClassName}
            placeholder={translate("OAuth Client secret")}
            disabled={disabled}
            value={draftClientSecret}
            onChange={setDraftClientSecret}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemedButton
          data-element-id="plugins-oauth-credentials-save-button"
          onClick={() => {
            onUpdated({
              clientID: draftClientID,
              clientSecret: draftClientSecret,
            });
          }}
          theme="blue"
          className="w-fit"
          disabled={disabled || !hasUnsavedChanges}
        >
          <Trans id="Save credentials" />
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
            <Trans id="Discard changes" />
          </ThemedButton>
        ) : null}
      </div>
    </div>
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
        <div className="overflow-auto">
          <table className={className} {...rest}>
            {children}
          </table>
        </div>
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
    <div
      className={`${isToolboxPlugin ? "" : "bg-slate-50 dark:bg-white/5"} ${isToolboxPlugin ? "" : "p-4"} ${isToolboxPlugin ? "" : "rounded-xl"}`}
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
    </div>
  );
}

function PluginOverviewText(props: ComponentProps<"div">) {
  return (
    <div
      className="prose prose-sm max-w-full bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded-lg mb-6 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-200 [&_ul]:list-disc [&_ul]:ms-5 [&_ul]:mb-2 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:underline [&_a]:text-yellow-700 dark:[&_a]:text-yellow-400 [&_a:hover]:text-yellow-800 dark:[&_a:hover]:text-yellow-300"
      {...props}
    />
  );
}
