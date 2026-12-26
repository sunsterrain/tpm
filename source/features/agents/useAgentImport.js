import { useState } from "react";
import { uploadAttachment } from "../attachments/attachmentUploads.js";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { md5Hash } from "../../shared/utils/encryption.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

/** Saves, adds and imports agents. */
export function useAgentImport({
  userCharacters,
  setUserCharacters,
  scheduleSync,
  recordNewCharacterVersion,
  i18n,
}) {
  const [isImportingFile, setIsImportingFile] = useState(false);
  const saveCharacter = (character) => {
    const versionData = {
      ...userCharacters.find((userCharacter) => userCharacter.id === character.id),
      ...character,
      syncedAt: null,
    };
    setUserCharacters(
      userCharacters.map((userCharacter) =>
        userCharacter.id === character.id ? versionData : userCharacter,
      ),
    );
    scheduleSync();
    recordNewCharacterVersion({
      characterID: versionData.id,
      versionData,
    });
  };
  const importTrainingFiles = async (trainingFiles = []) => {
    const uploadedFiles = [];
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
  const handleAdd = (character) => {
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
    inputElement.onchange = (event) => {
      const file = event.target.files[0];
      const fileReader = new FileReader();
      fileReader.onload = async (event) => {
        setIsImportingFile(true);
        const toastID = toast.loading(
          CoreI18n._({
            id: "hdsaJo" /* Importing... */,
          }),
        );
        const fileContent = event.target.result;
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
        } catch (error) {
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
