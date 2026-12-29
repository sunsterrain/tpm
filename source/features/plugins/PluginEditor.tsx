import { authTypeOptions } from "./pluginsHelpers.ts";

import { runHTTPAction } from "../chat/generation/runHTTPAction.ts";
import PluginImportAndValidation from "./PluginImportAndValidation.ts";
import { resolveVariableDefaults } from "./Toolbox.ts";
import { useLingui } from "@lingui/react";
import { useState, type MouseEvent } from "react";

import { usePluginDraft } from "./usePluginDraft.ts";
import { PluginEditorToolbar } from "./editor/PluginEditorToolbar.tsx";
import { PluginEditorSections } from "./editor/PluginEditorSections.tsx";
import { PluginPreviewColumn } from "./editor/PluginPreviewColumn.tsx";
import type { HttpAction } from "../../shared/types";

interface PluginEditorProps {
  plugin: any;
  onCanceled: (event: MouseEvent<any>) => void;
  onSaved: (event: any[]) => void;
  isAdmin?: boolean;
  loading?: boolean;
  httpActionTestFunction?: (httpActionToTest: HttpAction, options: Record<string, any>) => void;
  extraHTTPActionVariables?: any[];
  readOnly?: boolean;
  showTypingMindCustomAds?: boolean;
  isSystemPlugin?: boolean;
  onDuplicated?: () => void;
  sharedOAuthConnections?: any[];
}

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
}: PluginEditorProps) {
  const { i18n, _: translate } = useLingui();
  const authenticationTypeOptions = authTypeOptions.map(({ labelMsg, ...rest }) => ({
    ...rest,
    label: labelMsg ? i18n._(labelMsg) : rest.label,
  }));
  const [previewPlugin, setPreviewPlugin] = useState<any>(null);
  const [previewKey, setPreviewKey] = useState<any>(null);
  const tabList = [
    {
      id: "manually",
      label: translate("Interactive Editor"),
    },
    {
      id: "json",
      label: translate("JSON Editor"),
    },
  ];
  const [tabID, setTabID] = useState("manually");
  const draft = usePluginDraft({
    plugin,
    tabID,
    translate,
    onSaved,
    i18n,
    extraHTTPActionVariables,
    previewPlugin,
    setPreviewPlugin,
    setPreviewKey,
  });
  const { userSettingsJSON, hasUnsavedChanges, savePlugin } = draft;
  const runTestHttpAction = async (httpActionToTest: HttpAction, testVariables = {}) => {
    let parsedVariables;
    try {
      parsedVariables = userSettingsJSON && JSON.parse(userSettingsJSON);
    } catch (error) {
      throw Error(translate("User Settings must be a valid JSON."));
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
    <div className="space-y-6 px-0.5">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <PluginEditorSections
          isSystemPlugin={isSystemPlugin}
          plugin={plugin}
          tabList={tabList}
          tabID={tabID}
          setTabID={setTabID}
          loading={loading}
          readOnly={readOnly}
          translate={translate}
          authenticationTypeOptions={authenticationTypeOptions}
          sharedOAuthConnections={sharedOAuthConnections!}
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
      </div>
    </div>
  );
}
