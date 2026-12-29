import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";
import { CustomModelNameAndIconFields } from "./CustomModelNameAndIconFields.tsx";
import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";
import type { Dispatch, SetStateAction } from "react";

interface CustomModelBasicFieldsProps {
  form: ReturnType<typeof useCustomModelForm>;
  _: Translate;
  formatExample: (example: string) => any;
  isIconLoading: boolean;
  locked: boolean;
  setIsIconLoading: Dispatch<SetStateAction<boolean>>;
  showDescriptionInput: boolean | undefined;
  showIconInput: boolean;
  uploadIconAsPublic: boolean;
}

export function CustomModelBasicFields({
  form,
  _,
  formatExample,
  isIconLoading,
  locked,
  setIsIconLoading,
  showDescriptionInput,
  showIconInput,
  uploadIconAsPublic,
}: CustomModelBasicFieldsProps) {
  const {
    setModelTitle,
    modelTitle,
    setIconUrl,
    setCustomModelDescription,
    setContextLength,
    setModelID,
    iconUrl,
    customModelDescription,
    contextLength,
    modelID,
  } = form;

  return (
    <Stack space="3">
      <CustomModelNameAndIconFields
        formatExample={formatExample}
        setModelTitle={setModelTitle}
        modelTitle={modelTitle}
        isIconLoading={isIconLoading}
        locked={locked}
        setIsIconLoading={setIsIconLoading}
        setIconUrl={setIconUrl}
        showIconInput={showIconInput}
        iconUrl={iconUrl}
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
          <Field
            data-element-id="custom-model-id-input"
            dir="ltr"
            type="text"
            placeholder={formatExample("kimi-2.5")}
            variant="inset"
            rounded="xl"
            padding="x4"
            fullWidth
            text="sm"
            borderless
            h="11"
            focusRing="2"
            disabledCursor="default"
            placeholderOpacity="50"
            autoComplete="off"
            value={modelID}
            onChange={(event) => setModelID(event.target.value)}
            disabled={locked}
            required={true}
          />
        </div>
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="wmnTZp" /* Context Length */ />
          </RequiredLabel>
          <Field
            data-element-id="custom-model-context-length-input"
            type="text"
            placeholder={formatExample("128000")}
            variant="inset"
            rounded="xl"
            padding="x4"
            fullWidth
            text="sm"
            borderless
            h="11"
            focusRing="2"
            disabledCursor="default"
            placeholderOpacity="50"
            autoComplete="off"
            value={contextLength}
            onChange={(event) => setContextLength(Number(event.target.value) || 0)}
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
          <Field
            data-element-id="custom-model-description-input"
            type="text"
            placeholder={_({
              id: "H9-kKC" /* e.g., Suitable for simple creative writing tasks */,
            })}
            variant="inset"
            rounded="xl"
            padding="x4"
            fullWidth
            text="sm"
            borderless
            h="11"
            focusRing="2"
            disabledCursor="default"
            placeholderOpacity="50"
            value={customModelDescription}
            onChange={(event) => setCustomModelDescription(event.target.value)}
            disabled={locked}
          />
        </div>
      ) : null}
    </Stack>
  );
}
