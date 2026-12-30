import type { Translate } from "../../../shared/types";

import { ModelApiOptions } from "./ModelApiOptions.tsx";
import { CustomModelCapabilitiesSection } from "./CustomModelCapabilitiesSection.tsx";

import { CustomModelPricingSection } from "./CustomModelPricingSection.tsx";
import { ModelHeaders } from "./ModelHeaders.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

interface CustomModelEditorStackProps {
  form: ReturnType<typeof useCustomModelForm>;
  translate: Translate;
  getExamplePlaceholder: (example: string) => void;
  parameterDefinitions: { id: string; title: string; description: string }[];
  locked: boolean;
  showClaudeBedrockOption: boolean;
  showProxyOptions: boolean;
}

export function CustomModelEditorStack({
  form,
  translate,
  getExamplePlaceholder,
  parameterDefinitions,
  locked,
  showClaudeBedrockOption,
  showProxyOptions,
}: CustomModelEditorStackProps) {
  const {
    getParameterGroup,
    usesTypingMindProxy,
    setUsesTypingMindProxy,
    setProxyExpiryHours,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setAuthHeaderRows,
    proxyExpiryHours,
    endpoint,
    apiType,
    filteredHeaderRows,
    bodyRows,
    authType,
    authHeaderRows,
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
          form={form}
          locked={locked}
          parameterDefinitions={parameterDefinitions}
        />
      )}
      {selectedTabID === "pricing" && <CustomModelPricingSection form={form} locked={locked} />}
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
