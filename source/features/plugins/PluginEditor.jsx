import { authTypeOptions } from "./pluginsHelpers.js";

import { runHTTPAction } from "../chat/generation/runHTTPAction.js";
import PluginImportAndValidation from "./PluginImportAndValidation.js";
import { resolveVariableDefaults } from "./Toolbox.js";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { usePluginDraft } from "./usePluginDraft.js";
import { PluginEditorToolbar } from "./editor/PluginEditorToolbar.jsx";
import { PluginEditorSections } from "./editor/PluginEditorSections.jsx";
import { PluginPreviewColumn } from "./editor/PluginPreviewColumn.jsx";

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
  const draft = usePluginDraft({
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
  const { userSettingsJSON, hasUnsavedChanges, savePlugin } = draft;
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
      <PluginEditorToolbar
        isAdmin={isAdmin}
        plugin={plugin}
        onCanceled={onCanceled}
        loading={loading}
        readOnly={readOnly}
        isSystemPlugin={isSystemPlugin}
        onDuplicated={onDuplicated}
        draft={draft}
      />
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
        mb="8"
      >
        <PluginEditorSections
          isSystemPlugin={isSystemPlugin}
          plugin={plugin}
          tabList={tabList}
          tabID={tabID}
          setTabID={setTabID}
          loading={loading}
          readOnly={readOnly}
          _={_}
          authenticationTypeOptions={authenticationTypeOptions}
          sharedOAuthConnections={sharedOAuthConnections}
          isAdmin={isAdmin}
          showTypingMindCustomAds={showTypingMindCustomAds}
          runTestHttpAction={runTestHttpAction}
          extraHTTPActionVariables={extraHTTPActionVariables}
          draft={draft}
        />
        <PluginPreviewColumn
          previewPlugin={previewPlugin}
          hasUnsavedChanges={hasUnsavedChanges}
          savePlugin={savePlugin}
          previewKey={previewKey}
        />
      </ResponsiveGrid>
    </Stack>
  );
}
