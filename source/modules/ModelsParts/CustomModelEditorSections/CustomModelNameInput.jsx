import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function CustomModelNameInput({
  callback: formatExample,
  callback2: setModelTitle,
  el,
  isFlag,
  locked,
  setFlag,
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
            <img
              src={src}
              alt={""}
              className="w-11 h-11 rounded-xl object-cover border border-slate-900/20 dark:border-white/20"
            />
          ) : (
            <Stack
              tone="body"
              layout="row"
              align="center"
              justify="center"
              rounded="xl"
              textSize="xs"
              bordered
              h="11"
              w="11"
              dashed
              className="border-slate-900/20 dark:border-white/20"
            >
              <Trans id="wwu18a" /* Icon */ />
            </Stack>
          )}
          <ImageUploader
            onLoadingStateChanged={setFlag}
            onUploaded={(event) => setSrc(event)}
            disabled={locked}
            isPublic={uploadIconAsPublic}
          />
          {src ? (
            <Button
              data-element-id="custom-model-icon-remove-button"
              type="button"
              onClick={() => setSrc("")}
              mutedWhenDisabled
              tone="danger"
              hoverTone="dangerSoft"
              scale="sm"
              focusOutline="none"
              disabledFill="hoverClear"
              disabled={locked || isFlag}
            >
              <Trans id="t_YqKh" /* Remove */ />
            </Button>
          ) : null}
        </Row>
      ) : null}
    </ResponsiveGrid>
  );
}
