import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LazyRenderContainer } from "../../ui/LazyRenderContainer.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { AlertCircleIcon } from "../../icons/AlertCircleIcon.jsx";
import { SidebarIconButton } from "../../ui/SidebarIconButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import {
  IMPORT_STEP_PREPARING,
  IMPORT_STEP_COMPLETED,
  IMPORT_STEP_ERROR,
  Highlight,
  IMPORT_STEP_CONFIRM,
} from "../../ChatPage.jsx";
import { UploadIcon } from "../../attachments/ImageUploader.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Row3 } from "../../components/layout/Row.jsx";
import { MutedSmallParagraph } from "../../components/text/Muted.jsx";
import { ImportDataSkippedChatsPanel } from "../../components/layout/ImportDataSkippedChatsPanel.jsx";
import { ImportDataSkippedChatsToggleButton } from "../../components/layout/ImportDataSkippedChatsToggleButton.jsx";
import { ImportDataSkippedChatItem } from "../../components/layout/ImportDataSkippedChatItem.jsx";
import { ImportDataSkippedChatToggleButton } from "../../components/layout/ImportDataSkippedChatToggleButton.jsx";
export function renderImportDataDialog({
  open,
  setOpen,
  ev: ev2,
  ec: ec2,
  ex: ex2,
  er: er2,
  eo: eo2,
  i18n,
  data,
  em: em2,
  eb: eb2,
  ej: ej2,
  ef: ef2,
}) {
  return (
    <AppDialog
      data-element-id="import-data-dialog"
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
    >
      <Row3>
        <div className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <UploadIcon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            <Trans id="FhMhTR" />
          </h2>
          {ev2 ? (
            <MutedSmallParagraph>
              <Trans id="AmBtT_" />
            </MutedSmallParagraph>
          ) : null}
        </div>
      </Row3>
      <div className="mt-5 space-y-5">
        {ec2 === IMPORT_STEP_PREPARING && ex2 ? (
          <div className="flex justify-center py-6">
            <LoadingSpinner />
          </div>
        ) : null}
        {(() => {
          if (!er2) return null;
          let _Viewe4 = null,
            text = "";
          if (ec2 === IMPORT_STEP_COMPLETED) {
            _Viewe4 = SidebarIconButton;
            text = "text-green-600 dark:text-green-400";
          } else if (ec2 === IMPORT_STEP_ERROR) {
            _Viewe4 = AlertCircleIcon;
            text = "text-red-600 dark:text-red-400";
          }
          return (
            <div className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {_Viewe4 ? (
                <_Viewe4
                  className={`w-5 h-5 mt-0.5 flex-shrink-0 ${text}`}
                  aria-hidden="true"
                />
              ) : null}
              <p className="min-w-0 break-words">{er2}</p>
            </div>
          );
        })()}
        {ev2 ? (
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {eo2.map((item) => {
              let _Viewt4 = item.icon;
              return (
                <li
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-white/5 p-3 min-w-0"
                  key={item.key}
                >
                  <_Viewt4
                    className="w-5 h-5 flex-shrink-0 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-base font-semibold tabular-nums text-slate-900 dark:text-white">
                      {item.count.toLocaleString(i18n.locale)}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.label}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : null}
        {ev2 ? (
          <div
            role="note"
            className="flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
          >
            <WarningTriangleIcon
              className="w-4 h-4 flex-shrink-0"
              aria-hidden="true"
            />
            <p>
              <Trans id="t6puwr" />
            </p>
          </div>
        ) : null}
        {data?.fail?.length > 0 && em2 && (
          <ImportDataSkippedChatsPanel>
            <ImportDataSkippedChatsToggleButton>
              <Trans
                id="Ada8m-"
                values={{
                  0: data?.fail?.length,
                }}
              />
            </ImportDataSkippedChatsToggleButton>
            <div className="mt-4 space-y-4 w-full">
              {data?.fail.map((value, value2) => (
                <ImportDataSkippedChatItem
                  data-element-key={value.id}
                  key={value.id}
                >
                  <ImportDataSkippedChatToggleButton>
                    {value.title ||
                      value.id ||
                      CoreI18n._({
                        id: "e43Ana",
                      })}
                  </ImportDataSkippedChatToggleButton>
                  <LazyRenderContainer minHeight={200} className="mt-1">
                    <div>
                      <Highlight.U
                        language="json"
                        className="h-[200px] overflow-auto"
                      >
                        {JSON.stringify(value, null, 2)}
                      </Highlight.U>
                    </div>
                  </LazyRenderContainer>
                </ImportDataSkippedChatItem>
              ))}
            </div>
          </ImportDataSkippedChatsPanel>
        )}
        {(() => {
          switch (ec2) {
            case IMPORT_STEP_COMPLETED:
              return (
                <div className={eb2}>
                  <ThemedButton
                    data-element-id="import-data-done-button"
                    theme="slate"
                    className={ej2}
                    disabled={ex2}
                    onClick={() => {
                      window.location.reload();
                      setOpen(false);
                    }}
                  >
                    <Trans id="zga9sT" />
                  </ThemedButton>
                </div>
              );
            case IMPORT_STEP_ERROR:
              return (
                <div className={eb2}>
                  <ThemedButton
                    data-element-id="import-data-close-button"
                    theme="slate"
                    className={ej2}
                    disabled={ex2}
                    onClick={() => setOpen(false)}
                  >
                    <Trans id="zga9sT" />
                  </ThemedButton>
                </div>
              );
            case IMPORT_STEP_CONFIRM:
              return (
                <div className={eb2}>
                  <ThemedButton
                    data-element-id="import-data-cancel-button"
                    theme="transparent"
                    className={ej2}
                    disabled={ex2}
                    onClick={() => setOpen(false)}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="import-data-confirm-button"
                    theme="slate"
                    className={ej2}
                    disabled={ex2}
                    onClick={() => ef2()}
                  >
                    {ex2 ? (
                      <LoadingSpinner width={16} height={16} />
                    ) : (
                      <UploadIcon width={16} height={16} />
                    )}
                    <Trans id="l3s5ri" />
                  </ThemedButton>
                </div>
              );
            default:
              return null;
          }
        })()}
      </div>
    </AppDialog>
  );
}
