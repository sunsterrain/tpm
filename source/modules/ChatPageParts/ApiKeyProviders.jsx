import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useProviderSettings, ConfettiExplosion } from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "../ProviderCatalog.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderFormField } from "./ProviderFormField.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export const ApiKeyProviders = ({ providerID, onCompleted }) => {
  const { getProviderInfoByID, getProviderSettingsByID } = useProviders();
  const [autoFocus, setAutoFocus] = useState(false);
  const [text, setText] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [showCenteredRow, setShowCenteredRow] = useState(false);
  const [draftSettings, setDraftSettings] = useState({});
  const { createGenerator } = useGenerator();
  const providerInfoByID = getProviderInfoByID(providerID);
  const handleClick = async () => {
    setDraftSettings({});
    setText("");
    setAutoFocus(true);
  };
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const saveApiKeys = async () => {
    setText("");
    setIsDisabled(true);
    try {
      const providerEndpoints = resolveProviderEndpoints({
        providerInfo: providerInfoByID,
        settingValues: getDefaultProviderSettings({
          settingDefinitions: providerInfoByID.settingDefinitions,
          settingsValues: {
            ...(getProviderSettingsByID(providerID) || {}),
            ...draftSettings,
          },
        }),
      });
      const generator = createGenerator({
        getProviderWithSettingsByID: (providerID2) => {
          const providerInfo =
            providerID2 === providerID
              ? providerInfoByID
              : getProviderInfoByID(providerID2);
          if (!providerInfo) return null;
          if (providerID2 === providerID) return providerEndpoints;
          const providerSettingsByID =
            getProviderSettingsByID(providerID2) || {};
          return resolveProviderEndpoints({
            providerInfo,
            settingValues: providerSettingsByID,
          });
        },
      });
      await handleProviderInfoWithSettingsTestModel({
        providerInfoWithSettings: providerEndpoints,
        testModel: ({ modelID }) =>
          generator.getFirstResponseMessage({
            model: modelID,
            historyMessages: [
              {
                role: "user",
                content: "Hello",
              },
            ],
          }),
      });
      setIsDisabled(false);
      return true;
    } catch (error) {
      setText(
        error.message ||
          i18n._({
            id: "MLMCnb" /* Could not connect to the API from your browser. This could be a network issue or adblock.... */,
          }),
      );
      console.error(error);
      setIsDisabled(false);
      return false;
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (await saveApiKeys()) {
      setProviderSettings((previousProviderSettings = {}) => ({
        ...previousProviderSettings,
        [providerID]: {
          ...previousProviderSettings[providerID],
          ...draftSettings,
        },
      }));
      setAutoFocus(false);
      setShowCenteredRow(true);
      setTimeout(() => {
        setShowCenteredRow(false);
      }, 5e3);
      if (onCompleted) {
        onCompleted();
      }
    }
  };
  const setOpen = () => {
    setDraftSettings({});
    setAutoFocus(false);
    setText("");
  };
  if (providerInfoByID) {
    return (
      <>
        {showCenteredRow ? (
          <CenteredRow>
            <Stack
              className="text-green-500"
              textSize="sm"
              weight="semibold"
              my="2"
            >
              <Trans id="f0rbKh" /* Awesome! You can start chatting now! */ />
            </Stack>
            <ConfettiExplosion />
          </CenteredRow>
        ) : null}
        <button
          data-element-id="api-keys-provider-open-button"
          id="enter-api-key-btn"
          className="hidden"
          onClick={handleClick}
        />
        <AppDialog
          data-element-id="api-keys-provider-dialog"
          open={autoFocus}
          setOpen={setOpen}
          showCloseButton={false}
        >
          <form
            data-element-id="api-keys-provider-form"
            onSubmit={handleSubmit}
          >
            <Heading
              className="text-center"
              scale="xl"
              weight="bold"
              layout="row"
              extraClassName="justify-center"
              gap="2"
            >
              <ModelAndProviderIcons defaultURL={providerInfoByID.iconURL} />{" "}
              <span>
                <Trans
                  id="GdTaUb"
                  /* Enter Your {0} API Key */ values={{
                    0: providerInfoByID.title,
                  }}
                />
                :
              </span>
            </Heading>
            <Stack mt="8">
              <Trans
                id="7Ejg2r"
                /* You need an {0} API Key to use TypingMind. */ values={{
                  0: providerInfoByID.title,
                }}
              />
            </Stack>
            <Stack mt="4">
              <Trans
                id="yX4ZJX" /* Your API Key is stored locally on your browser and never sent anywhere else. */
              />
            </Stack>
            {providerInfoByID.guideURL ? (
              <Stack mt="4">
                <TextLink
                  data-element-id="api-keys-provider-get-key-link"
                  variant="link"
                  className="text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={providerInfoByID.guideURL}
                >
                  {"→ "}
                  <Trans id="MTb8vU" /* Get your API key here */ />
                </TextLink>
              </Stack>
            ) : null}
            <Stack mt="8" space="2">
              <ProviderFormField
                provider={providerInfoByID}
                settings={providerSettings[providerID] || {}}
                draftSettings={draftSettings}
                onSettingFieldChange={(event, fieldValue) => {
                  if (fieldValue === null) {
                    setDraftSettings((previousDraftSettings) => {
                      const result = {
                        ...previousDraftSettings,
                      };
                      delete result[event];
                      return result;
                    });
                  } else {
                    setDraftSettings((previousDraftSettings) => ({
                      ...previousDraftSettings,
                      [event]: fieldValue,
                    }));
                  }
                }}
                disabled={isDisabled}
                showCancelEditButton={false}
                autoFocus={autoFocus}
              />
            </Stack>
            {text ? (
              <div className="mt-4 text-sm text-red-500 break-all">{text}</div>
            ) : null}
            <CenteredActions mt="4" spaceX="2">
              <ActionButton
                data-element-id="api-keys-provider-save-button"
                disabled={isDisabled}
                gap="space1"
              >
                {isDisabled ? (
                  <LoadingSpinner />
                ) : (
                  <CheckIcon className="w-4 h-4" />
                )}
                <span>
                  <Trans id="S7g7Xb" /* Test & Save */ />
                </span>
              </ActionButton>
              <Button
                data-element-id="api-keys-provider-cancel-button"
                type="button"
                disabled={isDisabled}
                onClick={setOpen}
                layout="inlineRow"
                padding="md"
                scale="sm"
                weight="medium"
                rounded="md"
                className="text-gray-500"
                focusRing
                extraClassName="focus:ring-blue-500"
                gap="space1"
              >
                <span>
                  <Trans id="dEgA5A" /* Cancel */ />
                </span>
              </Button>
            </CenteredActions>
            <Stack mt="4" textSize="xs" textAlign="center">
              <Trans
                id="KpxJap"
                /* The app will connect to {0} API server to check <0/>if your settings are working properly. */ values={{
                  0: providerInfoByID.title,
                }}
                components={{
                  0: <br />,
                }}
              />
            </Stack>
          </form>
        </AppDialog>
      </>
    );
  }
  return null;
};
