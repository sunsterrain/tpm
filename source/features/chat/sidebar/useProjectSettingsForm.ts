import { useState, useEffectEvent, useEffect } from "react";
import { revokeBlobUrls } from "../../../shared/utils/revokeBlobUrls.ts";
import { defaultExportSelections } from "../../backup/dataTypes.ts";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import { saveBlob } from "../../../services/storage/ChatStorage.ts";
import { toast } from "react-hot-toast";
import type { DynamicContextEndpoint, Folder, SyncStats } from "../../../shared/types";

/** The project settings being edited: the saved values, the changes, and saving. */
export function useProjectSettingsForm({
  folder,
  syncStats,
  cloudTokenPayload,
  syncSettingsEnabledMap,
  onSaved,
  isModelSettingsEnabled,
  scheduleSync,
}: {
  folder: Folder;
  syncStats: SyncStats | null;
  cloudTokenPayload: Record<string, any> | null;
  syncSettingsEnabledMap: Record<string, boolean>;
  onSaved: (...args: any[]) => any;
  isModelSettingsEnabled: boolean;
  scheduleSync: () => void;
}) {
  const systemMessage = folder?.settings?.systemMessage || "";
  const savedModel = folder?.settings?.model || null;
  const savedFiles = folder?.settings?.files || [];
  const assignedAgentID = folder?.settings?.assignedAgentID || null;
  const savedDynamicContextEndpoints = folder?.settings?.dynamicContextEndpoints || [];
  const hasMemoryEnabled = !!folder?.settings?.memoryEnabled;
  const [draftSystemMessage, setDraftSystemMessage] = useState(systemMessage);
  const [model, setModel] = useState(savedModel);
  const [files, setFiles] = useState(savedFiles);
  const [selectedAgentID, setSelectedAgentID] = useState(assignedAgentID);
  const [dynamicContextEndpoints, setDynamicContextEndpoints] = useState(
    savedDynamicContextEndpoints,
  );
  const [memoryEnabled, setMemoryEnabled] = useState(hasMemoryEnabled);
  const [folderTitle, setFolderTitle] = useState(folder?.title || "");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const handleRevokeBlobUrls = useEffectEvent(() => {
    revokeBlobUrls(files);
  });
  useEffect(
    () => () => {
      handleRevokeBlobUrls();
    },
    [],
  );
  const forceUploadFile =
    syncStats?.apis?.blobv2 &&
    cloudTokenPayload &&
    (syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments);
  const uploadFiles = async () => {
    const memoryBlobURLs: any[] = [];
    return {
      files: await Promise.all(
        files.map(async (file: any) => {
          let blob;
          const memoryBlobURL = file.metadata?.memoryBlobURL;
          if (!memoryBlobURL) return file;
          const localBlobID = file.metadata?.localBlobID || file.id || uuidv4();
          const name =
            file.metadata?.name ||
            i18n._({
              id: "-K1Lj4" /* Unknown file */,
            });
          if (!memoryBlobURL.startsWith("blob:"))
            throw {
              userMessage: i18n._({
                id: "e0KUgA" /* The project document "{fileName}" is no longer available or invalid. Please remove it and... */,
                values: {
                  fileName: name,
                },
              }),
            };
          try {
            const response = await fetch(memoryBlobURL);
            blob = await response.blob();
          } catch (error: any) {
            console.error("Failed to load memory blob:", error);
          }
          if (!blob || (file.metadata?.size > 0 && blob.size === 0))
            throw {
              userMessage: i18n._({
                id: "e0KUgA" /* The project document "{fileName}" is no longer available or invalid. Please remove it and... */,
                values: {
                  fileName: name,
                },
              }),
            };
          await saveBlob({
            id: localBlobID,
            blob,
          });
          memoryBlobURLs.push(memoryBlobURL);
          return {
            ...file,
            metadata: {
              ...file.metadata,
              localBlobID,
              memoryBlobURL: undefined,
            },
          };
        }),
      ),
      memoryBlobURLs,
    };
  };
  const saveProjectSettings = async () => {
    if (
      (dynamicContextEndpoints || []).some(
        (dynamicContextEndpoint: DynamicContextEndpoint) =>
          !dynamicContextEndpoint.name ||
          (dynamicContextEndpoint?.source !== "static" && !dynamicContextEndpoint.url),
      )
    ) {
      toast.error(
        i18n._({
          id: "NdMF3Q" /* All Dynamic Context Endpoints must have a name and a URL */,
        }),
      );
      return;
    }
    try {
      const { files, memoryBlobURLs } = await uploadFiles();
      onSaved({
        title: folderTitle,
        settings: {
          systemMessage: draftSystemMessage,
          model: isModelSettingsEnabled ? model : savedModel,
          files,
          assignedAgentID: selectedAgentID,
          dynamicContextEndpoints,
          memoryEnabled,
        },
      });
      revokeBlobUrls(memoryBlobURLs);
      scheduleSync();
    } catch (error: any) {
      console.error("Error saving project settings:", error);
      toast.error(
        error.userMessage ||
          error.message ||
          i18n._({
            id: "TXBwm_" /* Error saving project */,
          }),
      );
    }
  };
  const getIds = (files: File[]) => files.map((file: any) => file.id).join("");
  const hasUnsavedChanges =
    folderTitle !== (folder?.title || "") ||
    draftSystemMessage !== systemMessage ||
    (isModelSettingsEnabled && model !== savedModel) ||
    selectedAgentID !== assignedAgentID ||
    getIds(files) !== getIds(savedFiles) ||
    JSON.stringify(dynamicContextEndpoints) !== JSON.stringify(savedDynamicContextEndpoints) ||
    memoryEnabled !== hasMemoryEnabled;
  const discardChanges = () => {
    revokeBlobUrls(files);
    setFolderTitle(folder?.title || "");
    setDraftSystemMessage(systemMessage);
    setModel(savedModel);
    setFiles(savedFiles);
    setDynamicContextEndpoints(savedDynamicContextEndpoints);
    setSelectedAgentID(assignedAgentID);
    setMemoryEnabled(hasMemoryEnabled);
    setIsEditingTitle(false);
  };
  return {
    draftSystemMessage,
    setDraftSystemMessage,
    model,
    setModel,
    files,
    setFiles,
    selectedAgentID,
    setSelectedAgentID,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    memoryEnabled,
    setMemoryEnabled,
    folderTitle,
    setFolderTitle,
    isEditingTitle,
    setIsEditingTitle,
    forceUploadFile,
    saveProjectSettings,
    discardChanges,
    hasUnsavedChanges,
  };
}
