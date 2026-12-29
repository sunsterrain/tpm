import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { Field } from "../../../shared/ui/Field.tsx";

import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";

import { ImageUploader } from "../../attachments/ImageUploader.tsx";
import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { RemoveTextButton } from "../../../shared/ui/buttons/RemoveTextButton.tsx";

interface CustomModelNameAndIconFieldsProps {
  formatExample: (example: string) => any;
  setModelTitle: Dispatch<SetStateAction<string>>;
  modelTitle: string;
  isIconLoading: boolean;
  locked: boolean;
  setIsIconLoading: Dispatch<SetStateAction<boolean>>;
  setIconUrl: Dispatch<SetStateAction<string>>;
  showIconInput: boolean;
  iconUrl: string;
  uploadIconAsPublic: boolean;
}

export function CustomModelNameAndIconFields({
  formatExample,
  setModelTitle,
  modelTitle,
  isIconLoading,
  locked,
  setIsIconLoading,
  setIconUrl,
  showIconInput,
  iconUrl,
  uploadIconAsPublic,
}: CustomModelNameAndIconFieldsProps) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-3 items-end">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="Name" />
        </RequiredLabel>
        <Field
          data-element-id="custom-model-name-input"
          type="text"
          placeholder={formatExample("Kimi 2.5")}
          variant="inset"
          className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
          value={modelTitle}
          onChange={(event) => setModelTitle(event.target.value)}
          disabled={locked}
          required={true}
        />
      </div>
      {showIconInput ? (
        <div className="flex items-center gap-2">
          {iconUrl ? (
            <img
              className="w-11 h-11 rounded-xl object-cover border border-slate-900/20 dark:border-white/20"
              src={iconUrl}
              alt={""}
            />
          ) : (
            <ModelIconLabel>
              <Trans id="Icon" />
            </ModelIconLabel>
          )}
          <ImageUploader
            onLoadingStateChanged={setIsIconLoading}
            onUploaded={(event) => setIconUrl(event)}
            disabled={locked}
            isPublic={uploadIconAsPublic}
          />
          {iconUrl ? (
            <RemoveTextButton
              data-element-id="custom-model-icon-remove-button"
              type="button"
              onClick={() => setIconUrl("")}
              className="dark:disabled:text-neutral-500 disabled:text-neutral-400 disabled:hover:bg-transparent"
              disabled={locked || isIconLoading}
            >
              <Trans id="Remove" />
            </RemoveTextButton>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ModelIconLabel(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-400 flex items-center justify-center rounded-xl text-xs border h-11 w-11 border-dashed border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}
