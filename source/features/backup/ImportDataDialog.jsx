import { FolderIcon } from "../../shared/icons/FolderIcon.jsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { ImportDataDialogContent } from "./ImportDataDialogContent.jsx";
import { useEffect, useState } from "react";
import {
  IMPORT_STEP_PREPARING,
  IMPORT_STEP_COMPLETED,
  IMPORT_STEP_ERROR,
  IMPORT_STEP_CONFIRM,
} from "./importSteps.js";
import { isEmptyImportData } from "./isEmptyImportData.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { ChatSearchIcon } from "../chat/search/ChatSearchIcon.jsx";
import { useCustomModels } from "../models/modelPreferences.js";
import { useUserProfiles } from "../account/accountPreferences.js";
import { useFolderList } from "../chat/history/chatListPreferences.js";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.jsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.jsx";
import { getAppStorage } from "../../services/storage/Storage.js";
import { loadExportArchive } from "../../shared/utils/files.js";
import { cloneValue } from "../../shared/utils/data.js";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.js";
import { useUserCharacters } from "../agents/useUserCharacters.js";
import { useStoredUserPrompts } from "../../services/sync/SyncResponseParser.js";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { giveImportedItemsNewIDs } from "./giveImportedItemsNewIDs.js";
import { restoreAttachmentFiles } from "./restoreAttachmentFiles.js";
import { mergeByID, mergeImportedProfiles } from "./mergeImportedItems.js";
import { useImportedSettings } from "./useImportedSettings.js";
import { describeImportedData } from "./describeImportedData.js";

export function ImportDataDialog({ open, setOpen, data, onImportDone }) {
  const [importedAttachments, setImportedAttachments] = useState([]);
  const { i18n } = useLingui();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts([]);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [currentFolders, setFolderList] = useFolderList([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [currentProfiles, setUserProfiles] = useUserProfiles([]);
  const [currentCustomModels, setCustomModels] = useCustomModels([]);
  const applyImportedSettings = useImportedSettings();
  const [statusMessage, setStatusMessage] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [importStep, setImportStep] = useState(IMPORT_STEP_PREPARING);
  const [showFailedItems, setShowFailedItems] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const importAllData = async () => {
    try {
      const success = data?.success;
      const allData = cloneValue(
        success.data || {
          chats: success.chats,
        },
      );
      if (isEmptyImportData(allData)) return;
      setIsImporting(true);
      const { blobIDs } = giveImportedItemsNewIDs(allData, {
        restoresAttachments: !!data?.attachmentsFile,
      });
      if (data?.attachmentsFile) {
        await restoreAttachmentFiles(data.attachmentsFile, blobIDs);
      }
      if (allData.chats?.length > 0) {
        await getAppStorage().setMany(allData.chats.map((chat) => ["CHAT_" + chat.chatID, chat]));
      }
      if (allData.folders?.length) {
        setFolderList(mergeByID(currentFolders, allData.folders));
      }
      if (allData.userPrompts?.length) {
        setStoredUserPrompts(mergeByID(storedUserPrompts, allData.userPrompts));
      }
      if (allData.userCharacters?.length) {
        setUserCharacters(mergeByID(userCharacters, allData.userCharacters));
      }
      if (allData.installedPlugins?.length) {
        setInstalledPlugins(mergeByID(installedPlugins, allData.installedPlugins, "uuid"));
      }
      if (allData.customModels?.length) {
        setCustomModels(mergeByID(currentCustomModels, allData.customModels));
      }
      if (allData.userProfiles?.length) {
        setUserProfiles(mergeImportedProfiles(currentProfiles, allData.userProfiles));
      }
      applyImportedSettings(allData);
      const fail = data?.fail;
      setStatusMessage(describeImportedData(allData, importedAttachments, fail));
      setImportStep(IMPORT_STEP_COMPLETED);
      setShowFailedItems(!!fail?.length);
      onImportDone?.();
    } catch (error) {
      console.error(error);
      alert(i18n._(somethingWentWrongMessage));
    } finally {
      setIsImporting(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setImportStep(IMPORT_STEP_PREPARING);
      setStatusMessage("");
      setFiltered([]);
      setShowFailedItems(false);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      validateArchive();
    }
  }, [open]);
  const validateArchive = async () => {
    const success = data?.success;
    if (!success || !(success.data || success.chats)) {
      setStatusMessage(
        CoreI18n._({
          id: "UFFTVk" /* This is not a valid archive file or it has been corrupted. */,
        }),
      );
      setImportStep(IMPORT_STEP_ERROR);
      return;
    }
    const allData = success.data || {
      chats: success.chats,
    };
    if (isEmptyImportData(allData)) {
      setStatusMessage(
        CoreI18n._({
          id: "e50-si" /* This archive file is empty. */,
        }),
      );
      setImportStep(IMPORT_STEP_ERROR);
      return;
    }
    try {
      setIsImporting(true);
      const attachmentPaths = [];
      if (data?.attachmentsFile) {
        await loadExportArchive(data?.attachmentsFile, (entryPath) => {
          if (entryPath.startsWith("attachments/")) {
            attachmentPaths.push(entryPath);
          }
        });
      }
      const length = allData.chats?.length || 0;
      const attachmentCount = attachmentPaths.length;
      const promptCount = allData.userPrompts?.length || 0;
      const agentCount = allData.userCharacters?.length || 0;
      const folderCount = allData.folders?.length || 0;
      const importOptions = [
        {
          key: "chats",
          icon: ChatSearchIcon,
          count: length,
          label: CoreI18n._({
            id: "TW0x6g" /* Chats */,
            values: {
              chatCount: length,
            },
          }),
        },
        {
          key: "attachments",
          icon: PaperclipIcon,
          count: attachmentCount,
          label: CoreI18n._({
            id: "Oz2n3Y" /* Attachments */,
            values: {
              attachmentCount,
            },
          }),
        },
        {
          key: "prompts",
          icon: BookmarkBookIcon,
          count: promptCount,
          label: CoreI18n._({
            id: "3EoXV5" /* Prompts */,
            values: {
              promptCount,
            },
          }),
        },
        {
          key: "agents",
          icon: ChatbotIcon,
          count: agentCount,
          label: CoreI18n._({
            id: "I6Udlm" /* AI agents */,
            values: {
              agentCount,
            },
          }),
        },
        {
          key: "folders",
          icon: FolderIcon,
          count: folderCount,
          label: CoreI18n._({
            id: "WIzrtH" /* Folders */,
            values: {
              folderCount,
            },
          }),
        },
      ].filter((item) => item.count > 0);
      if (importOptions.length > 0) {
        setFiltered(importOptions);
        setImportStep(IMPORT_STEP_CONFIRM);
        return;
      }
    } finally {
      setIsImporting(false);
    }
  };
  const className = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";
  const themedButtonClassName = "w-full sm:w-auto";
  const isConfirmStep = importStep === IMPORT_STEP_CONFIRM;
  return (
    <ImportDataDialogContent
      open={open}
      setOpen={setOpen}
      isConfirmStep={isConfirmStep}
      importStep={importStep}
      isImporting={isImporting}
      statusMessage={statusMessage}
      filtered={filtered}
      i18n={i18n}
      data={data}
      showFailedItems={showFailedItems}
      containerClassName={className}
      themedButtonClassName={themedButtonClassName}
      importAllData={importAllData}
    />
  );
}
