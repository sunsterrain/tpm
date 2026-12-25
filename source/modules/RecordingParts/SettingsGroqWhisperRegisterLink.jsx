import {
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  messageFWsBTs3,
} from "../Recording.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { RedSmallBlock } from "../components/common/RedSmallBlock.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Field } from "../components/ui/Field.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { TrailingLinkButton } from "../components/common/TrailingLinkButton.jsx";
import { HintedField } from "../components/blocks/HintedField.jsx";
export function SettingsGroqWhisperRegisterLink() {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [state, setState] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [groqAPIKey, setGroqAPIKey] = useGroqAPIKey2("");
  const [groqWhisperModel, setGroqWhisperModel] =
    useGroqWhisperModel2("whisper-large-v3");
  const [groqWhisperPrompt, setGroqWhisperPrompt] = useGroqWhisperPrompt2("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const handleSave = async () => {
    setIsDisabled(true);
    setIsTestSuccessful(false);
    setState("");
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
        const data = await response.json();
        setState((data.error && data.error.message) || i18n._(messageFWsBTs3));
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs3));
        setIsDisabled(false);
        return;
      }
      setIsTestSuccessful(true);
    } catch (error) {
      setState(i18n._(messageFWsBTs3));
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
            <Field
              data-element-id="settings-groq-whisper-api-key-input"
              type="password"
              disabled={isDisabled}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              variant="raised"
              scale="field"
              rounded="md"
              layout="none"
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
          {state ? <RedSmallNote>{state}</RedSmallNote> : null}
          {isTestSuccessful ? (
            <GreenSmallBlock>
              <Trans id="eDPfNj" /* 🎉 Awesome. API Key is working! */ />
            </GreenSmallBlock>
          ) : null}
          <Stack textSize="xs" className="text-gray-500" my="4">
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
            <SelectField
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              variant="ringGray"
              scale="selectCompact"
              rounded="md"
              layout="borderless"
              className="border-gray-300"
              value={groqWhisperModel}
              onChange={(event) => setGroqWhisperModel(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">
                Distil-Whisper English
              </option>
            </SelectField>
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
