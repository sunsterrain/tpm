import type { ComponentProps } from "react";
import { IconButton } from "../../shared/ui/IconButton.tsx";

import { DeleteAllCloudFilesDialog } from "./DeleteAllCloudFilesDialog.tsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CloudFilesToolbar } from "./CloudFilesToolbar.tsx";
import { CloudFilesTable } from "./CloudFilesTable.tsx";
import { resourceTypes, DATA_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

import { BackButton } from "./ui/BackButton.tsx";

import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.tsx";
import { CenteredLoadingArea } from "../../shared/ui/layout/CenteredLoadingArea.tsx";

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
    <div className="@container flex flex-col gap-y-4 min-h-[450px]">
      <div className="flex flex-col gap-y-4">
        <BackButton
          data-element-id="cloud-files-back-button"
          onClick={() => {
            onBackButtonClicked();
          }}
        >
          <Trans id={"Back to Cloud Sync & Backup"} />
        </BackButton>
        <h3 className="text-xl font-bold">{i18n._(DATA_TYPE_LABEL_MESSAGES[dataType])}</h3>
      </div>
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
        <div className="flex flex-row gap-2 overflow-x-auto custom-scrollbar pb-2">
          {[
            {
              label: <Trans id="Chats" />,
              value: "chat",
            },
            {
              label: <Trans id="AI Agents" />,
              value: "agent",
            },
            {
              label: <Trans id="Prompts" />,
              value: "prompt",
            },
            {
              label: <Trans id="Plugins" />,
              value: "plugin",
            },
            {
              label: <Trans id="Folders" />,
              value: "folder",
            },
          ].map((item) => (
            <AnimatedTabTrack
              data-element-id="cloud-files-type-tab"
              data-element-key={item.value}
              className={`${selectedDeletedType === item.value ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"} ${selectedDeletedType === item.value ? "bg-slate-900/10 dark:bg-white/10" : ""} ${selectedDeletedType === item.value ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/10"}`}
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
        </div>
      ) : null}
      {totalCount > 0 && !isChangingDeletedType ? (
        <div className="flex flex-col gap-y-4">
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
              <InfoCircleIcon className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span>
                <Trans id="These files may be used in your chats, projects, or agents. Deleting a file here will not remove the associated chat, but the chat may not display correctly if it references a deleted file." />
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
        </div>
      ) : errorMessage ? null : isChangingDeletedType ? (
        <CenteredLoadingArea>
          <LoadingSpinner />
        </CenteredLoadingArea>
      ) : (
        <div className="pb-8 pt-8 text-center text-slate-600 dark:text-slate-400">
          <Trans id="No results" />
        </div>
      )}
    </div>
  );
}

function CloudFilesTypeButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="flex-1 flex items-center gap-2 whitespace-nowrap outline-none text-sm font-medium disabled:pointer-events-none"
      {...props}
    />
  );
}

function InfoCircleIconRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex w-full text-slate-700 dark:text-slate-300 p-3 bg-slate-100 dark:bg-slate-800 rounded-lg gap-2 text-xs"
      {...props}
    />
  );
}
