import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { formLabelClasses, modelInputClasses } from "../modelsHelpers.js";
import { Trans } from "@lingui/react";
import { Row } from "../../../shared/ui/Row.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { RequiredLabel } from "../ui/RequiredLabel.jsx";
import { RemoveTextButton } from "../../../shared/ui/buttons/RemoveTextButton.jsx";
import { CustomModelIcon, ModelIconLabel } from "./CustomModelNameAndIconFieldsElements.jsx";

export function CustomModelNameAndIconFields({
  formatExample,
  setModelTitle,
  modelTitle,
  isIconLoading,
  locked,
  setIsIconLoading,
  setSrc,
  showIconInput,
  src,
  uploadIconAsPublic,
}) {
  return (
    <ResponsiveGrid columns="[1fr_auto]" gap={3} align="end">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="6YtxFj" /* Name */ />
        </RequiredLabel>
        <input
          data-element-id="custom-model-name-input"
          type="text"
          placeholder={formatExample("Kimi 2.5")}
          className={modelInputClasses}
          value={modelTitle}
          onChange={(event) => setModelTitle(event.target.value)}
          disabled={locked}
          required={true}
        />
      </div>
      {showIconInput ? (
        <Row gap="2">
          {src ? (
            <CustomModelIcon src={src} alt={""} />
          ) : (
            <ModelIconLabel>
              <Trans id="wwu18a" /* Icon */ />
            </ModelIconLabel>
          )}
          <ImageUploader
            onLoadingStateChanged={setIsIconLoading}
            onUploaded={(event) => setSrc(event)}
            disabled={locked}
            isPublic={uploadIconAsPublic}
          />
          {src ? (
            <RemoveTextButton
              data-element-id="custom-model-icon-remove-button"
              type="button"
              onClick={() => setSrc("")}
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
