import type { Translate } from "../../../../shared/types";
import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { PrefixedSelect } from "../../../../shared/ui/PrefixedSelect.tsx";
import { AuthenticationSettingsGroup } from "../PluginsEditorModeTabElements.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { PluginOAuthConfiguration } from "../../PluginOAuthConfiguration.tsx";
import { InlineLink } from "../../../../shared/ui/InlineLink.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PluginAuthenticationSectionProps {
  authenticationTypeOptions: { label: string; value: string }[];
  authenticationType: Record<string, any> | string;
  _: Translate;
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
  _,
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
      <SettingsSectionSummary title={<Trans id="P8fBlG" /* Authentication */ />}>
        {authenticationTypeOptions.find((item) => item.value === authenticationType)?.label ||
          _({
            id: "EdQY6l" /* None */,
          })}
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
          <AuthenticationSettingsGroup>
            {authenticationType === "AUTH_TYPE_OAUTH" ? (
              <Stack space="2">
                <Stack mt="1" tone="body" textSize="sm">
                  <Trans
                    id="p_gs19" /* Set up your OAuth connection for this plugin. The user will need to authenticate before us... */
                  />
                </Stack>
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
              </Stack>
            ) : authenticationType === "AUTH_TYPE_API_KEY" ? (
              <Stack space="2" surface="warningNotice">
                <Stack weight="semibold">
                  <Trans id="CcJuiO" /* API Key Authentication */ />
                </Stack>
                <div>
                  <Trans
                    id="ELgLcF"
                    /* Use <0>User Settings</0> and <1>Variables</1> to setup API Key for this plugin (<2>learn h... */ components={{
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
                        id="C15I8F"
                        /* The plugin's users (you or someone else) will need to provide the API Key under the Settin... */ components={{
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
              </Stack>
            ) : null}
          </AuthenticationSettingsGroup>
        )}
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
