import { DeleteAllCloudFilesDialog } from "./DeleteAllCloudFilesDialog.jsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloudFilesToolbar } from "./CloudFilesToolbar.jsx";
import { CloudFilesTable } from "./CloudFilesTable.jsx";
import { resourceTypes, DATA_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.js";
import { useServerHostConfig } from "../../services/api/serverHostConfig.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";

import { BackButton } from "./ui/BackButton.jsx";

import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.jsx";
import { CenteredLoadingArea } from "../../shared/ui/layout/CenteredLoadingArea.jsx";

import {
  ChatsRow,
  CloudFilesTypeButton,
  InfoCircleIconRow,
  NoResultsSection,
} from "./CloudFilesElements.jsx";
import { useCloudFiles } from "./useCloudFiles.js";

export function CloudFiles({ dataType, onBackButtonClicked }) {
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
    handleScheduleSync,
    deleteAllFiles,
    deleteCloudFiles,
    restoreFiles,
    changeDeletedType,
    selectedFileCount,
    isDeletingEveryFile,
    pageCount,
  } = useCloudFiles({ dataType, serverHostConfig, i18n, scheduleSync });
  return (
    <ContainerBox layout="column" gapY="4" className="min-h-[450px]">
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
            count={totalSize}
            syncStats={syncStats}
            numberFormat={numberFormat}
            totalCount={totalCount}
            updateSelectedFiles={updateSelectedFiles}
            handleScheduleSync={restoreFiles}
            files={cloudFiles}
            selectedFiles={selectedFiles}
            isBusy={isBusy}
            deletingItemID={deletingItemID}
            pendingFileID={pendingFileID}
            deleteCloudFiles={deleteCloudFiles}
            handleDownloadFiles={handleScheduleSync}
            deletingFileID={deletingFileID}
            isDeletingEveryFile={isDeletingEveryFile}
            isDeleting={isDeleting}
            setIsDeleteDialogOpen={setIsDeleteDialogOpen}
          />
          {dataType === resourceTypes.BLOB ? (
            <InfoCircleIconRow>
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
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
            handleScheduleSync={restoreFiles}
            pendingFileID={pendingFileID}
            setPendingFileID={setPendingFileID}
            deleteCloudFiles={deleteCloudFiles}
            deletingFileID={deletingFileID}
            setDeletingFileID={setDeletingFileID}
            handleDownloadFiles={handleScheduleSync}
            count={pageIndex}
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
