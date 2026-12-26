import { PluginsEditorModeTab } from "./PluginsEditorModeTab.jsx";
import { PluginDetailsSection } from "./sections/PluginDetailsSection.jsx";
import { PluginUserSettingsSection } from "./sections/PluginUserSettingsSection.jsx";
import { PluginAuthenticationSection } from "./sections/PluginAuthenticationSection.jsx";
import { PluginPermissionsSection } from "./sections/PluginPermissionsSection.jsx";
import { PluginContextSection } from "./sections/PluginContextSection.jsx";
import { PluginFunctionsSection } from "./sections/PluginFunctionsSection.jsx";
import { PluginJsonSection } from "./sections/PluginJsonSection.jsx";

/** The sections of the plugin editor, in the interactive tab and the JSON tab. */
export function PluginEditorSections({
  isSystemPlugin,
  plugin,
  tabList,
  tabID,
  setTabID,
  loading,
  readOnly,
  _,
  authenticationTypeOptions,
  sharedOAuthConnections,
  isAdmin,
  showTypingMindCustomAds,
  runTestHttpAction,
  extraHTTPActionVariables,
  draft,
}) {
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
      loading={loading}
      details={
        <PluginDetailsSection
          loading={loading}
          readOnly={readOnly}
          _={_}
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
          _={_}
          links={links}
          setUserSettingsJSON={setUserSettingsJSON}
          loading={loading}
          readOnly={readOnly}
        />
      }
      authentication={
        <PluginAuthenticationSection
          authenticationTypeOptions={authenticationTypeOptions}
          authenticationType={draftAuthenticationType}
          _={_}
          setDraftAuthenticationType={setDraftAuthenticationType}
          loading={loading}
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
          _={_}
          setPermissions={setPermissions}
          loading={loading}
          readOnly={readOnly}
        />
      }
      context={
        <PluginContextSection
          dynamicContextEndpoints={dynamicContextEndpoints}
          _={_}
          setDynamicContextEndpoints={setDynamicContextEndpoints}
          loading={loading}
          readOnly={readOnly}
          additionalVariables={additionalVariables}
        />
      }
      functions={
        <PluginFunctionsSection
          getPluginFunctions={resolvedFunctions}
          loading={loading}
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
