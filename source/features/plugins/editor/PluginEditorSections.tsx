import { PluginsEditorModeTab } from "./PluginsEditorModeTab.tsx";
import { PluginDetailsSection } from "./sections/PluginDetailsSection.tsx";
import { PluginUserSettingsSection } from "./sections/PluginUserSettingsSection.tsx";
import { PluginAuthenticationSection } from "./sections/PluginAuthenticationSection.tsx";
import { PluginPermissionsSection } from "./sections/PluginPermissionsSection.tsx";
import { PluginContextSection } from "./sections/PluginContextSection.tsx";
import { PluginFunctionsSection } from "./sections/PluginFunctionsSection.tsx";
import { PluginJsonSection } from "./sections/PluginJsonSection.tsx";
import type { Plugin, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginEditorSectionsProps {
  isSystemPlugin: boolean;
  plugin: Plugin;
  tabList: { id: string; label: string }[];
  tabID: string;
  setTabID: Dispatch<SetStateAction<string>>;
  loading: boolean | undefined;
  readOnly: boolean | undefined;
  translate: Translate;
  authenticationTypeOptions: { label: string; value: string }[];
  sharedOAuthConnections: any[];
  isAdmin: boolean | undefined;
  showTypingMindCustomAds: boolean;
  runTestHttpAction: (httpActionToTest: any, testVariables?: {}) => Promise<string | void>;
  extraHTTPActionVariables: any[];
  draft: any;
}

/** The sections of the plugin editor, in the interactive tab and the JSON tab. */
export function PluginEditorSections({
  isSystemPlugin,
  plugin,
  tabList,
  tabID,
  setTabID,
  loading,
  readOnly,
  translate,
  authenticationTypeOptions,
  sharedOAuthConnections,
  isAdmin,
  showTypingMindCustomAds,
  runTestHttpAction,
  extraHTTPActionVariables,
  draft,
}: PluginEditorSectionsProps) {
  const {
    pluginTitle,
    setPluginTitle,
    editedIconURL,
    setEditedIconURL,
    draftOverview,
    setDraftOverview,
    userSettingsJSON,
    links,
    setUserSettingsJSON,
    draftAuthenticationType,
    setDraftAuthenticationType,
    oauthConfig,
    setOauthConfig,
    setSharedOAuthConnectionID,
    sharedOAuthConnectionID,
    permissions,
    setPermissions,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    additionalVariables,
    resolvedFunctions,
    pluginFunctionID,
    draftFunctions,
    setDraftFunctions,
    setPluginFunctionID,
    pluginJSON,
    setPluginJSON,
    error,
    setError,
  } = draft;
  return (
    <PluginsEditorModeTab
      isSystemPlugin={isSystemPlugin}
      plugin={plugin}
      tabList={tabList}
      tabID={tabID}
      setTabID={setTabID}
      loading={loading!}
      details={
        <PluginDetailsSection
          loading={loading!}
          readOnly={readOnly}
          translate={translate}
          pluginTitle={pluginTitle}
          setPluginTitle={setPluginTitle}
          iconURL={editedIconURL}
          setIconURL={setEditedIconURL}
          overviewMarkdown={draftOverview}
          setDraftOverview={setDraftOverview}
        />
      }
      userSettings={
        <PluginUserSettingsSection
          userSettingsJSON={userSettingsJSON}
          translate={translate}
          links={links}
          setUserSettingsJSON={setUserSettingsJSON}
          loading={loading!}
          readOnly={readOnly}
        />
      }
      authentication={
        <PluginAuthenticationSection
          authenticationTypeOptions={authenticationTypeOptions}
          authenticationType={draftAuthenticationType}
          translate={translate}
          setDraftAuthenticationType={setDraftAuthenticationType}
          loading={loading!}
          readOnly={readOnly}
          links={links}
          oauthConfig={oauthConfig}
          setOauthConfig={setOauthConfig}
          setSharedOAuthConnectionID={setSharedOAuthConnectionID}
          sharedOAuthConnectionID={sharedOAuthConnectionID}
          sharedOAuthConnections={sharedOAuthConnections}
          isAdmin={isAdmin}
          showTypingMindCustomAds={showTypingMindCustomAds}
        />
      }
      permissionList={
        <PluginPermissionsSection
          permissions={permissions}
          translate={translate}
          setPermissions={setPermissions}
          loading={loading!}
          readOnly={readOnly}
        />
      }
      context={
        <PluginContextSection
          dynamicContextEndpoints={dynamicContextEndpoints}
          translate={translate}
          setDynamicContextEndpoints={setDynamicContextEndpoints}
          loading={loading!}
          readOnly={readOnly}
          additionalVariables={additionalVariables}
        />
      }
      functions={
        <PluginFunctionsSection
          getPluginFunctions={resolvedFunctions}
          loading={loading!}
          readOnly={readOnly}
          additionalVariables={additionalVariables}
          links={links}
          runTestHttpAction={runTestHttpAction}
          pluginFunctionID={pluginFunctionID}
          pluginFunctions={draftFunctions}
          setDraftFunctions={setDraftFunctions}
          setPluginFunctionID={setPluginFunctionID}
        />
      }
      jsonEditor={
        <PluginJsonSection
          pluginJSON={pluginJSON}
          setPluginJSON={setPluginJSON}
          error={error}
          setError={setError}
          extraHTTPActionVariables={extraHTTPActionVariables}
          runTestHttpAction={runTestHttpAction}
        />
      }
    />
  );
}
