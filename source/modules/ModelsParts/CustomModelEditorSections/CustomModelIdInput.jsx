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
  callback,
  callback2,
  el,
  flag,
  locked,
  setFlag,
  setSrc,
  setValue2,
  setValue3,
  setValue4,
  showDescriptionInput,
  showIconInput,
  src,
  uploadIconAsPublic,
  value2,
  value3,
  value4,
}) {
  return (
    <Stack space="3">
      <CustomModelNameInput
        callback={callback}
        callback2={callback2}
        el={el}
        flag={flag}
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
            <Trans id="IzB3v0" />
          </RequiredLabel>
          <input
            data-element-id="custom-model-id-input"
            dir="ltr"
            type="text"
            placeholder={callback("kimi-2.5")}
            className={modelInputClasses}
            autoComplete="off"
            value={value4}
            onChange={(event) => setValue4(event.target.value)}
            disabled={locked}
            required={true}
          />
        </div>
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="wmnTZp" />
          </RequiredLabel>
          <input
            data-element-id="custom-model-context-length-input"
            type="text"
            placeholder={callback("128000")}
            className={modelInputClasses}
            autoComplete="off"
            value={value3}
            onChange={(event) => setValue3(Number(event.target.value) || 0)}
            disabled={locked}
            required={true}
          />
        </div>
      </ResponsiveGrid>
      {showDescriptionInput ? (
        <div>
          <ModelFieldLabel>
            <Trans id="Nu4oKW" />{" "}
          </ModelFieldLabel>
          <input
            data-element-id="custom-model-description-input"
            type="text"
            placeholder={_({
              id: "H9-kKC",
            })}
            className={modelInputClasses}
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
            disabled={locked}
          />
        </div>
      ) : null}
    </Stack>
  );
}
