import { Trans } from "@lingui/react";
import { ResettableParameterField } from "./ResettableParameterField.jsx";
import { ModelParameterSelect } from "./ui/ModelParameterSelect.jsx";

const DEFAULT_IMAGE_SIZES = ["1K", "2K", "4K"];

export function ImageSizeField({
  imageSize,
  supportedSizes = DEFAULT_IMAGE_SIZES,
  readOnly,
  onPatchModelParameters,
}) {
  return (
    <ResettableParameterField
      parameterName="imageSize"
      elementIdPrefix="model-settings-image-size"
      labelMessageId="eKU-46" /* Image resolution: {0} */
      value={imageSize}
      valueWhenEnabled={"1K"}
      readOnly={readOnly}
      onPatchModelParameters={onPatchModelParameters}
      hint={
        <Trans
          id="nT5uCQ" /* The resolution of generated images. Higher resolutions produce more detailed images but ma... */
        />
      }
    >
      <ModelParameterSelect
        data-element-id="model-settings-image-size-select"
        value={imageSize}
        onChange={(event) =>
          onPatchModelParameters({
            imageSize: event.target.value,
          })
        }
      >
        {supportedSizes.map((imageSizeOption) => (
          <option value={imageSizeOption} key={imageSizeOption}>
            {imageSizeOption}
          </option>
        ))}
      </ModelParameterSelect>
    </ResettableParameterField>
  );
}
