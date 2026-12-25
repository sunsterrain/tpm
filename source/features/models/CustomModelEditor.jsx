import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { modelInputClasses } from "./modelsHelpers.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { addSelectedModels } from "./customModel/addSelectedModels.js";
import { component } from "./customModel/component.jsx";
import { CustomModelDocsLink } from "./customModel/CustomModelDocsLink.jsx";
import { CustomModelManualForm } from "./customModel/CustomModelManualForm.jsx";
import { getModelEditorOptions } from "./customModel/getModelEditorOptions.js";
import { useCustomModelEditorHandleClick } from "./customModel/useCustomModelEditorHandleClick.js";
import { ModelFieldLabel } from "../../shared/ui/blocks/ModelFieldLabel.jsx";
import { FieldAffix } from "../../shared/ui/layout/FieldAffix.jsx";
import {
  CustomModelActions,
  CustomModelRequestNote,
} from "./CustomModelEditorElements.jsx";

export function CustomModelEditor({
  onClose,
  customModel,
  onAdd,
  onUpdate,
  error,
  loading,
  showIconInput,
  showDescriptionInput,
  showBrowserRequestMessage,
  runTestFromServer,
  showPricingInput,
  showClaudeBedrockOption = true,
  showProxyOptions = true,
  uploadIconAsPublic,
}) {
  const { i18n, _ } = useLingui();
  const formatExample = (example) =>
    _({
      id: "xTs9ek" /* e.g., {example} */,
      values: {
        example,
      },
    });
  const { items, parameterDefinitions } = getModelEditorOptions({
    _,
  });
  const [locked, setLocked] = useState(false);
  const [isFlag, setIsFlag] = useState(false);
  const {
    handleSaveCustomModel: submitCustomModel,
    testOrSaveCustomModel,
    setModelTitle,
    getParameterGroup,
    divRef,
    el: modelTitle,
    enabled,
    capabilitiesAutoCheck,
    isAutoCheckInitiallyOn,
    tabList,
    isAddingModels,
    handleClick,
    isDisabled,
    isExistingModel,
    models,
    modelPricingEntry,
    response,
    selectedOrModels,
    setEnabled,
    setCapabilitiesAutoCheck,
    setIsAddingModels,
    setModels,
    setRecord,
    setResponse,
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
    setId,
    setEndpoint,
    setSupportedParameters,
    setApiType,
    setUseProxy,
    setFilteredHeaderRows,
    setBodyRows,
    setAuthType,
    setFiltered,
    setPluginSupported,
    setText,
    setSelectedTabID,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    setJsonText,
    setOpenRouterAPIKey,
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
    text,
    selectedTabID,
    customModelDescription,
    contextLength,
    modelID,
    jsonText,
    openRouterAPIKey,
  } = useCustomModelEditorHandleClick({
    _,
    customModel,
    error,
    i18n,
    items,
    onAdd,
    onClose,
    onUpdate,
    runTestFromServer,
    setLocked,
    showPricingInput,
    showProxyOptions,
  });
  const handleClick2 = () =>
    addSelectedModels({
      i18n,
      onAdd,
      onClose,
      selectedOrModels,
      setIsAddingModels,
      setText,
      showPricingInput,
      openRouterAPIKey,
    });
  const renderDiv = ({ id, label }) => (
    <div>
      <ModelFieldLabel>{label}</ModelFieldLabel>
      <Stack position="relative">
        <FieldAffix ps="3" insetTo="start">
          <Text tone="captionGray">$</Text>
        </FieldAffix>
        <input
          data-element-id="custom-model-pricing-input"
          data-element-key={id}
          type="text"
          placeholder="0.00"
          className={joinClassNames(
            modelInputClasses,
            "!ps-7 !pe-[112px] min-w-[80px]",
          )}
          autoComplete="off"
          value={modelPricingEntry[id]}
          onChange={(event) =>
            setRecord((previousRecord) => ({
              ...previousRecord,
              [id]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <FieldAffix pe="3" insetTo="end">
          <Text tone="captionGray" scale="xs">
            <Trans id="Ks7fJG" /* / 1M tokens */ />
          </Text>
        </FieldAffix>
      </Stack>
    </div>
  );
  const Component = (...args) =>
    component(
      {
        _,
        capabilitiesAutoCheck,
        locked,
        response,
      },
      ...args,
    );
  return (
    <Stack position="relative">
      <CustomModelDocsLink
        _={_}
        setModelTitle={setModelTitle}
        getParameterGroup={getParameterGroup}
        isAutoCheckInitiallyOn={isAutoCheckInitiallyOn}
        isAddingModels={isAddingModels}
        isDisabled={isDisabled}
        isExistingModel={isExistingModel}
        items={items}
        locked={locked}
        setEnabled={setEnabled}
        setCapabilitiesAutoCheck={setCapabilitiesAutoCheck}
        setModels={setModels}
        setRecord={setRecord}
        setResponse={setResponse}
        setSelectedOrModels={setSelectedOrModels}
        setSrc={setSrc}
        setExternalImageURLSupported={setExternalImageURLSupported}
        setProxyExpiryHours={setProxyExpiryHours}
        setId={setId}
        setEndpoint={setEndpoint}
        setSupportedParameters={setSupportedParameters}
        setApiType={setApiType}
        setUseProxy={setUseProxy}
        setFilteredHeaderRows={setFilteredHeaderRows}
        setBodyRows={setBodyRows}
        setAuthType={setAuthType}
        setFiltered={setFiltered}
        setText={setText}
        setSelectedTabID={setSelectedTabID}
        setCustomModelDescription={setCustomModelDescription}
        setContextLength={setContextLength}
        setModelID={setModelID}
        setJsonText={setJsonText}
        setOpenRouterAPIKey={setOpenRouterAPIKey}
        id={id}
      />
      <CustomModelManualForm
        Component={Component}
        _={_}
        formatExample={formatExample}
        submitCustomModel={submitCustomModel}
        testOrSaveCustomModel={testOrSaveCustomModel}
        renderDiv={renderDiv}
        setModelTitle={setModelTitle}
        getParameterGroup={getParameterGroup}
        el={modelTitle}
        enabled={enabled}
        capabilitiesAutoCheck={capabilitiesAutoCheck}
        tabList={tabList}
        isFlag={isFlag}
        handleClick={handleClick}
        isDisabled={isDisabled}
        parameterDefinitions={parameterDefinitions}
        locked={locked}
        models={models}
        response={response}
        selectedOrModels={selectedOrModels}
        setEnabled={setEnabled}
        setCapabilitiesAutoCheck={setCapabilitiesAutoCheck}
        setIsFlag={setIsFlag}
        setSelectedOrModels={setSelectedOrModels}
        setSrc={setSrc}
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
        setSelectedTabID={setSelectedTabID}
        setCustomModelDescription={setCustomModelDescription}
        setContextLength={setContextLength}
        setModelID={setModelID}
        setJsonText={setJsonText}
        setOpenRouterAPIKey={setOpenRouterAPIKey}
        showClaudeBedrockOption={showClaudeBedrockOption}
        showDescriptionInput={showDescriptionInput}
        showIconInput={showIconInput}
        showProxyOptions={showProxyOptions}
        src={src}
        visionSupported={visionSupported}
        pdfSupported={pdfSupported}
        externalImageURLSupported={externalImageURLSupported}
        systemMessageSupported={systemMessageSupported}
        streamOutputSupported={streamOutputSupported}
        thinkingSupported={thinkingSupported}
        promptCachingSupported={promptCachingSupported}
        providerTools={providerTools}
        proxyExpiryHours={proxyExpiryHours}
        id={id}
        endpoint={endpoint}
        supportedParameters={supportedParameters}
        apiType={apiType}
        filteredHeaderRows={filteredHeaderRows}
        bodyRows={bodyRows}
        authType={authType}
        filtered={filtered}
        pluginSupported={pluginSupported}
        selectedTabID={selectedTabID}
        uploadIconAsPublic={uploadIconAsPublic}
        customModelDescription={customModelDescription}
        contextLength={contextLength}
        modelID={modelID}
        jsonText={jsonText}
        openRouterAPIKey={openRouterAPIKey}
      />
      {showBrowserRequestMessage ? (
        <CustomModelRequestNote>
          <Trans
            id="lY4_S_" /* Requests to the endpoint are sent directly from the browser. Make sure your endpoint is co... */
          />
        </CustomModelRequestNote>
      ) : null}
      <CustomModelActions ref={divRef}>
        {text ? (
          <Paragraph scale="sm" tone="danger">
            {text}
          </Paragraph>
        ) : null}
        <Row className="self-end" gap="2">
          <ThemedButton
            data-element-id="custom-model-cancel-button"
            theme="transparent"
            onClick={onClose}
            disabled={locked || loading}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          {id === "import-openrouter" ? (
            <ThemedButton
              data-element-id="custom-model-openrouter-import-button"
              onClick={handleClick2}
              disabled={
                isAddingModels || loading || selectedOrModels.length === 0
              }
            >
              {isAddingModels || loading ? <LoadingSpinner /> : null}
              <span>
                <Trans
                  id="zB_DkZ"
                  /* Import {0} models */ values={{
                    0: selectedOrModels.length,
                  }}
                />
              </span>
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="custom-model-save-button"
              type="submit"
              form="manual-form"
              disabled={locked || loading || isFlag}
            >
              {locked || loading || isFlag ? <LoadingSpinner /> : null}
              <span>
                {id === "input-manually" &&
                capabilitiesAutoCheck &&
                response.status === "completed" ? (
                  <Trans id="NH0rQn" /* Confirm & Proceed */ />
                ) : (
                  <Trans id="S7g7Xb" /* Test & Save */ />
                )}
              </span>
            </ThemedButton>
          )}
        </Row>
      </CustomModelActions>
    </Stack>
  );
}
