import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { formLabelClasses, modelInputClasses } from "../../Models.jsx";
import { Trans } from "@lingui/react";
import "../../components/ui/Text.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ImageUploader } from "../../attachments/ImageUploader.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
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
            <div className="w-11 h-11 flex items-center justify-center text-xs text-slate-600 dark:text-slate-400 border border-slate-900/20 dark:border-white/20 rounded-xl border-dashed">
              <Trans id="wwu18a" /* Icon */ />
            </div>
          )}
          <ImageUploader
            onLoadingStateChanged={setFlag}
            onUploaded={(event) => setSrc(event)}
            disabled={locked}
            isPublic={uploadIconAsPublic}
          />
          {src ? (
            <button
              data-element-id="custom-model-icon-remove-button"
              type="button"
              onClick={() => setSrc("")}
              className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none disabled:text-neutral-400 disabled:hover:bg-transparent dark:disabled:text-neutral-500"
              disabled={locked || isFlag}
            >
              <Trans id="t_YqKh" /* Remove */ />
            </button>
          ) : null}
        </Row>
      ) : null}
    </ResponsiveGrid>
  );
}
