import type { I18n } from "@lingui/core";
import type { Agent } from "../../shared/types";
import { useState } from "react";
import { uploadAttachment } from "../attachments/attachmentUploads.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { md5Hash } from "../../shared/utils/encryption.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

/** Saves, adds and imports agents. */
export function useAgentImport({
  userCharacters,
  setUserCharacters,
  scheduleSync,
  recordNewCharacterVersion,
  i18n,
}: {
  userCharacters: Agent[];
  setUserCharacters: (value: any) => void;
  scheduleSync: (...args: any[]) => any;
  recordNewCharacterVersion: any;
  i18n: I18n;
}) {
  const [isImportingFile, setIsImportingFile] = useState(false);
  const saveCharacter = (character: Agent) => {
    const versionData = {
      ...userCharacters.find((userCharacter: Agent) => userCharacter.id === character.id),
      ...character,
      syncedAt: null,
    };
    setUserCharacters(
      userCharacters.map((userCharacter: Agent) =>
        userCharacter.id === character.id ? versionData : userCharacter,
      ),
    );
    scheduleSync();
    recordNewCharacterVersion({
      characterID: versionData.id,
      versionData,
    });
  };
  const importTrainingFiles = async (trainingFiles: any[] = []) => {
    const uploadedFiles: any[] = [];
    for (const trainingFile of trainingFiles) {
      const uploadedAttachment = await uploadAttachment(trainingFile);
      if (!uploadedAttachment)
        throw {
          userMessage: CoreI18n._({
            id: "TdwkIA" /* Some of the training files are not available: {0} */,
            values: {
              0: trainingFile.metadata?.name,
            },
          }),
        };
      uploadedFiles.push(uploadedAttachment);
    }
    return uploadedFiles;
  };
  const handleAdd = (character: Agent) => {
    const versionData = {
      ...character,
      id: "a-" + uuidv4(),
      type: "user",
      color: "#fff",
      createdAt: new Date(),
      lastUsedAt: new Date(),
      syncedAt: null,
    };
    setUserCharacters([versionData, ...(userCharacters || [])]);
    scheduleSync();
    recordNewCharacterVersion({
      characterID: versionData.id,
      versionData,
    });
  };
  const importAgentFile = () => {
    if (isImportingFile) return;
    const inputElement = document.createElement("input");
    inputElement.type = "file";
    inputElement.accept = "application/json";
    inputElement.onchange = (event: any) => {
      const file = event.target!.files[0];
      const fileReader = new FileReader();
      fileReader.onload = async (event: any) => {
        setIsImportingFile(true);
        const toastID = toast.loading(
          CoreI18n._({
            id: "hdsaJo" /* Importing... */,
          }),
        );
        const fileContent = event.target!.result;
        try {
          const agentExport = JSON.parse(fileContent);
          const computedChecksum = md5Hash(JSON.stringify(agentExport.data));
          if (agentExport.checksum !== computedChecksum) {
            toast.error(
              CoreI18n._({
                id: "tea9y8" /* Failed to import because the file is corrupted */,
              }),
            );
            return;
          }
          const importedData = agentExport.data;
          const importedTrainingFiles = await importTrainingFiles(importedData.trainingFiles || []);
          importedData.trainingFiles = importedTrainingFiles;
          handleAdd(importedData);
          toast.success(
            CoreI18n._({
              id: "PZkaBL" /* Imported successfully! */,
            }),
          );
        } catch (error: any) {
          console.error("Failed to import AI agent from JSON", error);
          toast.error(error?.userMessage || i18n._(somethingWentWrongMessage));
        } finally {
          setIsImportingFile(false);
          toast.dismiss(toastID);
        }
      };
      fileReader.readAsText(file);
    };
    inputElement.click();
  };
  return { isImportingFile, saveCharacter, handleAdd, importAgentFile };
}
