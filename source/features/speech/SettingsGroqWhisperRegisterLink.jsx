import {
  useGroqWhisperModel,
  useGroqWhisperPrompt,
  useGroqAPIKey,
} from "./speechPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { RedSmallBlock } from "../../shared/ui/common/RedSmallBlock.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { RedSmallNote } from "../../shared/ui/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../../shared/ui/common/GreenSmallBlock.jsx";
import { TrailingLinkButton } from "../../shared/ui/common/TrailingLinkButton.jsx";
import { HintedField } from "../../shared/ui/blocks/HintedField.jsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.jsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.jsx";

export function SettingsGroqWhisperRegisterLink() {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [groqAPIKey, setGroqAPIKey] = useGroqAPIKey("");
  const [groqWhisperModel, setGroqWhisperModel] =
    useGroqWhisperModel("whisper-large-v3");
  const [groqWhisperPrompt, setGroqWhisperPrompt] = useGroqWhisperPrompt("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const handleSave = async () => {
    setIsDisabled(true);
    setIsTestSuccessful(false);
    setErrorMessage("");
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/models/whisper-large-v3",
        {
          headers: {
            Authorization: `Bearer ${groqAPIKey}`,
          },
          method: "GET",
        },
      );
      if (response.status >= 400) {
        const json = await response.json();
        setErrorMessage(
          (json.error && json.error.message) ||
            i18n._(somethingWentWrongMessage),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsDisabled(false);
        return;
      }
      setIsTestSuccessful(true);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsDisabled(false);
  };
  return (
    <>
      {groqAPIKey ||
      chatRuntimeContext.serverHostConfig?.hasGroqAPIKey ? null : (
        <RedSmallBlock>
          <Trans
            id="ve-NlK" /* Please enter your Groq API key to start using Groq Whisper. */
          />
        </RedSmallBlock>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasGroqAPIKey && (
        <Stack space="2">
          <FieldLabel weight="semibold" fixed>
            <span className={groqAPIKey ? "" : "text-red-500"}>
              <Trans id="s6va97" /* Groq API Key */ />
            </span>
            : (
            <TextLink
              data-element-id="settings-groq-whisper-register-link"
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              variant="link"
            >
              <Trans id="JhXfkQ" /* Register Here */ />
            </TextLink>
            )
          </FieldLabel>
          <CenteredRow gap="2">
            <RaisedTextField
              data-element-id="settings-groq-whisper-api-key-input"
              type="password"
              disabled={isDisabled}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              variant="raised"
              autoComplete="off"
              value={groqAPIKey}
              onChange={(event) => setGroqAPIKey(event.target.value)}
            />
            <ActionButton
              data-element-id="settings-groq-whisper-check-key-button"
              onClick={() => handleSave()}
              type="submit"
              disabled={isDisabled}
              gap="2"
              className="flex-shrink-0"
            >
              <span>
                <Trans id="hlKjs_" /* Check Key */ />
              </span>
            </ActionButton>
          </CenteredRow>
          {errorMessage ? <RedSmallNote>{errorMessage}</RedSmallNote> : null}
          {isTestSuccessful ? (
            <GreenSmallBlock>
              <Trans id="eDPfNj" /* 🎉 Awesome. API Key is working! */ />
            </GreenSmallBlock>
          ) : null}
          <Stack textSize="xs" tone="captionGray" my="4">
            <Trans
              id="YCZmv6" /* Note: You pay for your own API usage directly to Groq. API requests to Groq are sent direc... */
            />
          </Stack>
        </Stack>
      )}
      <TrailingLinkButton
        data-element-id="settings-groq-whisper-advanced-button"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        {showAdvanced ? (
          <Trans id="9aHqty" /* Hide Advanced Options */ />
        ) : (
          <Trans id="PUO6ed" /* Show Advanced Options */ />
        )}
      </TrailingLinkButton>
      {showAdvanced && (
        <>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="-bBKUL" /* Whisper Model: */ />
            </FieldLabel>
            <CompactSelectField
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              lineColor="gray300"
              value={groqWhisperModel}
              onChange={(event) => setGroqWhisperModel(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">
                Distil-Whisper English
              </option>
            </CompactSelectField>
          </Stack>
          <HintedField
            label={<Trans id="YlQFre" /* Groq Whisper Prompt: */ />}
            data-element-id="settings-groq-whisper-prompt-input"
            placeholder={CoreI18n._({
              id: "ZMHXQC" /* Enter your prompt here... */,
            })}
            value={groqWhisperPrompt}
            onChange={(event) => setGroqWhisperPrompt(event.target.value)}
          >
            <Trans
              id="PyaHIt"
              /* * Find more information about the prompt <0>here</0> */ components={{
                0: (
                  <TextLink
                    data-element-id="settings-groq-whisper-prompt-guide-link"
                    href="https://console.groq.com/docs/speech-text#prompting-guidelines"
                    variant="link"
                    target="_blank"
                  />
                ),
              }}
            />
          </HintedField>
        </>
      )}
    </>
  );
}
