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
  const [showHeading, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [state, setState] = useState(null);
  const [state2, setState2] = useState(null);
  const text = useRouter();
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const callback2 = () => {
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
        callback5(text?.query?.import_character);
      } else if (text?.query?.character) {
        callback5(text?.query?.character);
      }
    }
  }, [open]);
  const callback3 = async (items = []) => {
    const items2 = [];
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
      items2.push(uploadAttachmentResult);
    }
    return items2;
  };
  const callback4 = async ({ saveForLater }) => {
    if (flag2 || !state?.data) return;
    setFlag2(true);
    const value2 = toast.loading(
      CoreI18n._({
        id: "hdsaJo" /* Importing... */,
      }),
    );
    try {
      const data = state.data;
      const callback3Result = await callback3(data.trainingFiles || []);
      data.trainingFiles = callback3Result;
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
      callback2();
    } catch (error) {
      console.error("Failed to import AI agent from popup", error);
      toast.error(error?.userMessage || i18n._(messageM9_tAq));
    } finally {
      setFlag2(false);
      toast.dismiss(value2);
    }
  };
  const callback5 = async (character) => {
    if (character) {
      setFlag(true);
      setState2("");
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
          setState2(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(messageM9_tAq),
          );
          setFlag(false);
          return;
        }
        if (!response.ok) {
          setState2(i18n._(messageM9_tAq));
          setFlag(false);
          return;
        }
        const responseData = await response.json();
        setState(responseData);
      } catch (error) {
        setState2(i18n._(messageM9_tAq));
        console.error(error);
      }
      setFlag(false);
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
          callback2();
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
        {state2 ? (
          <Heading scale="lg" tone="error" layout="center" my="10">
            {state2}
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
                  callback4({
                    saveForLater: false,
                  })
                }
                variant="success"
                gap="2"
                scale="base"
                disabled={showHeading || flag2}
              >
                <Trans id="a_CfFR" /* → Use AI agent */ />
              </ActionButton>
              <ActionButton
                data-element-id="agents-import-save-button"
                onClick={() =>
                  callback4({
                    saveForLater: true,
                  })
                }
                gap="2"
                scale="base"
                disabled={showHeading || flag2}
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
