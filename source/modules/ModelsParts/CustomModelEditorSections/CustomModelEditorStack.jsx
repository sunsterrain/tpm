import { Stack } from "../../components/ui/Stack.jsx";
import { ModelApiOptions } from "../CustomModelEditorViews/ModelApiOptions.jsx";
import { CustomModelCapabilitiesAutoCheckCheckbox } from "../CustomModelEditorViews/CustomModelCapabilitiesAutoCheckCheckbox.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { ModelHeaders } from "../CustomModelEditorViews/ModelHeaders.jsx";
export function CustomModelEditorStack({
  Component,
  _,
  formatExample: getExamplePlaceholder,
  renderDiv,
  getParameterGroup,
  enabled,
  capabilitiesAutoCheck,
  parameterDefinitions,
  locked,
  response,
  setEnabled,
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
  setFiltered,
  setPluginSupported,
  showClaudeBedrockOption,
  showProxyOptions,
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
  to,
  apiType,
  filteredHeaderRows,
  bodyRows,
  authType,
  filtered,
  pluginSupported,
  id,
}) {
  return (
    <Stack pt="4">
      {id === "authentication" ? (
        <ModelApiOptions
          apiType={apiType}
          setState={setAuthType}
          setFiltered={setFiltered}
          setApiType={setApiType}
          setSupportedParameters={setSupportedParameters}
          getParameterGroup={getParameterGroup}
          locked={locked}
          showClaudeBedrockOption={showClaudeBedrockOption}
          getExamplePlaceholder={getExamplePlaceholder}
          endpoint={endpoint}
          setEndpoint={setEndpoint}
          authType={authType}
          _={_}
          filtered={filtered}
        />
      ) : id === "capabilities" ? (
        <CustomModelCapabilitiesAutoCheckCheckbox
          capabilitiesAutoCheck={capabilitiesAutoCheck}
          setCapabilitiesAutoCheck={setCapabilitiesAutoCheck}
          locked={locked}
          _={_}
          tD={Component}
          enabled={systemMessageSupported}
          setState={setSystemMessageSupported}
          response={response}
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
          Q10={parameterDefinitions}
          getParameterGroup={getParameterGroup}
          apiType={apiType}
          to={to}
          setSupportedParameters={setSupportedParameters}
        />
      ) : id === "pricing" ? (
        <ResponsiveGrid
          columns={{
            base: 1,
            md: 2,
          }}
          gap={5}
          gapX={3}
        >
          {renderDiv({
            id: "prompt",
            label: _({
              id: "jEYe4x" /* Input price */,
            }),
          })}
          {renderDiv({
            id: "completion",
            label: _({
              id: "EgVu-4" /* Output price */,
            }),
          })}
          {renderDiv({
            id: "cache_creation",
            label: _({
              id: "l6s3wA" /* Cache write price */,
            }),
          })}
          {renderDiv({
            id: "cache_read",
            label: _({
              id: "YCXpaX" /* Cache read price */,
            }),
          })}
        </ResponsiveGrid>
      ) : id === "advanced" ? (
        <ModelHeaders
          filteredHeaderRows={filteredHeaderRows}
          _={_}
          locked={locked}
          setState={setFilteredHeaderRows}
          bodyRows={bodyRows}
          setBodyRows={setBodyRows}
          showProxyOptions={showProxyOptions}
          enabled={enabled}
          setEnabled={setEnabled}
          eQ={proxyExpiryHours}
          setProxyExpiryHours={setProxyExpiryHours}
        />
      ) : undefined}
    </Stack>
  );
}
