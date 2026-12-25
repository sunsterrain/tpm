import { Stack } from "../../components/ui/Stack.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { CustomModelEditorStack } from "./CustomModelEditorStack.jsx";
import { CustomModelIdInput } from "./CustomModelIdInput.jsx";
import { CustomModelOpenrouterApiKeyInput } from "./CustomModelOpenrouterApiKeyInput.jsx";
import { Box } from "../../components/ui/Box.jsx";

import { CustomModelJsonText } from "./CustomModelManualFormElements.jsx";
export function CustomModelManualForm({
  Component,
  _,
  formatExample,
  submitCustomModel,
  testOrSaveCustomModel,
  renderDiv,
  setModelTitle,
  getParameterGroup,
  el,
  enabled,
  capabilitiesAutoCheck,
  tabList,
  isFlag,
  handleClick,
  isDisabled,
  parameterDefinitions,
  locked,
  models,
  response,
  selectedOrModels,
  setEnabled,
  setCapabilitiesAutoCheck,
  setIsFlag,
  setSelectedOrModels,
  setSrc,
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
  setSelectedTabID,
  setCustomModelDescription,
  setContextLength,
  setModelID,
  setJsonText,
  setOpenRouterAPIKey,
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
  proxyExpiryHours,
  id,
  endpoint,
  supportedParameters,
  apiType,
  filteredHeaderRows,
  bodyRows,
  authType,
  filtered,
  pluginSupported,
  selectedTabID,
  uploadIconAsPublic,
  customModelDescription,
  contextLength,
  modelID,
  jsonText,
  openRouterAPIKey,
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
            formatExample={formatExample}
            setModelTitle={setModelTitle}
            el={el}
            isFlag={isFlag}
            locked={locked}
            setIsFlag={setIsFlag}
            setSrc={setSrc}
            setCustomModelDescription={setCustomModelDescription}
            setContextLength={setContextLength}
            setModelID={setModelID}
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
              tabList={tabList}
              selectedTab={tabList.find((item) => item.id === selectedTabID)}
              setSelectedTab={(selectedTab) => setSelectedTabID(selectedTab.id)}
              disabled={locked}
              className="border-none -mb-0.5"
            />
          </Box>
          <CustomModelEditorStack
            Component={Component}
            _={_}
            formatExample={formatExample}
            renderDiv={renderDiv}
            getParameterGroup={getParameterGroup}
            enabled={enabled}
            capabilitiesAutoCheck={capabilitiesAutoCheck}
            parameterDefinitions={parameterDefinitions}
            locked={locked}
            response={response}
            setEnabled={setEnabled}
            setCapabilitiesAutoCheck={setCapabilitiesAutoCheck}
            setVisionSupported={setVisionSupported}
            setPdfSupported={setPdfSupported}
            setExternalImageURLSupported={setExternalImageURLSupported}
            setSystemMessageSupported={setSystemMessageSupported}
            setStreamOutputSupported={setStreamOutputSupported}
            setThinkingSupported={setThinkingSupported}
            setPromptCachingSupported={setPromptCachingSupported}
            setProviderTools={setProviderTools}
            setProxyExpiryHours={setProxyExpiryHours}
            setEndpoint={setEndpoint}
            setSupportedParameters={setSupportedParameters}
            setApiType={setApiType}
            setFilteredHeaderRows={setFilteredHeaderRows}
            setBodyRows={setBodyRows}
            setAuthType={setAuthType}
            setFiltered={setFiltered}
            setPluginSupported={setPluginSupported}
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
            proxyExpiryHours={proxyExpiryHours}
            endpoint={endpoint}
            to={supportedParameters}
            apiType={apiType}
            filteredHeaderRows={filteredHeaderRows}
            bodyRows={bodyRows}
            authType={authType}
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
            <CustomModelJsonText
              dir="ltr"
              data-element-id="custom-model-json-textarea"
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              name="json-file"
              id="json-file"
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
          setOpenRouterAPIKey={setOpenRouterAPIKey}
          openRouterAPIKey={openRouterAPIKey}
        />
      ) : null}
    </Stack>
  );
}
