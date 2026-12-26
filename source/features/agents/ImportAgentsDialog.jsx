import { ImportAgentsDialogView } from "./ImportAgentsDialogView.jsx";

import { unableToImportAiAgentMessage } from "./unableToImportAiAgentMessage.js";

import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { uploadAttachment } from "../attachments/attachmentUploads.js";

import { getApiOrigin } from "../../services/api/appUrls.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useUserCharacters } from "./useUserCharacters.js";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export function ImportAgentsDialog({ open, setOpen, selectCharacter }) {
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [showHeading, setShowHeading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [errorText, setErrorText] = useState(null);
  const router = useRouter();
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const clearImportQuery = () => {
    router.replace(
      {
        pathname: "/",
      },
      undefined,
      {
        shallow: true,
      },
    );
  };
  useEffect(() => {
    if (open) {
      if (router?.query?.import_character) {
        loadSharedCharacter(router?.query?.import_character);
      } else if (router?.query?.character) {
        loadSharedCharacter(router?.query?.character);
      }
    }
  }, [open]);
  const uploadTrainingFiles = async (items = []) => {
    const uploadedFiles = [];
    for (const item of items) {
      const uploadedAttachment = await uploadAttachment(item);
      if (!uploadedAttachment)
        throw {
          userMessage: CoreI18n._({
            id: "Q_XZU2" /* Failed to import, some of the training files are not available: {0} */,
            values: {
              0: item.metadata?.name,
            },
          }),
        };
      uploadedFiles.push(uploadedAttachment);
    }
    return uploadedFiles;
  };
  const importAgents = async ({ saveForLater }) => {
    if (isImporting || !responseData?.data) return;
    setIsImporting(true);
    const toastID = toast.loading(
      CoreI18n._({
        id: "hdsaJo" /* Importing... */,
      }),
    );
    try {
      const importedData = responseData.data;
      const uploadedTrainingFiles = await uploadTrainingFiles(importedData.trainingFiles || []);
      importedData.trainingFiles = uploadedTrainingFiles;
      importedData.lastUsedAt = new Date();
      if (saveForLater) {
        setUserCharacters((previousUserCharacters) => [
          importedData,
          ...(previousUserCharacters || []),
        ]);
        toast.success(
          CoreI18n._({
            id: "bzDRB4" /* Character saved to your AI Agents library */,
          }),
        );
      } else selectCharacter(importedData);
      setOpen(false);
      clearImportQuery();
    } catch (error) {
      console.error("Failed to import AI agent from popup", error);
      toast.error(error?.userMessage || i18n._(unableToImportAiAgentMessage));
    } finally {
      setIsImporting(false);
      toast.dismiss(toastID);
    }
  };
  const loadSharedCharacter = async (character) => {
    if (character) {
      setShowHeading(true);
      setErrorText("");
      await new Promise((resolve) => setTimeout(resolve, 2000));
      try {
        const response = await fetch(
          getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
            "/api/shared_characters/" +
            character,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + Cookies.get("org_token"),
            },
          },
        );
        if (response.status >= 400) {
          const responseData = await response.json();
          setErrorText(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(unableToImportAiAgentMessage),
          );
          setShowHeading(false);
          return;
        }
        if (!response.ok) {
          setErrorText(i18n._(unableToImportAiAgentMessage));
          setShowHeading(false);
          return;
        }
        const responseData = await response.json();
        setResponseData(responseData);
      } catch (error) {
        setErrorText(i18n._(unableToImportAiAgentMessage));
        console.error(error);
      }
      setShowHeading(false);
    }
  };
  return (
    <ImportAgentsDialogView
      open={open}
      setOpen={setOpen}
      clearImportQuery={clearImportQuery}
      showHeading={showHeading}
      errorText={errorText}
      responseData={responseData}
      chatRuntimeContext={chatRuntimeContext}
      importAgents={importAgents}
      isImporting={isImporting}
    />
  );
}
