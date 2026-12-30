import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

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
import { useState, type SubmitEvent } from "react";
import { ProviderSettingsForm } from "./ProviderSettingsForm.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";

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
        generator,
      });
      setIsSaving(false);
      return true;
    } catch (error: any) {
      setErrorMessage(
        error.message ||
          i18n._(
            "Could not connect to the API from your browser. This could be a network issue or adblock. Please try again or contact support.",
          ),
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
          <div className="flex items-center justify-center">
            <div className="text-sm font-semibold my-2 text-green-500">
              <Trans id="Awesome! You can start chatting now!" />
            </div>
            <ConfettiExplosion />
          </div>
        ) : null}
        <Button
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
          <form data-element-id="api-keys-provider-form" onSubmit={handleSubmit}>
            <h2 className="text-center text-xl font-bold flex items-center justify-center gap-2">
              <ModelAndProviderIcons defaultURL={providerInfoByID.iconURL} />{" "}
              <span>
                <Trans
                  id="Enter Your {0} API Key"
                  values={{
                    0: providerInfoByID.title,
                  }}
                />
                :
              </span>
            </h2>
            <div className="mt-8">
              <Trans
                id="You need an {0} API Key to use TypingMind."
                values={{
                  0: providerInfoByID.title,
                }}
              />
            </div>
            <div className="mt-4">
              <Trans id="Your API Key is stored locally on your browser and never sent anywhere else." />
            </div>
            {providerInfoByID.guideURL ? (
              <div className="mt-4">
                <a
                  data-element-id="api-keys-provider-get-key-link"
                  className="hover:underline text-blue-500 text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={providerInfoByID.guideURL}
                >
                  {"→ "}
                  <Trans id="Get your API key here" />
                </a>
              </div>
            ) : null}
            <div className="mt-8 space-y-2">
              <ProviderSettingsForm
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
            </div>
            {errorMessage ? (
              <div className="text-sm mt-4 text-red-500 break-all">{errorMessage}</div>
            ) : null}
            <div className="text-center flex items-center justify-center mt-4 space-x-2">
              <ActionButton
                loading={isSaving}
                icon={<CheckIcon className="w-4 h-4" />}
                data-element-id="api-keys-provider-save-button"
                disabled={isSaving}
                className="space-x-1"
              >
                <Trans id={"Test & Save"} />
              </ActionButton>
              <ApiKeysProviderCancelButton
                data-element-id="api-keys-provider-cancel-button"
                type="button"
                disabled={isSaving}
                onClick={setOpen}
              >
                <span>
                  <Trans id="Cancel" />
                </span>
              </ApiKeysProviderCancelButton>
            </div>
            <div className="mt-4 text-xs text-center">
              <Trans
                id="The app will connect to {0} API server to check <0/>if your settings are working properly."
                values={{
                  0: providerInfoByID.title,
                }}
                components={{
                  0: <br />,
                }}
              />
            </div>
          </form>
        </AppDialog>
      </>
    );
  }
  return null;
};

function ApiKeysProviderCancelButton(props: ButtonProps) {
  return (
    <Button
      className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1"
      {...props}
    />
  );
}
