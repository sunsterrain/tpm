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
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import * as NextRouter from "next/router";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ImportAgentsDialog({ open, setOpen, selectCharacter }) {
  let [value, callback] = UserCharactersHook(null),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    text = (0, NextRouter.useRouter)(),
    chatRuntimeContext = useChatRuntimeContext(),
    { i18n } = useLingui(),
    callback2 = () => {
      text.replace(
        {
          pathname: "/",
        },
        void 0,
        {
          shallow: true,
        },
      );
    };
  React.useEffect(() => {
    open &&
      (text?.query?.import_character
        ? callback5(text?.query?.import_character)
        : text?.query?.character && callback5(text?.query?.character));
  }, [open]);
  let callback3 = async (items = []) => {
      let items2 = [];
      for (let item of items) {
        let uploadAttachmentResult = await uploadAttachment(item);
        if (!uploadAttachmentResult)
          throw {
            userMessage: CoreI18n._({
              id: "Q_XZU2",
              values: {
                0: item.metadata?.name,
              },
            }),
          };
        items2.push(uploadAttachmentResult);
      }
      return items2;
    },
    callback4 = async ({ saveForLater }) => {
      if (flag2 || !state?.data) return;
      setFlag2(true);
      let value2 = toast.loading(
        CoreI18n._({
          id: "hdsaJo",
        }),
      );
      try {
        let data = state.data,
          callback3Result = await callback3(data.trainingFiles || []);
        data.trainingFiles = callback3Result;
        data.lastUsedAt = new Date();
        if (saveForLater) {
          callback((value3) => [data, ...(value3 || [])]);
          toast.success(
            CoreI18n._({
              id: "bzDRB4",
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
    },
    callback5 = async (value2) => {
      if (value2) {
        setFlag(true);
        setState2("");
        await new Promise((resolve) => setTimeout(resolve, 2e3));
        try {
          let response = await fetch(
            getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
              "/api/shared_characters/" +
              value2,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + JsCookieJsCookie.get("org_token"),
              },
            },
          );
          if (response.status >= 400) {
            let data = await response.json();
            setState2(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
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
          let data2 = await response.json();
          setState(data2);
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
      setOpen={(open2) => {
        setOpen(open2);
        open2 || callback2();
      }}
    >
      <Stack padding="4">
        {flag ? (
          <Text
            as="h2"
            scale="lg"
            layout="row"
            gap="2"
            className="text-center my-10 justify-center"
          >
            <LoadingSpinner />
            <span>
              <Trans id="JcNZht" />
            </span>
          </Text>
        ) : null}
        {state2 ? (
          <Text
            as="h2"
            tone="error"
            scale="lg"
            layout="center"
            className="my-10"
          >
            {state2}
          </Text>
        ) : null}
        {state ? (
          <div className="text-lg text-center">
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
            <Stack textSize="sm" textAlign="center" className="my-4">
              <TextLink
                data-element-id="agents-import-view-link"
                variant="link"
                href={
                  getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL) +
                  `/characters/${state?.id}`
                }
                target="_blank"
              >
                <Trans id="SZw9tS" />
              </TextLink>
            </Stack>
            <Stack
              layout="wrap"
              align="center"
              justify="center"
              gap="2"
              textAlign="center"
            >
              <Button
                data-element-id="agents-import-use-button"
                onClick={() =>
                  callback4({
                    saveForLater: false,
                  })
                }
                variant="success"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="base"
                padding="md"
                disabled={flag || flag2}
              >
                <Trans id="a_CfFR" />
              </Button>
              <Button
                data-element-id="agents-import-save-button"
                onClick={() =>
                  callback4({
                    saveForLater: true,
                  })
                }
                variant="primary"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="base"
                padding="md"
                disabled={flag || flag2}
              >
                <SaveIcon className="w-4 h-4" />
                <span>
                  <Trans id="n89h5a" />
                </span>
              </Button>
            </Stack>
          </div>
        ) : null}
      </Stack>
    </AppDialog>
  );
}
