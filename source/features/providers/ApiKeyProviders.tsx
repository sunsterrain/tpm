import { Button } from "../../shared/ui/Button.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { useProviderSettings } from "./providerPreferences.ts";
import ConfettiExplosion from "react-confetti-explosion";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import {
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  testProviderConnection,
} from "./ProviderCatalog.ts";
import { useGenerator } from "../chat/generation/useGenerator.ts";
import { useProviders } from "./useProviders.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { ProviderFormField } from "./ProviderFormField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.tsx";
import {
  ApiKeyErrorText,
  ApiKeysProviderCancelButton,
  EnterYourApiKeyHeading,
} from "./ApiKeyProvidersElements.tsx";
import type { SubmitEvent } from "react";

export const ApiKeyProviders = ({
  providerID,
  onCompleted,
}: {
  providerID: string;
  onCompleted: () => void;
}) => {
  const { getProviderInfoByID, getProviderSettingsByID } = useProviders();
  const [autoFocus, setAutoFocus] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [hasJustSaved, setHasJustSaved] = useState(false);
  const [draftSettings, setDraftSettings] = useState<Record<string, any>>({});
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
          const providerSettingsByID = getProviderSettingsByID(requestedProviderID) || {};
          return resolveProviderEndpoints({
            providerInfo,
            settingValues: providerSettingsByID,
          });
        },
      });
      await testProviderConnection({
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
    } catch (error: any) {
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
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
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
      }, 5000);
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
        <Button
          data-element-id="api-keys-provider-open-button"
          id="enter-api-key-btn"
          hidden
          onClick={resetDraft}
        />
        <AppDialog
          data-element-id="api-keys-provider-dialog"
          open={autoFocus}
          setOpen={setOpen}
          showCloseButton={false}
        >
          <form data-element-id="api-keys-provider-form" onSubmit={handleSubmit}>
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
            {errorMessage ? <ApiKeyErrorText>{errorMessage}</ApiKeyErrorText> : null}
            <CenteredActions mt="4" spaceX="2">
              <ActionButton
                loading={isSaving}
                icon={<CheckIcon size="4" />}
                data-element-id="api-keys-provider-save-button"
                disabled={isSaving}
                gap="space1"
              >
                <Trans id="S7g7Xb" /* Test & Save */ />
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
