import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { PrefixedSelect } from "../../../../shared/ui/PrefixedSelect.tsx";

import { PluginOAuthConfiguration } from "../../PluginOAuthConfiguration.tsx";
import { InlineLink } from "../../../../shared/ui/InlineLink.tsx";
import type { Dispatch, SetStateAction } from "react";
import { Notice } from "../../../../shared/ui/Notice.tsx";
import { HelpText } from "../../../../shared/ui/HelpText.tsx";

interface PluginAuthenticationSectionProps {
  authenticationTypeOptions: { label: string; value: string }[];
  authenticationType: Record<string, any> | string;
  translate: Translate;
  setDraftAuthenticationType: (value: string) => void;
  loading: boolean;
  readOnly: boolean | undefined;
  links: any;
  oauthConfig: Record<string, any> | null;
  setOauthConfig: (event: SetStateAction<Record<string, any> | null>) => void;
  setSharedOAuthConnectionID: Dispatch<SetStateAction<string | null>>;
  sharedOAuthConnectionID: string | null;
  sharedOAuthConnections: any[];
  isAdmin: boolean | undefined;
  showTypingMindCustomAds: boolean;
}

/** How the plugin signs in: nothing, an API key or OAuth. */
export function PluginAuthenticationSection({
  authenticationTypeOptions,
  authenticationType,
  translate,
  setDraftAuthenticationType,
  loading,
  readOnly,
  links,
  oauthConfig,
  setOauthConfig,
  setSharedOAuthConnectionID,
  sharedOAuthConnectionID,
  sharedOAuthConnections,
  isAdmin,
  showTypingMindCustomAds,
}: PluginAuthenticationSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="authentication">
      <SettingsSectionSummary title={<Trans id="Authentication" />}>
        {authenticationTypeOptions.find((item) => item.value === authenticationType)?.label ||
          translate("None")}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <PrefixedSelect
          data-element-id="plugins-editor-auth-type-select"
          value={authenticationType}
          onChange={(event) => setDraftAuthenticationType(event.target.value)}
          disabled={loading || readOnly}
          options={authenticationTypeOptions}
        />
        {authenticationType === "AUTH_TYPE_NONE" ? null : (
          <div className="border-slate-200 dark:border-white/10 ps-4 ms-1.5 border-s">
            {authenticationType === "AUTH_TYPE_OAUTH" ? (
              <div className="space-y-2">
                <HelpText as="div" className="mt-1">
                  <Trans id="Set up your OAuth connection for this plugin. The user will need to authenticate before using the plugin." />
                </HelpText>
                <PluginOAuthConfiguration
                  links={links}
                  oauthConfig={oauthConfig}
                  onUpdated={(event, sharedOAuthConnectionID) => {
                    setOauthConfig(event);
                    setSharedOAuthConnectionID(sharedOAuthConnectionID);
                  }}
                  sharedOAuthConnectionID={sharedOAuthConnectionID}
                  sharedOAuthConnections={sharedOAuthConnections}
                  isAdmin={isAdmin}
                />
              </div>
            ) : authenticationType === "AUTH_TYPE_API_KEY" ? (
              <Notice tone="warning" className="space-y-2">
                <div className="font-semibold">
                  <Trans id="API Key Authentication" />
                </div>
                <div>
                  <Trans
                    id="Use <0>User Settings</0> and <1>Variables</1> to setup API Key for this plugin (<2>learn how</2>)."
                    components={{
                      0: <b />,
                      1: <b />,
                      2: (
                        <InlineLink
                          data-element-id="plugins-editor-api-key-docs-link"
                          target="_blank"
                          rel="noreferrer"
                          href="https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"
                        />
                      ),
                    }}
                  />{" "}
                  {showTypingMindCustomAds ? (
                    <span>
                      <Trans
                        id="The plugin's users (you or someone else) will need to provide the API Key under the Settings tab when using the plugin. If you want to create a plugin with your private API key and the plugin's users don't need to provide an API Key when using it, sign up for <0>TypingMind Teams</0> to have access to <1>Server-Side Plugin</1>."
                        components={{
                          0: (
                            <InlineLink
                              data-element-id="plugins-editor-teams-link"
                              href="https://custom.typingmind.com/?utm_source=plugin_oauth"
                              target="_blank"
                              rel="noreferrer"
                            />
                          ),
                          1: (
                            <InlineLink
                              data-element-id="plugins-editor-oauth-docs-link"
                              target="_blank"
                              rel="noreferrer"
                              href="https://docs.typingmind.com/plugins/build-a-typingmind-plugin#0e3d2ca8c78f4b62b1a8504957bbb268"
                            />
                          ),
                        }}
                      />
                    </span>
                  ) : null}
                </div>
              </Notice>
            ) : null}
          </div>
        )}
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
