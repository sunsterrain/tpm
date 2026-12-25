import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ui/TabBar.jsx";
import "../icons/ExternalLinkIcon.jsx";
import "../icons/WarningTriangleIcon.jsx";
import "../icons/ProhibitedAndGridIcons.jsx";
import "../ui/SidebarIconButton.jsx";
import "../icons/RadialSpinnerIcon.jsx";
import "../ui/LabeledToggleSwitch.jsx";
import "./CustomModelEditorViews/ModelApiOptions.jsx";
import "./CustomModelEditorViews/CustomModelCapabilitiesAutoCheckCheckbox.jsx";
import "./CustomModelEditorViews/ModelHeaders.jsx";
import { modelInputClasses } from "../Models.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import "../attachments/ImageUploader.jsx";
import "../ChatStorage.jsx";
import "../providers/EndpointReachabilityCheck.jsx";
import "../providers/OpenAIChatCompletionsAdapter.jsx";
import "../providers/GeminiRequestAdapter.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import "./ModelsOpenrouterSearchInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import "../components/ui/Button.jsx";
import "../components/ui/ResponsiveGrid.jsx";
import "./CustomModelEditorHandlers/probeModelCapabilities.jsx";
import "./CustomModelEditorHandlers/importModelJson.jsx";
import "./CustomModelEditorHandlers/saveCustomModel.jsx";
import "./CustomModelEditorHandlers/testCustomModel.jsx";
import { addSelectedModels } from "./CustomModelEditorHandlers/addSelectedModels.jsx";
import { component } from "./CustomModelEditorHandlers/component.jsx";
import "./CustomModelEditorHandlers/resetCustomModelForm.jsx";
import { CustomModelDocsLink } from "./CustomModelEditorSections/CustomModelDocsLink.jsx";
import "./CustomModelEditorSections/CustomModelNameInput.jsx";
import "./CustomModelEditorSections/CustomModelIdInput.jsx";
import "./CustomModelEditorSections/CustomModelEditorStack.jsx";
import "./CustomModelEditorSections/CustomModelOpenrouterApiKeyInput.jsx";
import { CustomModelManualForm } from "./CustomModelEditorSections/CustomModelManualForm.jsx";
import { runCustomModelEditorPart } from "./CustomModelEditorHooks/runCustomModelEditorPart.jsx";
import { useCustomModelEditorHandleClick } from "./CustomModelEditorHooks/useCustomModelEditorHandleClick.jsx";
import { ModelFieldLabel } from "../components/blocks/ModelFieldLabel.jsx";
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
  const { items, items2: parameterDefinitions } = runCustomModelEditorPart({
    _,
  });
  const [locked, setLocked] = useState(false);
  const [isFlag, setIsFlag] = useState(false);
  const {
    handleSaveCustomModel: submitCustomModel,
    callback14: testOrSaveCustomModel,
    callback2: setModelTitle,
    getParameterGroup,
    divRef,
    el: modelTitle,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2: isAddingModels,
    handleClick,
    isDisabled,
    isMissing,
    models,
    modelPricingEntry,
    response,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setFlag2,
    setModels,
    setRecord,
    setRecord2,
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
    setState19,
    setState2,
    setState20,
    setState3,
    setState4,
    setState5,
    setState6,
    setState7,
    setState8,
    setState9,
    setText,
    setText2,
    setValue2: setValue,
    setValue3,
    setValue4,
    setValue5,
    setValue6,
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
    text,
    id2: selectedTabID,
    customModelDescription,
    contextLength,
    modelID,
    value5: jsonText,
    value6: openRouterAPIKey,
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
      setFlag2,
      setText,
      showPricingInput,
      value6: openRouterAPIKey,
    });
  const renderDiv = ({ id, label }) => (
    <div>
      <ModelFieldLabel>{label}</ModelFieldLabel>
      <Stack position="relative">
        <Stack
          layout="row"
          align="center"
          position="absolute"
          edges="row"
          clickThrough
          ps="3"
          insetTo="start"
        >
          <Text tone="captionGray">$</Text>
        </Stack>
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
        <Stack
          layout="row"
          align="center"
          position="absolute"
          edges="row"
          clickThrough
          pe="3"
          insetTo="end"
        >
          <Text tone="captionGray" scale="xs">
            <Trans id="Ks7fJG" /* / 1M tokens */ />
          </Text>
        </Stack>
      </Stack>
    </div>
  );
  const Component = (...args) =>
    component(
      {
        _,
        enabled2,
        locked,
        response,
      },
      ...args,
    );
  return (
    <Stack position="relative">
      <CustomModelDocsLink
        _={_}
        callback2={setModelTitle}
        getParameterGroup={getParameterGroup}
        enabled22={enabled22}
        flag2={isAddingModels}
        isDisabled={isDisabled}
        isMissing={isMissing}
        items={items}
        locked={locked}
        setEnabled={setEnabled}
        setEnabled2={setEnabled2}
        setModels={setModels}
        setRecord={setRecord}
        setRecord2={setRecord2}
        setSelectedOrModels={setSelectedOrModels}
        setSrc={setSrc}
        setState12={setState12}
        setState18={setState18}
        setState19={setState19}
        setState2={setState2}
        setState20={setState20}
        setState3={setState3}
        setState4={setState4}
        setState5={setState5}
        setState6={setState6}
        setState7={setState7}
        setState8={setState8}
        setText={setText}
        setText2={setText2}
        setValue2={setValue}
        setValue3={setValue3}
        setValue4={setValue4}
        setValue5={setValue5}
        setValue6={setValue6}
        id={id}
      />
      <CustomModelManualForm
        Component={Component}
        _={_}
        callback={formatExample}
        callback11={submitCustomModel}
        callback14={testOrSaveCustomModel}
        renderDiv={renderDiv}
        callback2={setModelTitle}
        getParameterGroup={getParameterGroup}
        el={modelTitle}
        enabled={enabled}
        enabled2={enabled2}
        filtered2={filtered2}
        isFlag={isFlag}
        handleClick={handleClick}
        isDisabled={isDisabled}
        items2={parameterDefinitions}
        locked={locked}
        models={models}
        response={response}
        selectedOrModels={selectedOrModels}
        setEnabled={setEnabled}
        setEnabled2={setEnabled2}
        setFlag={setIsFlag}
        setSelectedOrModels={setSelectedOrModels}
        setSrc={setSrc}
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
        setText2={setText2}
        setValue2={setValue}
        setValue3={setValue3}
        setValue4={setValue4}
        setValue5={setValue5}
        setValue6={setValue6}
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
        state18={proxyExpiryHours}
        id={id}
        endpoint={endpoint}
        supportedParameters={supportedParameters}
        apiType={apiType}
        filteredHeaderRows={filteredHeaderRows}
        bodyRows={bodyRows}
        state7={authType}
        filtered={filtered}
        pluginSupported={pluginSupported}
        selectedTabID={selectedTabID}
        uploadIconAsPublic={uploadIconAsPublic}
        customModelDescription={customModelDescription}
        contextLength={contextLength}
        modelID={modelID}
        value5={jsonText}
        value6={openRouterAPIKey}
      />
      {showBrowserRequestMessage ? (
        <Paragraph
          mt="3"
          scale="sm"
          className="text-blue-700 dark:text-blue-300"
        >
          <Trans
            id="lY4_S_" /* Requests to the endpoint are sent directly from the browser. Make sure your endpoint is co... */
          />
        </Paragraph>
      ) : null}
      <Stack
        ref={divRef}
        layout="column"
        line="gray"
        fill="page"
        gap="3"
        position="sticky"
        mt="4"
        pb="1"
        pt="4"
        px="1"
        borderTop
        wrapItems
        layer="10"
        insetTo="bottom"
        className="-mx-1"
      >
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
                enabled2 &&
                response.status === "completed" ? (
                  <Trans id="NH0rQn" /* Confirm & Proceed */ />
                ) : (
                  <Trans id="S7g7Xb" /* Test & Save */ />
                )}
              </span>
            </ThemedButton>
          )}
        </Row>
      </Stack>
    </Stack>
  );
}
