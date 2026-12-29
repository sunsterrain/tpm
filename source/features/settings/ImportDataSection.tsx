import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { readZipEntryAsString } from "../../shared/utils/files.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { ButtonImportIcon } from "./ui/ButtonImportIcon.tsx";
import { Trans } from "@lingui/react";
import type { Dispatch, SetStateAction } from "react";

interface ImportDataSectionProps {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  onImportData: (value: any) => void;
  i18n: any;
  isProcessing: boolean;
}

export function ImportDataSection({
  setIsProcessing,
  setErrorMessage,
  onImportData,
  i18n,
  isProcessing,
}: ImportDataSectionProps) {
  return (
    <ActionButton
      icon={<ButtonImportIcon />}
      data-element-id="settings-data-import-button"
      type="button"
      onClick={() => {
        const inputElement: any = document.createElement("input");
        inputElement.type = "file";
        inputElement.accept = ["application/json", "application/zip"];
        inputElement.onchange = async (event: any) => {
          const attachmentsFile = event.target!.files[0];
          if (attachmentsFile) {
            setIsProcessing(true);
            setErrorMessage("");
            try {
              if (
                attachmentsFile.name.endsWith(".zip") ||
                attachmentsFile.type === "application/zip"
              ) {
                const zipEntryAsString = await readZipEntryAsString(attachmentsFile, "data.json");
                try {
                  const parsed = JSON.parse(zipEntryAsString);
                  if (parsed.data?.chats?.chunks) {
                    const items = [];
                    for (const chunk of parsed.data.chats.chunks) {
                      const zipEntryAsString = await readZipEntryAsString(attachmentsFile, chunk);
                      try {
                        const parsed = JSON.parse(zipEntryAsString);
                        if (Array.isArray(parsed)) {
                          items.push(...parsed);
                        } else {
                          console.warn("Invalid chunk data, expected array:", parsed);
                        }
                      } catch (error) {
                        console.error("Failed to parse chunk JSON:", error, chunk);
                      }
                    }
                    parsed.data.chats = items;
                  }
                  onImportData({
                    success: parsed,
                    attachmentsFile,
                  });
                } catch (error) {
                  console.error("import error", error);
                  setErrorMessage(i18n._(somethingWentWrongMessage));
                }
              } else {
                const fileReader = new FileReader();
                fileReader.onload = (event: any) => {
                  const fileContent = event.target!.result;
                  try {
                    const parsed = JSON.parse(fileContent);
                    onImportData({
                      success: parsed,
                    });
                  } catch (error) {
                    console.error(error);
                    setErrorMessage(i18n._(somethingWentWrongMessage));
                  } finally {
                    setIsProcessing(false);
                  }
                };
                fileReader.readAsText(attachmentsFile);
                return;
              }
            } catch (error) {
              console.error(error);
              setErrorMessage(i18n._(somethingWentWrongMessage));
            } finally {
              setIsProcessing(false);
            }
          }
        };
        inputElement.click();
      }}
      className="transition-colors disabled:cursor-default"
      padding="mini"
      disabled={isProcessing}
    >
      <Trans id="Import" />
    </ActionButton>
  );
}
