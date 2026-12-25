import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useProviderSettings } from "./providerPreferences.js";
import ConfettiExplosion from "react-confetti-explosion";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
} from "./ProviderCatalog.js";
import { useGenerator } from "../chat/generation/useGenerator.js";
import { useProviders } from "./useProviders.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderFormField } from "./ProviderFormField.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.jsx";
import {
  ApiKeyErrorText,
  ApiKeysProviderCancelButton,
  EnterYourApiKeyHeading,
} from "./ApiKeyProvidersElements.jsx";

export const ApiKeyProviders = ({ providerID, onCompleted }) => {
  const { getProviderInfoByID, getProviderSettingsByID } = useProviders();
  const [autoFocus, setAutoFocus] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasJustSaved, setHasJustSaved] = useState(false);
  const [draftSettings, setDraftSettings] = useState({});
  const { createGenerator } = useGenerator();
  const providerInfoByID = getProviderInfoByID(providerID);
  const resetDraft = async () => {
    setDraftSettings({});
    setErrorMessage("");
    setAutoFocus(true);
  };
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const saveApiKeys = async () => {
    setErrorMessage("");
    setIsSaving(true);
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
        getProviderWithSettingsByID: (requestedProviderID) => {
          const providerInfo =
            requestedProviderID === providerID
              ? providerInfoByID
              : getProviderInfoByID(requestedProviderID);
          if (!providerInfo) return null;
          if (requestedProviderID === providerID) return providerEndpoints;
          const providerSettingsByID =
            getProviderSettingsByID(requestedProviderID) || {};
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
      setIsSaving(false);
      return true;
    } catch (error) {
      setErrorMessage(
        error.message ||
          i18n._({
            id: "MLMCnb" /* Could not connect to the API from your browser. This could be a network issue or adblock.... */,
          }),
      );
      console.error(error);
      setIsSaving(false);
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
      setHasJustSaved(true);
      setTimeout(() => {
        setHasJustSaved(false);
      }, 5e3);
      if (onCompleted) {
        onCompleted();
      }
    }
  };
  const setOpen = () => {
    setDraftSettings({});
    setAutoFocus(false);
    setErrorMessage("");
  };
  if (providerInfoByID) {
    return (
      <>
        {hasJustSaved ? (
          <CenteredRow>
            <BoldErrorMessage tone="successLight">
              <Trans id="f0rbKh" /* Awesome! You can start chatting now! */ />
            </BoldErrorMessage>
            <ConfettiExplosion />
          </CenteredRow>
        ) : null}
        <button
          data-element-id="api-keys-provider-open-button"
          id="enter-api-key-btn"
          className="hidden"
          onClick={resetDraft}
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
            <EnterYourApiKeyHeading>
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
            </EnterYourApiKeyHeading>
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
                disabled={isSaving}
                showCancelEditButton={false}
                autoFocus={autoFocus}
              />
            </Stack>
            {errorMessage ? (
              <ApiKeyErrorText>{errorMessage}</ApiKeyErrorText>
            ) : null}
            <CenteredActions mt="4" spaceX="2">
              <ActionButton
                data-element-id="api-keys-provider-save-button"
                disabled={isSaving}
                gap="space1"
              >
                {isSaving ? (
                  <LoadingSpinner />
                ) : (
                  <CheckIcon className="w-4 h-4" />
                )}
                <span>
                  <Trans id="S7g7Xb" /* Test & Save */ />
                </span>
              </ActionButton>
              <ApiKeysProviderCancelButton
                data-element-id="api-keys-provider-cancel-button"
                type="button"
                disabled={isSaving}
                onClick={setOpen}
              >
                <span>
                  <Trans id="dEgA5A" /* Cancel */ />
                </span>
              </ApiKeysProviderCancelButton>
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
