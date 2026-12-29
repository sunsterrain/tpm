import { Field } from "../../../shared/ui/Field.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { formLabelClasses } from "../modelsHelpers.ts";
import { Trans } from "@lingui/react";
import { Row } from "../../../shared/ui/Row.tsx";
import { ImageUploader } from "../../attachments/ImageUploader.tsx";
import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { RemoveTextButton } from "../../../shared/ui/buttons/RemoveTextButton.tsx";
import { CustomModelIcon, ModelIconLabel } from "./CustomModelNameAndIconFieldsElements.tsx";
import type { Dispatch, SetStateAction } from "react";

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
    <ResponsiveGrid columns="[1fr_auto]" gap={3} align="end">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="6YtxFj" /* Name */ />
        </RequiredLabel>
        <Field
          data-element-id="custom-model-name-input"
          type="text"
          placeholder={formatExample("Kimi 2.5")}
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
          value={modelTitle}
          onChange={(event) => setModelTitle(event.target.value)}
          disabled={locked}
          required={true}
        />
      </div>
      {showIconInput ? (
        <Row gap="2">
          {iconUrl ? (
            <CustomModelIcon src={iconUrl} alt={""} />
          ) : (
            <ModelIconLabel>
              <Trans id="wwu18a" /* Icon */ />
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
              mutedWhenDisabled
              disabledFill="hoverClear"
              disabled={locked || isIconLoading}
            >
              <Trans id="t_YqKh" /* Remove */ />
            </RemoveTextButton>
          ) : null}
        </Row>
      ) : null}
    </ResponsiveGrid>
  );
}
