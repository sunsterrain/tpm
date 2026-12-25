import { Stack } from "../../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { CustomModelNameInput } from "./CustomModelNameInput.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
import { ModelFieldLabel } from "../../components/blocks/ModelFieldLabel.jsx";
export function CustomModelIdInput({
  _,
  callback: formatExample,
  callback2: setModelTitle,
  el,
  isFlag,
  locked,
  setFlag,
  setSrc,
  setValue2: setValue,
  setValue3,
  setValue4,
  showDescriptionInput,
  showIconInput,
  src,
  uploadIconAsPublic,
  customModelDescription,
  contextLength,
  modelID,
}) {
  return (
    <Stack space="3">
      <CustomModelNameInput
        callback={formatExample}
        callback2={setModelTitle}
        el={el}
        isFlag={isFlag}
        locked={locked}
        setFlag={setFlag}
        setSrc={setSrc}
        showIconInput={showIconInput}
        src={src}
        uploadIconAsPublic={uploadIconAsPublic}
      />
      <ResponsiveGrid
        columns={{
          base: 1,
          md: 2,
        }}
        gap={3}
      >
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="IzB3v0" /* Model ID */ />
          </RequiredLabel>
          <input
            data-element-id="custom-model-id-input"
            dir="ltr"
            type="text"
            placeholder={formatExample("kimi-2.5")}
            className={modelInputClasses}
            autoComplete="off"
            value={modelID}
            onChange={(event) => setValue4(event.target.value)}
            disabled={locked}
            required={true}
          />
        </div>
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="wmnTZp" /* Context Length */ />
          </RequiredLabel>
          <input
            data-element-id="custom-model-context-length-input"
            type="text"
            placeholder={formatExample("128000")}
            className={modelInputClasses}
            autoComplete="off"
            value={contextLength}
            onChange={(event) => setValue3(Number(event.target.value) || 0)}
            disabled={locked}
            required={true}
          />
        </div>
      </ResponsiveGrid>
      {showDescriptionInput ? (
        <div>
          <ModelFieldLabel>
            <Trans id="Nu4oKW" /* Description */ />{" "}
          </ModelFieldLabel>
          <input
            data-element-id="custom-model-description-input"
            type="text"
            placeholder={_({
              id: "H9-kKC" /* e.g., Suitable for simple creative writing tasks */,
            })}
            className={modelInputClasses}
            value={customModelDescription}
            onChange={(event) => setValue(event.target.value)}
            disabled={locked}
          />
        </div>
      ) : null}
    </Stack>
  );
}
