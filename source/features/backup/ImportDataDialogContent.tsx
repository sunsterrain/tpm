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
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Highlight } from "../chat/conversation/Highlight.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import { DialogIconTile } from "../../shared/ui/layout/DialogIconTile.tsx";
import {
  ImportDataSkippedChatToggle,
  ImportItemCount,
  ImportItemRow,
  ImportNotice,
  WarningTriangleIconRow,
} from "./ImportDataDialogContentElements.tsx";
import type { I18n } from "@lingui/core";
import type { MouseEvent, SetStateAction } from "react";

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
    <ImportNotice>
      {StatusIcon ? (
        <StatusIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${className}`} aria-hidden="true" />
      ) : null}
      <Paragraph minZero breakWords>
        {statusMessage}
      </Paragraph>
    </ImportNotice>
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
            <Trans id="zga9sT" /* OK */ />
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
            <Trans id="zga9sT" /* OK */ />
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
            <Trans id="dEgA5A" /* Cancel */ />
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
            <Trans id="l3s5ri" /* Import */ />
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
      <Row gap="3">
        <DialogIconTile>
          <UploadIcon size="5" aria-hidden="true" />
        </DialogIconTile>
        <Stack minZero>
          <Heading scale="lg" weight="semibold" tone="strong">
            <Trans id="FhMhTR" /* Import Data */ />
          </Heading>
          {isConfirmStep ? (
            <Paragraph scale="sm" tone="soft">
              <Trans id="AmBtT_" /* This file contains the following data. */ />
            </Paragraph>
          ) : null}
        </Stack>
      </Row>
      <Stack mt="5" space="5">
        {importStep === IMPORT_STEP_PREPARING && isImporting ? (
          <Row justify="center" py="6" align="none">
            <LoadingSpinner />
          </Row>
        ) : null}
        <ImportStatusNotice importStep={importStep} statusMessage={statusMessage} />
        {isConfirmStep ? (
          <ResponsiveGrid
            as="ul"
            columns={{
              base: 2,
              sm: 3,
            }}
            gap={2}
          >
            {filtered!.map((item: any) => {
              const Icon = item.icon;
              return (
                <ImportItemRow as="li" key={item.key}>
                  <Icon
                    className="w-5 h-5 flex-shrink-0 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <Stack minZero>
                    <ImportItemCount>{item.count.toLocaleString(i18n.locale)}</ImportItemCount>
                    <Box tone="soft" textSize="xs" truncate>
                      {item.label}
                    </Box>
                  </Stack>
                </ImportItemRow>
              );
            })}
          </ResponsiveGrid>
        ) : null}
        {isConfirmStep ? (
          <WarningTriangleIconRow role="note">
            <WarningTriangleIcon size="4" shrinkNone aria-hidden="true" />
            <p>
              <Trans
                id="t6puwr" /* Imported data will be treated as new and may duplicate data you already have. */
              />
            </p>
          </WarningTriangleIconRow>
        ) : null}
        {data?.fail?.length > 0 && showFailedItems && (
          <details data-element-id="import-data-skipped-chats-panel" className="!mt-4">
            <SummaryLine
              data-element-id="import-data-skipped-chats-toggle-button"
              layout="center"
              cursor="pointer"
              underlineOnHover
            >
              <Trans
                id="Ada8m-"
                /* Skipped {0} chats, see details */ values={{
                  0: data?.fail?.length,
                }}
              />
            </SummaryLine>
            <Stack mt="4" space="4" fullWidth>
              {data?.fail.map((item: any, index: number) => (
                <details
                  data-element-id="import-data-skipped-chat-item"
                  data-element-key={item.id}
                  className={""}
                  key={item.id}
                >
                  <ImportDataSkippedChatToggle data-element-id="import-data-skipped-chat-toggle-button">
                    {item.title ||
                      item.id ||
                      CoreI18n._({
                        id: "e43Ana" /* (Untitled) */,
                      })}
                  </ImportDataSkippedChatToggle>
                  <LazyRenderContainer minHeight={200} className="mt-1">
                    <div>
                      <Highlight language="json" className="h-[200px] overflow-auto">
                        {JSON.stringify(item, null, 2)}
                      </Highlight>
                    </div>
                  </LazyRenderContainer>
                </details>
              ))}
            </Stack>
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
      </Stack>
    </AppDialog>
  );
}
