import { Stack } from "../../../shared/ui/Stack.jsx";
import { TabBar } from "../../../shared/ui/TabBar.jsx";
import { CustomModelEditorStack } from "./CustomModelEditorStack.jsx";
import { CustomModelIdInput } from "./CustomModelIdInput.jsx";
import { CustomModelOpenrouterApiKeyInput } from "./CustomModelOpenrouterApiKeyInput.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { CustomModelJsonText } from "./CustomModelJsonText.jsx";

export function CustomModelManualForm({
  form,
  Component,
  _,
  formatExample,
  renderDiv,
  isFlag,
  parameterDefinitions,
  locked,
  setIsFlag,
  showClaudeBedrockOption,
  showDescriptionInput,
  showIconInput,
  showProxyOptions,
  uploadIconAsPublic,
}) {
  const {
    handleSaveCustomModel: submitCustomModel,
    testOrSaveCustomModel,
    tabList,
    handleClick,
    isDisabled,
    models,
    selectedOrModels,
    setSelectedOrModels,
    setSelectedTabID,
    setJsonText,
    setOpenRouterAPIKey,
    id,
    selectedTabID,
    jsonText,
    openRouterAPIKey,
  } = form;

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
            form={form}
            isFlag={isFlag}
            locked={locked}
            setIsFlag={setIsFlag}
            showDescriptionInput={showDescriptionInput}
            showIconInput={showIconInput}
            uploadIconAsPublic={uploadIconAsPublic}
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
            form={form}
            parameterDefinitions={parameterDefinitions}
            locked={locked}
            showClaudeBedrockOption={showClaudeBedrockOption}
            showProxyOptions={showProxyOptions}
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
