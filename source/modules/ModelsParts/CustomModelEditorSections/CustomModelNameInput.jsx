import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";

import { RemoveTextButton } from "../../components/buttons/RemoveTextButton.jsx";
import {
  CustomModelIcon,
  ModelIconLabel,
} from "./CustomModelNameInputElements.jsx";
export function CustomModelNameInput({
  formatExample,
  setModelTitle,
  el,
  isFlag,
  locked,
  setIsFlag,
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
          value={el}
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
            onLoadingStateChanged={setIsFlag}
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
              disabled={locked || isFlag}
            >
              <Trans id="t_YqKh" /* Remove */ />
            </RemoveTextButton>
          ) : null}
        </Row>
      ) : null}
    </ResponsiveGrid>
  );
}
