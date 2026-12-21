import { TabBar } from "../../ui/TabBar.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CustomModelEditorSection } from "./CustomModelEditorSection.jsx";
import { CustomModelIdInput } from "./CustomModelIdInput.jsx";
import { CustomModelOpenrouterApiKeyInput } from "./CustomModelOpenrouterApiKeyInput.jsx";
export function CustomModelManualForm({
  Component,
  _,
  callback,
  callback11,
  callback14,
  callback15,
  callback2,
  callback3,
  el,
  enabled,
  enabled2,
  filtered2,
  flag,
  handleClick,
  isDisabled,
  items2,
  locked,
  models,
  record2,
  selectedOrModels,
  setEnabled,
  setEnabled2,
  setFlag,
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
  setState2,
  setState20,
  setState3,
  setState5,
  setState6,
  setState7,
  setState8,
  setState9,
  setText2,
  setValue2,
  setValue3,
  setValue4,
  setValue5,
  setValue6,
  showClaudeBedrockOption,
  showDescriptionInput,
  showIconInput,
  showProxyOptions,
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
  text2,
  uploadIconAsPublic,
  value2,
  value3,
  value4,
  value5,
  value6,
}) {
  return (
    <div className="pt-2">
      {"input-manually" === state19 ? (
        <form
          data-element-id="custom-model-manual-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            callback14();
          }}
        >
          <CustomModelIdInput
            _={_}
            callback={callback}
            callback2={callback2}
            el={el}
            flag={flag}
            locked={locked}
            setFlag={setFlag}
            setSrc={setSrc}
            setValue2={setValue2}
            setValue3={setValue3}
            setValue4={setValue4}
            showDescriptionInput={showDescriptionInput}
            showIconInput={showIconInput}
            src={src}
            uploadIconAsPublic={uploadIconAsPublic}
            value2={value2}
            value3={value3}
            value4={value4}
          />
          <div className="mt-4 border-b border-slate-200 dark:border-white/20">
            <TabBar
              data-element-id="custom-model-section-tab-list"
              tabList={filtered2}
              selectedTab={filtered2.find((item) => item.id === text2)}
              setSelectedTab={(value) => setText2(value.id)}
              disabled={locked}
              className="border-none -mb-0.5"
            />
          </div>
          <CustomModelEditorSection
            Component={Component}
            _={_}
            callback={callback}
            callback15={callback15}
            callback3={callback3}
            enabled={enabled}
            enabled2={enabled2}
            items2={items2}
            locked={locked}
            record2={record2}
            setEnabled={setEnabled}
            setEnabled2={setEnabled2}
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
            showClaudeBedrockOption={showClaudeBedrockOption}
            showProxyOptions={showProxyOptions}
            state10={state10}
            state11={state11}
            state12={state12}
            state13={state13}
            state14={state14}
            state15={state15}
            state16={state16}
            state17={state17}
            state18={state18}
            state2={state2}
            state20={state20}
            state3={state3}
            state5={state5}
            state6={state6}
            state7={state7}
            state8={state8}
            state9={state9}
            text2={text2}
          />
        </form>
      ) : null}
      {"import-json" === state19 ? (
        <form
          data-element-id="custom-model-import-json-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            callback11();
          }}
        >
          <Stack space="4">
            <textarea
              dir="ltr"
              data-element-id="custom-model-json-textarea"
              value={value5}
              onChange={(event) => setValue5(event.target.value)}
              name="json-file"
              id="json-file"
              className="block w-full p-4 text-sm font-mono bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl leading-6"
              placeholder={_({
                id: "rcutoA",
              })}
              rows={14}
            />
          </Stack>
        </form>
      ) : null}
      {"import-openrouter" === state19 ? (
        <CustomModelOpenrouterApiKeyInput
          _={_}
          handleClick={handleClick}
          isDisabled={isDisabled}
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
          setValue6={setValue6}
          value6={value6}
        />
      ) : null}
    </div>
  );
}
