import { PluginsEditorSectionItem } from "../PluginsEditorSectionItem.tsx";
import { SettingsSectionSummary } from "../../ui/SettingsSectionSummary.tsx";
import { Trans } from "@lingui/react";
import { IndentedFormSection } from "../../ui/IndentedFormSection.tsx";

import { DynamicContextEndpointEditor } from "../../../agents/DynamicContextEndpointEditor.tsx";
import type { DynamicContextEndpoint, Translate } from "../../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import { HelpText } from "../../../../shared/ui/HelpText.tsx";

interface PluginContextSectionProps {
  dynamicContextEndpoints: DynamicContextEndpoint[];
  translate: Translate;
  setDynamicContextEndpoints: Dispatch<SetStateAction<DynamicContextEndpoint[]>>;
  loading: boolean;
  readOnly: boolean | undefined;
  additionalVariables: boolean;
}

/** Extra context the plugin gives the AI. */
export function PluginContextSection({
  dynamicContextEndpoints,
  translate,
  setDynamicContextEndpoints,
  loading,
  readOnly,
  additionalVariables,
}: PluginContextSectionProps) {
  return (
    <PluginsEditorSectionItem data-element-key="context">
      <SettingsSectionSummary title={<Trans id="Context" />}>
        {dynamicContextEndpoints.length ? (
          <Trans
            id="{0, plural, one {# item} other {# items}}"
            values={{
              0: dynamicContextEndpoints.length,
            }}
          />
        ) : (
          translate("None")
        )}
      </SettingsSectionSummary>
      <IndentedFormSection>
        <HelpText as="div">
          <Trans id="Provide additional context and instructions to the AI's context. This works in combination with the plugin's spec function description, you can use this to provide more detailed prompts or add real-time data even before the plugin is run. Plugin context will be added directly to the AI's context (system prompt) when the plugin is enabled for the conversation, even when the plugin is not running." />
        </HelpText>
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
