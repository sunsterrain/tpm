import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getApiOrigin } from "../../services/api/appUrls.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import type { HostConfig } from "../../shared/types";

/** Sends a request to the cloud storage service. `action` is the last part of the address. */
export function postCloudStorage(
  serverHostConfig: HostConfig,
  action: string | undefined,
  body: Record<string, any>,
) {
  return fetchAsCloudUser(getApiOrigin(serverHostConfig?.orgURL) + "/api/cloud/storage" + action, {
    method: "POST",
    body: body,
  });
}

/** Deleting files in cloud storage, and restoring or erasing the ones in "Recently deleted". */
export function createCloudFileActions({
  dataType,
  selectedDeletedType,
  pageIndex,
  serverHostConfig,
  i18n,
  scheduleSync,
  loadFiles,
  setIsBusy,
  setErrorMessage,
  setSelectedFiles,
  setPageIndex,
  setIsDeleting,
  setIsDeleteDialogOpen,
  setDeletingFileID,
  setDeletingItemID,
}: {
  dataType: string;
  selectedDeletedType: string;
  pageIndex: number;
  serverHostConfig: HostConfig;
  i18n: I18n;
  scheduleSync: () => void;
  loadFiles: (options?: Record<string, any>) => Promise<any>;
  setIsBusy: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: (value: string | null) => void;
  setSelectedFiles: Dispatch<SetStateAction<Record<string, any>>>;
  setPageIndex: Dispatch<SetStateAction<number>>;
  setIsDeleting: Dispatch<SetStateAction<boolean>>;
  setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
  setDeletingFileID: Dispatch<any>;
  setDeletingItemID: Dispatch<any>;
}) {
  /** Runs one request. The list is only refreshed when the service accepted the change. */
  const changeFiles = async ({
    action,
    body,
    refreshList,
    successMessage,
    onFinished,
  }: {
    action?: string;
    body: Record<string, any>;
    refreshList: () => void;
    successMessage?: () => string;
    onFinished?: () => void;
  }) => {
    setIsBusy(true);
    setErrorMessage(null);
    try {
      const response = await postCloudStorage(serverHostConfig, action, body);
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage as any));
        return;
      }
      scheduleSync();
      await refreshList();
      toast.success(successMessage!());
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage as any));
      console.error(error);
    } finally {
      setIsBusy(false);
      setSelectedFiles({});
      onFinished?.();
    }
  };
  const getDeletedMessage = () => CoreI18n._({ id: "uNTuV6" /* Deleted successfully! */ });
  /** Reloads the deleted files, and goes back one page when the current page is now empty. */
  const reloadDeletedFiles = async () => {
    const result = await loadFiles({ selectedType: dataType, selectedDeletedType });
    if (!result.items?.length && pageIndex > 0) {
      setPageIndex(pageIndex - 1);
      await loadFiles({ page: pageIndex - 1, selectedType: dataType, selectedDeletedType });
    }
  };
  const changeDeletedFiles = (files: File[], options: Record<string, any>) =>
    changeFiles({
      body: { ids: files.map((item: any) => item.id), type: selectedDeletedType },
      refreshList: reloadDeletedFiles,
      ...options,
    });

  return {
    deleteFiles: (files: File[]) =>
      changeFiles({
        action: "/delete",
        body: { ids: files.map((item: any) => item.id), type: dataType },
        // The message is shown right away, without waiting for the list.
        refreshList: () => {
          loadFiles({ selectedType: dataType });
        },
        successMessage: getDeletedMessage,
        onFinished: () => setDeletingFileID(null),
      }),
    deleteAllFiles: () => {
      setIsDeleting(true);
      return changeFiles({
        action: "/delete",
        body: { isDeleteAll: true, type: dataType },
        refreshList: () => {
          setPageIndex(0);
          return loadFiles({ selectedType: dataType, page: 0 });
        },
        successMessage: getDeletedMessage,
        onFinished: () => {
          setIsDeleting(false);
          setIsDeleteDialogOpen(false);
        },
      });
    },
    restoreFiles: (files: File[]) =>
      changeDeletedFiles(files, {
        action: "/restore",
        successMessage: () => CoreI18n._({ id: "wg0w_G" /* Restored successfully! */ }),
      }),
    permanentlyDeleteFiles: (files: File[]) =>
      changeDeletedFiles(files, {
        action: "/permanent-delete",
        successMessage: () => CoreI18n._({ id: "WUFbV_" /* Permanently deleted! */ }),
        onFinished: () => setDeletingItemID(null),
      }),
  };
}
