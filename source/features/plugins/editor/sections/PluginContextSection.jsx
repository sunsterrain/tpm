import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.jsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.jsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.jsx";
import { MutedText } from "../../../../shared/ui/MutedText.jsx";
import { DynamicContextEndpointEditor } from "../../../agents/DynamicContextEndpointEditor.jsx";

/** Extra context the plugin gives the AI. */
export function PluginContextSection({
  dynamicContextEndpoints,
  _,
  setDynamicContextEndpoints,
  loading,
  readOnly,
  additionalVariables,
}) {
  return (
    <PluginsEditorSectionItem data-element-key="context">
      <SettingsSectionSummary title={<Trans id="M73whl" /* Context */ />}>
        {dynamicContextEndpoints.length ? (
          <Trans
            id="6ki7F2"
            /* {0} items */ values={{
              0: dynamicContextEndpoints.length,
            }}
          />
        ) : (
          _({
            id: "EdQY6l" /* None */,
          })
        )}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <MutedText>
          <Trans
            id="ChOctX" /* Provide additional context and instructions to the AI's context. This works in combination... */
          />
        </MutedText>
        <DynamicContextEndpointEditor
          showTips={false}
          defaultSource="static"
          dynamicContextEndpoints={dynamicContextEndpoints}
          setDynamicContextEndpoints={setDynamicContextEndpoints}
          hasCharacterIDVariable={false}
          disabled={loading || readOnly}
          additionalVariables={additionalVariables}
        />
      </IndentedFormSection>
    </PluginsEditorSectionItem>
  );
}
