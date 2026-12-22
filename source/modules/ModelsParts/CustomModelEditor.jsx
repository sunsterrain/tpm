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
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import "./ModelsOpenrouterSearchInputView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import "../components/ui/Button.jsx";
import "../components/ui/ResponsiveGrid.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler3.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler4.jsx";
import { handleClick22 } from "./CustomModelEditorHandlers/handleClick22.jsx";
import { component } from "./CustomModelEditorHandlers/component.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler5.jsx";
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
  let { i18n, _: _ } = useLingui();
  let callback = (value) =>
    _({
      id: "xTs9ek",
      values: {
        example: value,
      },
    });
  const { items, items2 } = runCustomModelEditorPart({
    _,
  });
  let [locked, setLocked] = React.useState(false);
  let [flag, setFlag] = React.useState(false);
  const {
    callback11,
    callback14,
    callback2,
    callback3,
    divRef,
    el,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2,
    handleClick,
    isDisabled,
    isMissing,
    models,
    record,
    record2,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setFlag2,
    setModels,
    setRecord,
    setRecord2,
    setSelectedOrModels,
    setSrc,
    setState10,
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
    setValue2,
    setValue3,
    setValue4,
    setValue5,
    setValue6,
    src,
    state10,
    state11,
    state12,
    state13,
    state14,
    state15,
    state16,
    state17,
    state18,
    state19,
    state2,
    state20,
    state3,
    state5,
    state6,
    state7,
    state8,
    state9,
    text,
    text2,
    value2,
    value3,
    value4,
    value5,
    value6,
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
  let handleClick2 = () =>
    handleClick22({
      i18n,
      onAdd,
      onClose,
      selectedOrModels,
      setFlag2,
      setText,
      showPricingInput,
      value6,
    });
  let callback15 = ({ id: id, label: label2 }) => (
    <div>
      <ModelFieldLabel>{label2}</ModelFieldLabel>
      <Stack position="relative">
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
          <Text tone="captionGray">$</Text>
        </div>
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
          value={record[id]}
          onChange={(event) =>
            setRecord((previousRecord) => ({
              ...previousRecord,
              [id]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3">
          <Text tone="captionGray" scale="xs">
            <Trans id="Ks7fJG" />
          </Text>
        </div>
      </Stack>
    </div>
  );
  let Component = (...args) =>
    component(
      {
        _,
        enabled2,
        locked,
        record2,
      },
      ...args,
    );
  return (
    <Stack position="relative">
      <CustomModelDocsLink
        _={_}
        callback2={callback2}
        callback3={callback3}
        enabled22={enabled22}
        flag2={flag2}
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
        setValue2={setValue2}
        setValue3={setValue3}
        setValue4={setValue4}
        setValue5={setValue5}
        setValue6={setValue6}
        state19={state19}
      />
      <CustomModelManualForm
        Component={Component}
        _={_}
        callback={callback}
        callback11={callback11}
        callback14={callback14}
        callback15={callback15}
        callback2={callback2}
        callback3={callback3}
        el={el}
        enabled={enabled}
        enabled2={enabled2}
        filtered2={filtered2}
        flag={flag}
        handleClick={handleClick}
        isDisabled={isDisabled}
        items2={items2}
        locked={locked}
        models={models}
        record2={record2}
        selectedOrModels={selectedOrModels}
        setEnabled={setEnabled}
        setEnabled2={setEnabled2}
        setFlag={setFlag}
        setSelectedOrModels={setSelectedOrModels}
        setSrc={setSrc}
        setState10={setState10}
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
        setValue2={setValue2}
        setValue3={setValue3}
        setValue4={setValue4}
        setValue5={setValue5}
        setValue6={setValue6}
        showClaudeBedrockOption={showClaudeBedrockOption}
        showDescriptionInput={showDescriptionInput}
        showIconInput={showIconInput}
        showProxyOptions={showProxyOptions}
        src={src}
        state10={state10}
        state11={state11}
        state12={state12}
        state13={state13}
        state14={state14}
        state15={state15}
        state16={state16}
        state17={state17}
        state18={state18}
        state19={state19}
        state2={state2}
        state20={state20}
        state3={state3}
        state5={state5}
        state6={state6}
        state7={state7}
        state8={state8}
        state9={state9}
        text2={text2}
        uploadIconAsPublic={uploadIconAsPublic}
        value2={value2}
        value3={value3}
        value4={value4}
        value5={value5}
        value6={value6}
      />
      {showBrowserRequestMessage ? (
        <Paragraph
          mt="3"
          scale="sm"
          className="text-blue-700 dark:text-blue-300"
        >
          <Trans id="lY4_S_" />
        </Paragraph>
      ) : null}
      <div
        ref={divRef}
        className="sticky bottom-0 z-10 flex flex-col gap-3 flex-wrap -mx-1 mt-4 px-1 pt-4 pb-1 border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-zinc-900"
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
            <Trans id="dEgA5A" />
          </ThemedButton>
          {state19 === "import-openrouter" ? (
            <ThemedButton
              data-element-id="custom-model-openrouter-import-button"
              onClick={handleClick2}
              disabled={flag2 || loading || selectedOrModels.length === 0}
            >
              {flag2 || loading ? <LoadingSpinner /> : null}
              <span>
                <Trans
                  id="zB_DkZ"
                  values={{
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
              disabled={locked || loading || flag}
            >
              {locked || loading || flag ? <LoadingSpinner /> : null}
              <span>
                {state19 === "input-manually" &&
                enabled2 &&
                record2.status === "completed" ? (
                  <Trans id="NH0rQn" />
                ) : (
                  <Trans id="S7g7Xb" />
                )}
              </span>
            </ThemedButton>
          )}
        </Row>
      </div>
    </Stack>
  );
}
