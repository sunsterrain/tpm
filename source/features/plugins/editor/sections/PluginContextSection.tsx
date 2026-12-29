import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";
import { MutedText } from "../../../../shared/ui/MutedText.tsx";
import { DynamicContextEndpointEditor } from "../../../agents/DynamicContextEndpointEditor.tsx";
import type { DynamicContextEndpoint, Translate } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginContextSectionProps {
  dynamicContextEndpoints: DynamicContextEndpoint[];
  _: Translate;
  setDynamicContextEndpoints: Dispatch<SetStateAction<DynamicContextEndpoint[]>>;
  loading: boolean;
  readOnly: boolean | undefined;
  additionalVariables: boolean;
}

/** Extra context the plugin gives the AI. */
export function PluginContextSection({
  dynamicContextEndpoints,
  _,
  setDynamicContextEndpoints,
  loading,
  readOnly,
  additionalVariables,
}: PluginContextSectionProps) {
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
