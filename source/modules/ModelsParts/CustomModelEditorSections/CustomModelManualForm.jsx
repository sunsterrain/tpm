import { Stack } from "../../components/ui/Stack.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { CustomModelEditorStack } from "./CustomModelEditorStack.jsx";
import { CustomModelIdInput } from "./CustomModelIdInput.jsx";
import { CustomModelOpenrouterApiKeyInput } from "./CustomModelOpenrouterApiKeyInput.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";
export function CustomModelManualForm({
  Component,
  _,
  callback: formatExample,
  callback11: submitCustomModel,
  callback14: testOrSaveCustomModel,
  renderDiv,
  callback2: setModelTitle,
  getParameterGroup,
  el,
  enabled,
  enabled2,
  filtered2,
  isFlag,
  handleClick,
  isDisabled,
  items2: parameterDefinitions,
  locked,
  models,
  response,
  selectedOrModels,
  setEnabled,
  setEnabled2,
  setFlag,
  setSelectedOrModels,
  setSrc,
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
  setText2: setText,
  setValue2: setValue,
  setValue3,
  setValue4,
  setValue5,
  setValue6,
  showClaudeBedrockOption,
  showDescriptionInput,
  showIconInput,
  showProxyOptions,
  src,
  visionSupported,
  pdfSupported,
  externalImageURLSupported,
  systemMessageSupported,
  streamOutputSupported,
  thinkingSupported,
  promptCachingSupported,
  providerTools,
  state18: proxyExpiryHours,
  id,
  endpoint,
  supportedParameters,
  apiType,
  filteredHeaderRows,
  bodyRows,
  state7: authType,
  filtered,
  pluginSupported,
  selectedTabID,
  uploadIconAsPublic,
  customModelDescription,
  contextLength,
  modelID,
  value5: jsonText,
  value6: openRouterAPIKey,
}) {
  return (
    <Stack pt="2">
      {id === "input-manually" ? (
        <form
          data-element-id="custom-model-manual-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            testOrSaveCustomModel();
          }}
        >
          <CustomModelIdInput
            _={_}
            callback={formatExample}
            callback2={setModelTitle}
            el={el}
            isFlag={isFlag}
            locked={locked}
            setFlag={setFlag}
            setSrc={setSrc}
            setValue2={setValue}
            setValue3={setValue3}
            setValue4={setValue4}
            showDescriptionInput={showDescriptionInput}
            showIconInput={showIconInput}
            src={src}
            uploadIconAsPublic={uploadIconAsPublic}
            customModelDescription={customModelDescription}
            contextLength={contextLength}
            modelID={modelID}
          />
          <Box line="slateGlassStrong" mt="4" borderBottom>
            <TabBar
              data-element-id="custom-model-section-tab-list"
              tabList={filtered2}
              selectedTab={filtered2.find((item) => item.id === selectedTabID)}
              setSelectedTab={(selectedTab) => setText(selectedTab.id)}
              disabled={locked}
              className="border-none -mb-0.5"
            />
          </Box>
          <CustomModelEditorStack
            Component={Component}
            _={_}
            callback={formatExample}
            renderDiv={renderDiv}
            getParameterGroup={getParameterGroup}
            enabled={enabled}
            enabled2={enabled2}
            items2={parameterDefinitions}
            locked={locked}
            response={response}
            setEnabled={setEnabled}
            setEnabled2={setEnabled2}
            setState10={setState}
            setState11={setState11}
            setState12={setState12}
            setState13={setState13}
            setState14={setState14}
            setState15={setState15}
            setState16={setState16}
            setState17={setState17}
            setState18={setState18}
            setState2={setState2}
            setState20={setState20}
            setState3={setState3}
            setState5={setState5}
            setState6={setState6}
            setState7={setState7}
            setState8={setState8}
            setState9={setState9}
            showClaudeBedrockOption={showClaudeBedrockOption}
            showProxyOptions={showProxyOptions}
            visionSupported={visionSupported}
            pdfSupported={pdfSupported}
            externalImageURLSupported={externalImageURLSupported}
            systemMessageSupported={systemMessageSupported}
            streamOutputSupported={streamOutputSupported}
            thinkingSupported={thinkingSupported}
            promptCachingSupported={promptCachingSupported}
            providerTools={providerTools}
            state18={proxyExpiryHours}
            endpoint={endpoint}
            to={supportedParameters}
            apiType={apiType}
            filteredHeaderRows={filteredHeaderRows}
            bodyRows={bodyRows}
            state7={authType}
            filtered={filtered}
            pluginSupported={pluginSupported}
            id={selectedTabID}
          />
        </form>
      ) : null}
      {id === "import-json" ? (
        <form
          data-element-id="custom-model-import-json-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            submitCustomModel();
          }}
        >
          <Stack space="4">
            <TextAreaField
              dir="ltr"
              data-element-id="custom-model-json-textarea"
              value={jsonText}
              onChange={(event) => setValue5(event.target.value)}
              name="json-file"
              id="json-file"
              variant="soft10"
              layout="filledInset"
              rounded="xl"
              fullWidth
              text="sm"
              leading="6"
              block
              mono
              className="p-4 placeholder:opacity-50"
              placeholder={_({
                id: "rcutoA" /* Enter your JSON content here */,
              })}
              rows={14}
            />
          </Stack>
        </form>
      ) : null}
      {id === "import-openrouter" ? (
        <CustomModelOpenrouterApiKeyInput
          _={_}
          handleClick={handleClick}
          isDisabled={isDisabled}
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
          setValue6={setValue6}
          value6={openRouterAPIKey}
        />
      ) : null}
    </Stack>
  );
}
