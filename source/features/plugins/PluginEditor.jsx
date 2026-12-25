import { PluginEditorActions } from "./PluginEditorActions.jsx";
import { BuiltInPluginActions } from "./BuiltInPluginActions.jsx";
import { PluginDetailsSection } from "./editor/sections/PluginDetailsSection.jsx";
import { PluginUserSettingsSection } from "./editor/sections/PluginUserSettingsSection.jsx";
import { PluginAuthenticationSection } from "./editor/sections/PluginAuthenticationSection.jsx";
import { PluginPermissionsSection } from "./editor/sections/PluginPermissionsSection.jsx";
import { PluginContextSection } from "./editor/sections/PluginContextSection.jsx";
import { PluginFunctionsSection } from "./editor/sections/PluginFunctionsSection.jsx";
import { PluginJsonSection } from "./editor/sections/PluginJsonSection.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { OpenBookIcon } from "../../shared/icons/OpenBookIcon.jsx";
import { PluginsEditorModeTab } from "./editor/PluginsEditorModeTab.jsx";
import { authTypeOptions } from "./pluginsHelpers.js";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";

import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { runHTTPAction } from "../chat/generation/runHTTPAction.js";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { resolveVariableDefaults } from "./Toolbox.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { PluginPreview } from "./PluginPreview.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import {
  NeedHelpCreatingPluginsRow,
  PreviewOutdatedRow,
  ShowPluginPreviewSection,
} from "./PluginEditorElements.jsx";
import { usePluginDraft } from "./usePluginDraft.js";

export function PluginEditor({
  plugin,
  onCanceled,
  onSaved,
  isAdmin,
  loading,
  httpActionTestFunction,
  extraHTTPActionVariables = [],
  readOnly,
  showTypingMindCustomAds = false,
  isSystemPlugin = false,
  onDuplicated,
  sharedOAuthConnections,
}) {
  const { i18n, _ } = useLingui();
  const authenticationTypeOptions = authTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [previewPlugin, setPreviewPlugin] = useState(null);
  const [previewKey, setPreviewKey] = useState(null);
  const tabList = [
    {
      id: "manually",
      label: _({
        id: "a9Ogao" /* Interactive Editor */,
      }),
    },
    {
      id: "json",
      label: _({
        id: "legu7S" /* JSON Editor */,
      }),
    },
  ];
  const [tabID, setTabID] = useState("manually");
  const {
    draftFunctions,
    setDraftFunctions,
    permissions,
    setPermissions,
    pluginTitle,
    setPluginTitle,
    editedIconURL,
    setEditedIconURL,
    draftOverview,
    setDraftOverview,
    userSettingsJSON,
    setUserSettingsJSON,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    draftAuthenticationType,
    setDraftAuthenticationType,
    oauthConfig,
    setOauthConfig,
    sharedOAuthConnectionID,
    setSharedOAuthConnectionID,
    error,
    setError,
    pluginFunctionID,
    setPluginFunctionID,
    pluginJSON,
    setPluginJSON,
    links,
    resolvedFunctions,
    saveBuiltPlugin,
    additionalVariables,
    hasUnsavedChanges,
    savePlugin,
  } = usePluginDraft({
    plugin,
    tabID,
    _,
    onSaved,
    i18n,
    extraHTTPActionVariables,
    previewPlugin,
    setPreviewPlugin,
    setPreviewKey,
  });
  const runTestHttpAction = async (httpActionToTest, testVariables = {}) => {
    let parsedVariables;
    try {
      parsedVariables = userSettingsJSON && JSON.parse(userSettingsJSON);
    } catch (error) {
      throw Error(
        _({
          id: "D3udar" /* User Settings must be a valid JSON. */,
        }),
      );
    }
    const options = {
      ...resolveVariableDefaults({}, parsedVariables || []),
      ...testVariables,
    };
    PluginImportAndValidation.validateHTTPAction(httpActionToTest);
    return httpActionTestFunction
      ? await httpActionTestFunction(httpActionToTest, options)
      : await runHTTPAction(httpActionToTest, options);
  };
  return (
    <Stack space="6" px="0.5">
      <WrappingRow align="center" justify="between" gap="3">
        <NeedHelpCreatingPluginsRow>
          <OpenBookIcon className="w-4 h-4 shrink-0" />
          <span>
            <Trans id="KwhrYp" /* Need help creating plugins? */ />
          </span>
          <InlineLink
            data-element-id="plugins-editor-docs-link"
            href={links?.pluginsDocs || "/plugins-docs"}
            target="_blank"
            rel="noreferrer"
          >
            <Trans id="MWCRtg" /* Read Developer Documentation */ />
          </InlineLink>
        </NeedHelpCreatingPluginsRow>
        {isAdmin ? (
          <PluginEditorActions
            error={error}
            plugin={plugin}
            onCanceled={onCanceled}
            onSave={saveBuiltPlugin}
            loading={loading}
            readOnly={readOnly}
            isAdmin={isAdmin}
          />
        ) : (
          <>
            <BuiltInPluginActions
              isSystemPlugin={isSystemPlugin}
              plugin={plugin}
              onDuplicated={onDuplicated}
              onCanceled={onCanceled}
              onSave={saveBuiltPlugin}
            />
            {error ? (
              <Stack fullWidth className={joinClassNames(ERROR_NOTICE_CLASS)}>
                {error}
              </Stack>
            ) : null}
          </>
        )}
      </WrappingRow>
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
        mb="8"
      >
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
        <Stack fullWidth className="min-h-[calc(100vh-50px)]" pb="2">
          <Column fullHeight gap="4">
            <Box tone="strong" textSize="base" weight="semibold">
              <Trans id="A7RLct" /* Test & preview */ />
            </Box>
            {previewPlugin ? (
              <Stack position="relative" grow className="min-h-[calc(100vh-50px)]">
                {hasUnsavedChanges ? (
                  <PreviewOutdatedRow>
                    <Text tone="amber" weight="semibold">
                      <Trans id="ZSVW8C" /* Preview outdated */ />
                    </Text>
                    <ThemedButton
                      data-element-id="plugins-editor-refresh-preview-button"
                      theme="light-slate"
                      onClick={savePlugin}
                    >
                      <RefreshIcon className="w-4 h-4" />
                      <span>
                        <Trans id="HpK_8d" /* Reload */ />
                      </span>
                    </ThemedButton>
                  </PreviewOutdatedRow>
                ) : null}
                <PluginPreview plugin={previewPlugin} key={previewKey} />
              </Stack>
            ) : (
              <ShowPluginPreviewSection>
                <ThemedButton
                  data-element-id="plugins-editor-show-preview-button"
                  theme="slate"
                  onClick={savePlugin}
                >
                  <Trans id="Ytze2W" /* Show plugin preview */ />
                </ThemedButton>
              </ShowPluginPreviewSection>
            )}
          </Column>
        </Stack>
      </ResponsiveGrid>
    </Stack>
  );
}
