import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { messageM9_tAq } from "../ChatPage.jsx";
import { SaveIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import {
  uploadAttachment,
  getApiOrigin,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function ImportAgentsDialog({ open, setOpen, selectCharacter }) {
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [showHeading, setShowHeading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [state, setState] = useState(null);
  const [errorText, setErrorText] = useState(null);
  const text = useRouter();
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const clearImportQuery = () => {
    text.replace(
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
      if (text?.query?.import_character) {
        loadSharedCharacter(text?.query?.import_character);
      } else if (text?.query?.character) {
        loadSharedCharacter(text?.query?.character);
      }
    }
  }, [open]);
  const uploadTrainingFiles = async (items = []) => {
    const uploadedFiles = [];
    for (const item of items) {
      const uploadAttachmentResult = await uploadAttachment(item);
      if (!uploadAttachmentResult)
        throw {
          userMessage: CoreI18n._({
            id: "Q_XZU2" /* Failed to import, some of the training files are not available: {0} */,
            values: {
              0: item.metadata?.name,
            },
          }),
        };
      uploadedFiles.push(uploadAttachmentResult);
    }
    return uploadedFiles;
  };
  const importAgents = async ({ saveForLater }) => {
    if (isImporting || !state?.data) return;
    setIsImporting(true);
    const toastID = toast.loading(
      CoreI18n._({
        id: "hdsaJo" /* Importing... */,
      }),
    );
    try {
      const data = state.data;
      const uploadTrainingFilesResult = await uploadTrainingFiles(
        data.trainingFiles || [],
      );
      data.trainingFiles = uploadTrainingFilesResult;
      data.lastUsedAt = new Date();
      if (saveForLater) {
        setUserCharacters((previousUserCharacters) => [
          data,
          ...(previousUserCharacters || []),
        ]);
        toast.success(
          CoreI18n._({
            id: "bzDRB4" /* Character saved to your AI Agents library */,
          }),
        );
      } else selectCharacter(data);
      setOpen(false);
      clearImportQuery();
    } catch (error) {
      console.error("Failed to import AI agent from popup", error);
      toast.error(error?.userMessage || i18n._(messageM9_tAq));
    } finally {
      setIsImporting(false);
      toast.dismiss(toastID);
    }
  };
  const loadSharedCharacter = async (character) => {
    if (character) {
      setShowHeading(true);
      setErrorText("");
      await new Promise((resolve) => setTimeout(resolve, 2e3));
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
            }) || i18n._(messageM9_tAq),
          );
          setShowHeading(false);
          return;
        }
        if (!response.ok) {
          setErrorText(i18n._(messageM9_tAq));
          setShowHeading(false);
          return;
        }
        const responseData = await response.json();
        setState(responseData);
      } catch (error) {
        setErrorText(i18n._(messageM9_tAq));
        console.error(error);
      }
      setShowHeading(false);
    }
  };
  return (
    <AppDialog
      data-element-id="agents-import-dialog"
      wide={true}
      showCloseButton={false}
      open={open}
      setOpen={(open) => {
        setOpen(open);
        if (!open) {
          clearImportQuery();
        }
      }}
    >
      <Stack padding="4">
        {showHeading ? (
          <Heading
            scale="lg"
            className="text-center"
            my="10"
            layout="row"
            extraClassName="justify-center"
            gap="2"
          >
            <LoadingSpinner />
            <span>
              <Trans id="JcNZht" /* Loading AI agent... */ />
            </span>
          </Heading>
        ) : null}
        {errorText ? (
          <Heading scale="lg" tone="error" layout="center" my="10">
            {errorText}
          </Heading>
        ) : null}
        {state ? (
          <Stack textSize="lg" textAlign="center">
            <CurrentCharacter
              character={state?.data}
              showResetButtons={false}
              allowChange={false}
              checkPluginsAvailable={false}
              showPlugins={isChatFeatureEnabled(
                "usePlugins",
                chatRuntimeContext.serverHostConfig?.chatFeatures,
              )}
            />
            <Stack my="4" textSize="sm" textAlign="center">
              <TextLink
                data-element-id="agents-import-view-link"
                variant="link"
                href={
                  getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                  `/characters/${state?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" /* View Details */ />
              </TextLink>
            </Stack>
            <CenteredActions wrapItems gap="2">
              <ActionButton
                data-element-id="agents-import-use-button"
                onClick={() =>
                  importAgents({
                    saveForLater: false,
                  })
                }
                variant="success"
                gap="2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <Trans id="a_CfFR" /* → Use AI agent */ />
              </ActionButton>
              <ActionButton
                data-element-id="agents-import-save-button"
                onClick={() =>
                  importAgents({
                    saveForLater: true,
                  })
                }
                gap="2"
                scale="base"
                disabled={showHeading || isImporting}
              >
                <SaveIcon className="w-4 h-4" />
                <span>
                  <Trans id="n89h5a" /* Save for later */ />
                </span>
              </ActionButton>
            </CenteredActions>
          </Stack>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
