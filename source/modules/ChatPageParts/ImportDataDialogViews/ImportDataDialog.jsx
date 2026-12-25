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
  IMPORT_STEP_CONFIRM,
} from "../../ChatPage.jsx";
import { UploadIcon } from "../../attachments/ImageUploader.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Highlight as SharedHighlight } from "../../Highlight.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { SummaryLine } from "../../components/ui/SummaryLine.jsx";
export function ImportDataDialogView({
  open,
  setOpen,
  matches,
  importStep,
  isImporting,
  statusMessage,
  filtered,
  i18n,
  data,
  showFailedItems,
  containerClassName,
  themedButtonClassName,
  handleThemedButtonClick,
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
      <Row gap="3">
        <Stack
          tone="link"
          fill="blue"
          box="10"
          layout="row"
          align="center"
          justify="center"
          rounded="xl"
          shrinkNone
        >
          <UploadIcon className="w-5 h-5" aria-hidden="true" />
        </Stack>
        <Stack minZero>
          <Heading scale="lg" weight="semibold" tone="strong">
            <Trans id="FhMhTR" /* Import Data */ />
          </Heading>
          {matches ? (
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
        {(() => {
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
            <Stack
              tone="label"
              layout="row"
              align="start"
              gap="3"
              textSize="sm"
              className="sm:text-base"
            >
              {StatusIcon ? (
                <StatusIcon
                  className={`w-5 h-5 mt-0.5 flex-shrink-0 ${className}`}
                  aria-hidden="true"
                />
              ) : null}
              <Paragraph minZero breakWords>
                {statusMessage}
              </Paragraph>
            </Stack>
          );
        })()}
        {matches ? (
          <ResponsiveGrid
            as="ul"
            columns={{
              base: 2,
              sm: 3,
            }}
            gap={2}
          >
            {filtered.map((item) => {
              const _Viewt = item.icon;
              return (
                <Row
                  as="li"
                  gap="3"
                  rounded="xl"
                  bordered
                  line="slate"
                  fill="mist"
                  padding="3"
                  minZero
                  key={item.key}
                >
                  <_Viewt
                    className="w-5 h-5 flex-shrink-0 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <Stack minZero>
                    <Box
                      tone="strong"
                      textSize="base"
                      weight="semibold"
                      tabular
                    >
                      {item.count.toLocaleString(i18n.locale)}
                    </Box>
                    <Box tone="soft" textSize="xs" truncate>
                      {item.label}
                    </Box>
                  </Stack>
                </Row>
              );
            })}
          </ResponsiveGrid>
        ) : null}
        {matches ? (
          <Row
            role="note"
            gap="2"
            rounded="xl"
            className="bg-amber-50"
            padding="3"
            textSize="sm"
            extraClassName="text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
          >
            <WarningTriangleIcon
              className="w-4 h-4 flex-shrink-0"
              aria-hidden="true"
            />
            <p>
              <Trans
                id="t6puwr" /* Imported data will be treated as new and may duplicate data you already have. */
              />
            </p>
          </Row>
        ) : null}
        {data?.fail?.length > 0 && showFailedItems && (
          <details
            data-element-id="import-data-skipped-chats-panel"
            className="!mt-4"
          >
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
              {data?.fail.map((item, index) => (
                <details
                  data-element-id="import-data-skipped-chat-item"
                  data-element-key={item.id}
                  className={""}
                  key={item.id}
                >
                  <SummaryLine
                    data-element-id="import-data-skipped-chat-toggle-button"
                    cursor="pointer"
                    underlineOnHover
                    className="max-w-[300px] mx-auto"
                  >
                    {item.title ||
                      item.id ||
                      CoreI18n._({
                        id: "e43Ana" /* (Untitled) */,
                      })}
                  </SummaryLine>
                  <LazyRenderContainer minHeight={200} className="mt-1">
                    <div>
                      <SharedHighlight
                        language="json"
                        className="h-[200px] overflow-auto"
                      >
                        {JSON.stringify(item, null, 2)}
                      </SharedHighlight>
                    </div>
                  </LazyRenderContainer>
                </details>
              ))}
            </Stack>
          </details>
        )}
        {(() => {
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
                      setOpen(false);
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
                    onClick={() => setOpen(false)}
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
                    onClick={() => setOpen(false)}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="import-data-confirm-button"
                    theme="slate"
                    className={themedButtonClassName}
                    disabled={isImporting}
                    onClick={() => handleThemedButtonClick()}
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
        })()}
      </Stack>
    </AppDialog>
  );
}
