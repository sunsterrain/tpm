import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";

import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";
import { CustomModelNameAndIconFields } from "./CustomModelNameAndIconFields.tsx";
import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";
import type { Dispatch, SetStateAction } from "react";

interface CustomModelBasicFieldsProps {
  form: ReturnType<typeof useCustomModelForm>;
  translate: Translate;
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
  translate,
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
    <div className="space-y-3">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="Model ID" />
          </RequiredLabel>
          <Field
            data-element-id="custom-model-id-input"
            dir="ltr"
            type="text"
            placeholder={formatExample("kimi-2.5")}
            variant="inset"
            className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
            autoComplete="off"
            value={modelID}
            onChange={(event) => setModelID(event.target.value)}
            disabled={locked}
            required={true}
          />
        </div>
        <div>
          <RequiredLabel className={formLabelClasses}>
            <Trans id="Context Length" />
          </RequiredLabel>
          <Field
            data-element-id="custom-model-context-length-input"
            type="text"
            placeholder={formatExample("128000")}
            variant="inset"
            className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
            autoComplete="off"
            value={contextLength}
            onChange={(event) => setContextLength(Number(event.target.value) || 0)}
            disabled={locked}
            required={true}
          />
        </div>
      </div>
      {showDescriptionInput ? (
        <div>
          <ModelFieldLabel>
            <Trans id="Description" />{" "}
          </ModelFieldLabel>
          <Field
            data-element-id="custom-model-description-input"
            type="text"
            placeholder={translate("e.g., Suitable for simple creative writing tasks")}
            variant="inset"
            className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
            value={customModelDescription}
            onChange={(event) => setCustomModelDescription(event.target.value)}
            disabled={locked}
          />
        </div>
      ) : null}
    </div>
  );
}
