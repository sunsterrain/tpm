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
import "../Models.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import "../attachments/ImageUploader.jsx";
import "../ChatStorage.jsx";
import "../providers/EndpointReachabilityCheck.jsx";
import "../providers/OpenAIChatCompletionsAdapter.jsx";
import "../providers/GeminiRequestAdapter.jsx";
import "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import "./ModelsOpenrouterSearchInputView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler3.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler4.jsx";
import "./CustomModelEditorHandlers/handleClick2.jsx";
import { component } from "./CustomModelEditorHandlers/component.jsx";
import "./CustomModelEditorHandlers/customModelEditorHandler5.jsx";
import { CustomModelDocsLink } from "./CustomModelEditorSections/CustomModelDocsLink.jsx";
import "./CustomModelEditorSections/CustomModelNameInput.jsx";
import "./CustomModelEditorSections/CustomModelIdInput.jsx";
import "./CustomModelEditorSections/CustomModelEditorSection.jsx";
import "./CustomModelEditorSections/CustomModelOpenrouterApiKeyInput.jsx";
import { CustomModelManualForm } from "./CustomModelEditorSections/CustomModelManualForm.jsx";
import { runCustomModelEditorPart } from "./CustomModelEditorHooks/runCustomModelEditorPart.jsx";
import { useCustomModelEditorHandleClick } from "./CustomModelEditorHooks/useCustomModelEditorHandleClick.jsx";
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
  let [state, setState] = React.useState(customModel?.id || uuidv4());
  let [el, callback2] = React.useState(customModel?.title || "");
  let [value2, setValue2] = React.useState(customModel?.description || "");
  let [src, setSrc] = React.useState(customModel?.iconUrl || "");
  let [state2, setState2] = React.useState(customModel?.endpoint || "");
  let [value3, setValue3] = React.useState(customModel?.contextLength || 128e3);
  let [value4, setValue4] = React.useState(customModel?.modelID || "");
  let [state3, setState3] = React.useState(customModel?.apiType || "openai");
  let [state4, setState4] = React.useState(customModel?.useProxy ?? false);
  let [text, setText] = React.useState("");
  let filtered =
    customModel?.headerRows?.filter((value) => true === value.isAuthHeader) ||
    [];
  let [state5, setState5] = React.useState(
    customModel?.headerRows?.filter((value) => true !== value.isAuthHeader) ||
      [],
  );
  let [state6, setState6] = React.useState(customModel?.bodyRows || []);
  let [state7, setState7] = React.useState(
    0 === filtered.length
      ? "no-auth"
      : filtered.some(
            (item) =>
              "awsAccessKey" === item.key ||
              "awsSecretKey" === item.key ||
              "awsRegion" === item.key,
          )
        ? "aws-credentials"
        : "api-key-header",
  );
  let [state8, setState8] = React.useState(
    filtered.length > 0
      ? filtered
      : [
          {
            id: uuidv4(),
            key: "Authorization",
            value: "",
          },
        ],
  );
  let [state9, setState9] = React.useState(
    customModel?.pluginSupported ?? false,
  );
  let [state10, setState10] = React.useState(
    customModel?.visionSupported ?? false,
  );
  let [state11, setState11] = React.useState(
    customModel?.pdfSupported ?? false,
  );
  const {
    callback11,
    callback14,
    callback15,
    callback3,
    divRef,
    enabled,
    enabled2,
    enabled22,
    filtered2,
    flag2,
    handleClick,
    handleClick2,
    isDisabled,
    isMissing,
    models,
    record2,
    selectedOrModels,
    setEnabled,
    setEnabled2,
    setModels,
    setRecord,
    setRecord2,
    setSelectedOrModels,
    setState12,
    setState13,
    setState14,
    setState15,
    setState16,
    setState17,
    setState18,
    setState19,
    setState20,
    setText2,
    setValue5,
    setValue6,
    state12,
    state13,
    state14,
    state15,
    state16,
    state17,
    state18,
    state19,
    state20,
    text2,
    value5,
    value6,
  } = useCustomModelEditorHandleClick({
    _,
    callback2,
    customModel,
    el,
    error,
    i18n,
    items,
    locked,
    onAdd,
    onClose,
    onUpdate,
    runTestFromServer,
    setLocked,
    setSrc,
    setState,
    setState10,
    setState11,
    setState2,
    setState3,
    setState4,
    setState5,
    setState6,
    setState9,
    setText,
    setValue2,
    setValue3,
    setValue4,
    showPricingInput,
    showProxyOptions,
    src,
    state,
    state10,
    state11,
    state2,
    state3,
    state5,
    state6,
    state7,
    state8,
    state9,
    value2,
    value3,
    value4,
  });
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
        <p className="mt-3 text-sm text-blue-700 dark:text-blue-300">
          <Trans id="lY4_S_" />
        </p>
      ) : null}
      <div
        ref={divRef}
        className="sticky bottom-0 z-10 flex flex-col gap-3 flex-wrap -mx-1 mt-4 px-1 pt-4 pb-1 border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-zinc-900"
      >
        {text ? (
          <Text as="p" tone="danger" scale="sm">
            {text}
          </Text>
        ) : null}
        <Stack layout="row" align="center" gap="2" className="self-end">
          <ThemedButton
            data-element-id="custom-model-cancel-button"
            theme="transparent"
            onClick={onClose}
            disabled={locked || loading}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
          {"import-openrouter" === state19 ? (
            <ThemedButton
              data-element-id="custom-model-openrouter-import-button"
              onClick={handleClick2}
              disabled={flag2 || loading || 0 === selectedOrModels.length}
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
                {"input-manually" === state19 &&
                enabled2 &&
                "completed" === record2.status ? (
                  <Trans id="NH0rQn" />
                ) : (
                  <Trans id="S7g7Xb" />
                )}
              </span>
            </ThemedButton>
          )}
        </Stack>
      </div>
    </Stack>
  );
}
