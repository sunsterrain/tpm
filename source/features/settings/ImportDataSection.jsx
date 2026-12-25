import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { readZipEntryAsString } from "../../shared/utils/files.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { ButtonImportIcon } from "./ui/ButtonImportIcon.jsx";
import { Trans } from "@lingui/react";

export function ImportDataSection({
  setIsProcessing,
  setErrorMessage,
  onImportData,
  i18n,
  isProcessing,
}) {
  return (
    <ActionButton
      data-element-id="settings-data-import-button"
      type="button"
      onClick={() => {
        const inputElement = document.createElement("input");
        inputElement.type = "file";
        inputElement.accept = ["application/json", "application/zip"];
        inputElement.onchange = async (event) => {
          const attachmentsFile = event.target.files[0];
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
                fileReader.onload = (event) => {
                  const fileContent = event.target.result;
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
      transition="colors"
      padding="mini"
      disabledCursor
      disabled={isProcessing}
    >
      <ButtonImportIcon />
      <span>
        <Trans id="l3s5ri" /* Import */ />
      </span>
    </ActionButton>
  );
}
