import type { Translate } from "../../../shared/types";
import type { ReactNode } from "react";

import { ModelApiOptions } from "./ModelApiOptions.tsx";
import { CustomModelCapabilitiesSection } from "./CustomModelCapabilitiesSection.tsx";

import { ModelHeaders } from "./ModelHeaders.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

interface CustomModelEditorStackProps {
  form: ReturnType<typeof useCustomModelForm>;
  renderCapabilityCheckbox: (args: Record<string, any> | any[]) => ReactNode;
  translate: Translate;
  getExamplePlaceholder: (example: string) => void;
  renderCostField: (value: { id: string; label: string }) => any;
  parameterDefinitions: { id: string; title: string; description: string }[];
  locked: boolean;
  showClaudeBedrockOption: boolean;
  showProxyOptions: boolean;
}

export function CustomModelEditorStack({
  form,
  renderCapabilityCheckbox,
  translate,
  getExamplePlaceholder,
  renderCostField,
  parameterDefinitions,
  locked,
  showClaudeBedrockOption,
  showProxyOptions,
}: CustomModelEditorStackProps) {
  const {
    getParameterGroup,
    usesTypingMindProxy,
    capabilitiesAutoCheck,
    testResponse,
    setUsesTypingMindProxy,
    setCapabilitiesAutoCheck,
    setVisionSupported,
    setPdfSupported,
    setExternalImageURLSupported,
    setSystemMessageSupported,
    setStreamOutputSupported,
    setThinkingSupported,
    setPromptCachingSupported,
    setProviderTools,
    setProxyExpiryHours,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    setPluginSupported,
    visionSupported,
    pdfSupported,
    externalImageURLSupported,
    systemMessageSupported,
    streamOutputSupported,
    thinkingSupported,
    promptCachingSupported,
    providerTools,
    proxyExpiryHours,
    endpoint,
    supportedParameters,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    authHeaderRows,
    pluginSupported,
    selectedTabID,
  } = form;

  return (
    <div className="pt-4">
      {selectedTabID === "authentication" && (
        <ModelApiOptions
          apiType={apiType}
          setAuthType={setAuthType}
          setAuthHeaderRows={setAuthHeaderRows}
          setApiType={setApiType}
          setSupportedParameters={setSupportedParameters}
          getParameterGroup={getParameterGroup}
          locked={locked}
          showClaudeBedrockOption={showClaudeBedrockOption}
          getExamplePlaceholder={getExamplePlaceholder}
          endpoint={endpoint}
          setEndpoint={setEndpoint}
          authType={authType}
          translate={translate}
          authHeaderRows={authHeaderRows}
        />
      )}
      {selectedTabID === "capabilities" && (
        <CustomModelCapabilitiesSection
          capabilitiesAutoCheck={capabilitiesAutoCheck}
          setCapabilitiesAutoCheck={setCapabilitiesAutoCheck}
          locked={locked}
          translate={translate}
          renderCapabilityCheckbox={renderCapabilityCheckbox}
          systemMessageSupported={systemMessageSupported}
          setSystemMessageSupported={setSystemMessageSupported}
          testResponse={testResponse}
          streamOutputSupported={streamOutputSupported}
          setStreamOutputSupported={setStreamOutputSupported}
          pluginSupported={pluginSupported}
          setPluginSupported={setPluginSupported}
          visionSupported={visionSupported}
          setVisionSupported={setVisionSupported}
          pdfSupported={pdfSupported}
          setPdfSupported={setPdfSupported}
          externalImageURLSupported={externalImageURLSupported}
          setExternalImageURLSupported={setExternalImageURLSupported}
          thinkingSupported={thinkingSupported}
          setThinkingSupported={setThinkingSupported}
          promptCachingSupported={promptCachingSupported}
          setPromptCachingSupported={setPromptCachingSupported}
          providerTools={providerTools}
          setProviderTools={setProviderTools}
          parameterDefinitions={parameterDefinitions}
          getParameterGroup={getParameterGroup}
          apiType={apiType}
          supportedParameters={supportedParameters}
          setSupportedParameters={setSupportedParameters}
        />
      )}
      {selectedTabID === "pricing" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 gap-x-3">
          {renderCostField({
            id: "prompt",
            label: translate("Input price"),
          })}
          {renderCostField({
            id: "completion",
            label: translate("Output price"),
          })}
          {renderCostField({
            id: "cache_creation",
            label: translate("Cache write price"),
          })}
          {renderCostField({
            id: "cache_read",
            label: translate("Cache read price"),
          })}
        </div>
      )}
      {selectedTabID === "advanced" && (
        <ModelHeaders
          headerRows={filteredHeaderRows}
          translate={translate}
          locked={locked}
          setHeaderRows={setFilteredHeaderRows}
          bodyRows={bodyRows}
          setBodyRows={setBodyRows}
          showProxyOptions={showProxyOptions}
          usesTypingMindProxy={usesTypingMindProxy}
          setUsesTypingMindProxy={setUsesTypingMindProxy}
          proxyExpiryHours={proxyExpiryHours}
          setProxyExpiryHours={setProxyExpiryHours}
        />
      )}
    </div>
  );
}
