import { Stack } from "../../components/ui/Stack.jsx";
import { ModelApiOptions } from "../CustomModelEditorViews/ModelApiOptions.jsx";
import { CustomModelCapabilitiesAutoCheckCheckbox } from "../CustomModelEditorViews/CustomModelCapabilitiesAutoCheckCheckbox.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { ModelHeaders } from "../CustomModelEditorViews/ModelHeaders.jsx";
export function CustomModelEditorStack({
  Component,
  _,
  callback: getExamplePlaceholder,
  renderDiv,
  getParameterGroup,
  enabled,
  enabled2,
  items2: parameterDefinitions,
  locked,
  response,
  setEnabled,
  setEnabled2,
  setState10: setState,
  setState11,
  setState12,
  setState13,
  setState14,
  setState15,
  setState16,
  setState17,
  setState18,
  setState2,
  setState20,
  setState3,
  setState5,
  setState6,
  setState7,
  setState8,
  setState9,
  showClaudeBedrockOption,
  showProxyOptions,
  visionSupported: enabled3,
  pdfSupported: enabled4,
  externalImageURLSupported: enabled5,
  systemMessageSupported: enabled6,
  streamOutputSupported: enabled7,
  thinkingSupported: enabled8,
  promptCachingSupported: enabled9,
  providerTools,
  state18: proxyExpiryHours,
  endpoint,
  to,
  apiType,
  filteredHeaderRows,
  bodyRows,
  state7: authType,
  filtered,
  pluginSupported: enabled10,
  id,
}) {
  return (
    <Stack pt="4">
      {id === "authentication" ? (
        <ModelApiOptions
          apiType={apiType}
          setState={setState7}
          setState2={setState8}
          setState3={setState3}
          setState4={setState20}
          getParameterGroup={getParameterGroup}
          locked={locked}
          showClaudeBedrockOption={showClaudeBedrockOption}
          getExamplePlaceholder={getExamplePlaceholder}
          endpoint={endpoint}
          setState5={setState2}
          authType={authType}
          _={_}
          filtered={filtered}
        />
      ) : id === "capabilities" ? (
        <CustomModelCapabilitiesAutoCheckCheckbox
          enabled2={enabled2}
          setEnabled2={setEnabled2}
          locked={locked}
          _={_}
          tD={Component}
          enabled={enabled6}
          setState={setState13}
          response={response}
          enabled3={enabled7}
          setState2={setState14}
          enabled4={enabled10}
          setState3={setState9}
          enabled5={enabled3}
          setState4={setState}
          enabled6={enabled4}
          setState5={setState11}
          enabled7={enabled5}
          setState6={setState12}
          enabled8={enabled8}
          setState7={setState15}
          enabled9={enabled9}
          setState8={setState16}
          providerTools={providerTools}
          setState9={setState17}
          Q10={parameterDefinitions}
          getParameterGroup={getParameterGroup}
          apiType={apiType}
          to={to}
          setState10={setState20}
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
          setState={setState5}
          bodyRows={bodyRows}
          setState2={setState6}
          showProxyOptions={showProxyOptions}
          enabled={enabled}
          setEnabled={setEnabled}
          eQ={proxyExpiryHours}
          setState3={setState18}
        />
      ) : undefined}
    </Stack>
  );
}
