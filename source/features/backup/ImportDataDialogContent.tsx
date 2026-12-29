import type { ElementType, ComponentProps, MouseEvent, SetStateAction } from "react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LazyRenderContainer } from "../../shared/ui/LazyRenderContainer.tsx";
import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";
import { AlertCircleIcon } from "../../shared/icons/AlertCircleIcon.tsx";
import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import {
  IMPORT_STEP_PREPARING,
  IMPORT_STEP_COMPLETED,
  IMPORT_STEP_ERROR,
  IMPORT_STEP_CONFIRM,
} from "./importSteps.ts";
import { UploadIcon } from "../../shared/icons/UploadIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n, type I18n } from "@lingui/core";

import { Highlight } from "../chat/conversation/Highlight.tsx";

import { DialogIconTile } from "../../shared/ui/layout/DialogIconTile.tsx";

function ImportStatusNotice({
  importStep,
  statusMessage,
}: {
  importStep: string;
  statusMessage: string;
}) {
  if (!statusMessage) return null;
  let StatusIcon = null;
  let className = "";
  if (importStep === IMPORT_STEP_COMPLETED) {
    StatusIcon = SidebarIconButton;
    className = "text-green-600 dark:text-green-400";
  } else if (importStep === IMPORT_STEP_ERROR) {
    StatusIcon = AlertCircleIcon;
    className = "text-red-600 dark:text-red-400";
  }
  return (
    <div className="text-slate-700 dark:text-slate-300 flex items-start gap-3 text-sm sm:text-base">
      {StatusIcon ? (
        <StatusIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${className}`} aria-hidden="true" />
      ) : null}
      <p className="min-w-0 break-words">{statusMessage}</p>
    </div>
  );
}

interface ImportStepActionsProps {
  importStep: string;
  isImporting: boolean;
  onClose: () => void;
  onImport: (event: MouseEvent<any>) => void;
  containerClassName: string;
  themedButtonClassName: string;
}

function ImportStepActions({
  importStep,
  isImporting,
  onClose,
  onImport,
  containerClassName,
  themedButtonClassName,
}: ImportStepActionsProps) {
  switch (importStep) {
    case IMPORT_STEP_COMPLETED:
      return (
        <div className={containerClassName}>
          <ThemedButton
            data-element-id="import-data-done-button"
            theme="slate"
            className={themedButtonClassName}
            disabled={isImporting}
            onClick={() => {
              window.location.reload();
              onClose();
            }}
          >
            <Trans id="OK" />
          </ThemedButton>
        </div>
      );
    case IMPORT_STEP_ERROR:
      return (
        <div className={containerClassName}>
          <ThemedButton
            data-element-id="import-data-close-button"
            theme="slate"
            className={themedButtonClassName}
            disabled={isImporting}
            onClick={onClose}
          >
            <Trans id="OK" />
          </ThemedButton>
        </div>
      );
    case IMPORT_STEP_CONFIRM:
      return (
        <div className={containerClassName}>
          <ThemedButton
            data-element-id="import-data-cancel-button"
            theme="transparent"
            className={themedButtonClassName}
            disabled={isImporting}
            onClick={onClose}
          >
            <Trans id="Cancel" />
          </ThemedButton>
          <ThemedButton
            data-element-id="import-data-confirm-button"
            theme="slate"
            className={themedButtonClassName}
            disabled={isImporting}
            onClick={onImport}
          >
            {isImporting ? (
              <LoadingSpinner width={16} height={16} />
            ) : (
              <UploadIcon width={16} height={16} />
            )}
            <Trans id="Import" />
          </ThemedButton>
        </div>
      );
    default:
      return null;
  }
}

interface ImportDataDialogContentProps {
  open: boolean;
  setOpen: (value: boolean | SetStateAction<boolean>) => void;
  isConfirmStep: boolean;
  importStep: string;
  isImporting: boolean;
  statusMessage: string;
  filtered: any;
  i18n: I18n;
  data: any;
  showFailedItems: boolean;
  containerClassName: string;
  themedButtonClassName: string;
  importAllData: () => void;
}

export function ImportDataDialogContent({
  open,
  setOpen,
  isConfirmStep,
  importStep,
  isImporting,
  statusMessage,
  filtered,
  i18n,
  data,
  showFailedItems,
  containerClassName,
  themedButtonClassName,
  importAllData,
}: ImportDataDialogContentProps) {
  return (
    <AppDialog
      data-element-id="import-data-dialog"
      size="lg"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      delayMount={true}
    >
      <div className="flex items-center gap-3">
        <DialogIconTile>
          <UploadIcon className="w-5 h-5" aria-hidden="true" />
        </DialogIconTile>
        <div className="min-w-0">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            <Trans id="Import Data" />
          </h2>
          {isConfirmStep ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              <Trans id="This file contains the following data." />
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-5 space-y-5">
        {importStep === IMPORT_STEP_PREPARING && isImporting ? (
          <div className="flex justify-center py-6">
            <LoadingSpinner />
          </div>
        ) : null}
        <ImportStatusNotice importStep={importStep} statusMessage={statusMessage} />
        {isConfirmStep ? (
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {filtered!.map((item: any) => {
              const Icon = item.icon;
              return (
                <ImportItemRow as="li" key={item.key}>
                  <Icon
                    className="w-5 h-5 flex-shrink-0 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-slate-900 dark:text-white text-base font-semibold tabular-nums">
                      {item.count.toLocaleString(i18n.locale)}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs truncate">
                      {item.label}
                    </div>
                  </div>
                </ImportItemRow>
              );
            })}
          </ul>
        ) : null}
        {isConfirmStep ? (
          <div
            className="flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
            role="note"
          >
            <WarningTriangleIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <p>
              <Trans id="Imported data will be treated as new and may duplicate data you already have." />
            </p>
          </div>
        ) : null}
        {data?.fail?.length > 0 && showFailedItems && (
          <details data-element-id="import-data-skipped-chats-panel" className="!mt-4">
            <summary
              data-element-id="import-data-skipped-chats-toggle-button"
              className="text-center cursor-pointer hover:underline"
            >
              <Trans
                id="Skipped {0} chats, see details"
                values={{
                  0: data?.fail?.length,
                }}
              />
            </summary>
            <div className="mt-4 space-y-4 w-full">
              {data?.fail.map((item: any, index: number) => (
                <details
                  data-element-id="import-data-skipped-chat-item"
                  data-element-key={item.id}
                  className={""}
                  key={item.id}
                >
                  <summary
                    className="cursor-pointer hover:underline max-w-[300px] mx-auto"
                    data-element-id="import-data-skipped-chat-toggle-button"
                  >
                    {item.title || item.id || CoreI18n._("(Untitled)")}
                  </summary>
                  <LazyRenderContainer minHeight={200} className="mt-1">
                    <div>
                      <Highlight language="json" className="h-[200px] overflow-auto">
                        {JSON.stringify(item, null, 2)}
                      </Highlight>
                    </div>
                  </LazyRenderContainer>
                </details>
              ))}
            </div>
          </details>
        )}
        <ImportStepActions
          importStep={importStep}
          isImporting={isImporting}
          onClose={() => setOpen(false)}
          onImport={() => importAllData()}
          containerClassName={containerClassName}
          themedButtonClassName={themedButtonClassName}
        />
      </div>
    </AppDialog>
  );
}

function ImportItemRow({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-white/5 p-3 min-w-0"
      {...props}
    />
  );
}
