import { DeleteAllCloudFilesDialog } from "./DeleteAllCloudFilesDialog.tsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CloudFilesToolbar } from "./CloudFilesToolbar.tsx";
import { CloudFilesTable } from "./CloudFilesTable.tsx";
import { resourceTypes, DATA_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";

import { BackButton } from "./ui/BackButton.tsx";

import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.tsx";
import { CenteredLoadingArea } from "../../shared/ui/layout/CenteredLoadingArea.tsx";

import {
  ChatsRow,
  CloudFilesTypeButton,
  InfoCircleIconRow,
  NoResultsSection,
} from "./CloudFilesElements.tsx";
import { useCloudFiles } from "./useCloudFiles.ts";

export function CloudFiles({
  dataType,
  onBackButtonClicked,
}: {
  dataType: string;
  onBackButtonClicked: () => void;
}) {
  const { i18n } = useLingui();
  const serverHostConfig = useServerHostConfig();
  const { scheduleSync, syncStats } = useSession();
  const numberFormat = new Intl.NumberFormat(i18n.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  });
  const {
    isBusy,
    deletingFileID,
    setDeletingFileID,
    deletingItemID,
    setDeletingItemID,
    pendingFileID,
    setPendingFileID,
    selectedFiles,
    sort,
    pageIndex,
    totalCount,
    totalSize,
    errorMessage,
    cloudFiles,
    selectedDeletedType,
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    confirmText,
    setConfirmText,
    isDeleting,
    isChangingDeletedType,
    deleteAllConfirmPhrase,
    showsDeletedFiles,
    updateSelectedFiles,
    toggleSelectedFile,
    changeSort,
    changePage,
    deleteFiles,
    deleteAllFiles,
    restoreFiles,
    permanentlyDeleteFiles,
    changeDeletedType,
    selectedFileCount,
    isDeletingEveryFile,
    pageCount,
  } = useCloudFiles({ dataType, serverHostConfig, i18n, scheduleSync });
  return (
    <ContainerBox layout="column" gapY="4" minHeight="450px">
      <Column gapY="4">
        <BackButton
          data-element-id="cloud-files-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id="h4ON-K" /* Back to Cloud Sync & Backup */ />
        </BackButton>
        <Heading level={3} scale="xl" weight="bold">
          {i18n._(DATA_TYPE_LABEL_MESSAGES[dataType])}
        </Heading>
      </Column>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
      {isDeleteDialogOpen ? (
        <DeleteAllCloudFilesDialog
          isBusy={isBusy}
          isDeleting={isDeleting}
          dataType={dataType}
          deleteAllConfirmPhrase={deleteAllConfirmPhrase}
          confirmText={confirmText}
          setConfirmText={setConfirmText}
          deleteAllFiles={deleteAllFiles}
          setIsDeleteDialogOpen={setIsDeleteDialogOpen}
        />
      ) : null}
      {showsDeletedFiles ? (
        <ChatsRow>
          {[
            {
              label: <Trans id="8Q-lLG" /* Chats */ />,
              value: "chat",
            },
            {
              label: <Trans id="uHkL3b" /* AI Agents */ />,
              value: "agent",
            },
            {
              label: <Trans id="Qmr3jO" /* Prompts */ />,
              value: "prompt",
            },
            {
              label: <Trans id="ohUJJM" /* Plugins */ />,
              value: "plugin",
            },
            {
              label: <Trans id="HSh8u_" /* Folders */ />,
              value: "folder",
            },
          ].map((item) => (
            <AnimatedTabTrack
              data-element-id="cloud-files-type-tab"
              data-element-key={item.value}
              tone={selectedDeletedType === item.value ? "strong" : "label"}
              fill={selectedDeletedType === item.value ? "slateGlass" : undefined}
              highlight={selectedDeletedType === item.value ? undefined : "glassSoft"}
              key={item.value}
            >
              <CloudFilesTypeButton
                data-element-id="cloud-files-type-button"
                onClick={() => changeDeletedType(item.value)}
                disabled={isChangingDeletedType}
              >
                {item.label}
              </CloudFilesTypeButton>
            </AnimatedTabTrack>
          ))}
        </ChatsRow>
      ) : null}
      {totalCount > 0 && !isChangingDeletedType ? (
        <Stack layout="column" gapY="4">
          <CloudFilesToolbar
            showsDeletedFiles={showsDeletedFiles}
            selectedFileCount={selectedFileCount}
            totalSize={totalSize}
            syncStats={syncStats}
            numberFormat={numberFormat}
            totalCount={totalCount}
            updateSelectedFiles={updateSelectedFiles}
            permanentlyDeleteFiles={permanentlyDeleteFiles}
            files={cloudFiles}
            selectedFiles={selectedFiles}
            isBusy={isBusy}
            deletingItemID={deletingItemID}
            pendingFileID={pendingFileID}
            restoreFiles={restoreFiles}
            deleteFiles={deleteFiles}
            deletingFileID={deletingFileID}
            isDeletingEveryFile={isDeletingEveryFile}
            isDeleting={isDeleting}
            setIsDeleteDialogOpen={setIsDeleteDialogOpen}
          />
          {dataType === resourceTypes.BLOB ? (
            <InfoCircleIconRow>
              <InfoCircleIcon size="5" shrinkNone tone="slate-500" />
              <span>
                <Trans
                  id="n4yjgM" /* These files may be used in your chats, projects, or agents. Deleting a file here will not... */
                />
              </span>
            </InfoCircleIconRow>
          ) : null}
          <CloudFilesTable
            isBusy={isBusy}
            selectedFileCount={selectedFileCount}
            files={cloudFiles}
            updateSelectedFiles={updateSelectedFiles}
            dataType={dataType}
            changeSort={changeSort}
            sort={sort}
            showsDeletedFiles={showsDeletedFiles}
            selectedFiles={selectedFiles}
            toggleSelectedFile={toggleSelectedFile}
            deletingItemID={deletingItemID}
            setDeletingItemID={setDeletingItemID}
            permanentlyDeleteFiles={permanentlyDeleteFiles}
            pendingFileID={pendingFileID}
            setPendingFileID={setPendingFileID}
            restoreFiles={restoreFiles}
            deletingFileID={deletingFileID}
            setDeletingFileID={setDeletingFileID}
            deleteFiles={deleteFiles}
            pageIndex={pageIndex}
            totalCount={totalCount}
            changePage={changePage}
            pageCount={pageCount}
          />
        </Stack>
      ) : isChangingDeletedType || errorMessage ? (
        errorMessage ? null : (
          <CenteredLoadingArea>
            <LoadingSpinner />
          </CenteredLoadingArea>
        )
      ) : (
        <NoResultsSection>
          <Trans id="Ev2r9A" /* No results */ />
        </NoResultsSection>
      )}
    </ContainerBox>
  );
}
