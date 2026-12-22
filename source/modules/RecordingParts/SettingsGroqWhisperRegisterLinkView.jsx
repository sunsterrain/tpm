import {
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  messageFWsBTs3,
} from "../Recording.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { RedSmallBlock } from "../components/common/RedSmallBlock.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { TrailingLinkButton } from "../components/common/TrailingLinkButton.jsx";
import { Text } from "../components/ui/Text.jsx";
export function SettingsGroqWhisperRegisterLinkView() {
  let { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [groqAPIKey2, setGroqAPIKey2] = useGroqAPIKey2(""),
    [groqWhisperModel2, setGroqWhisperModel2] =
      useGroqWhisperModel2("whisper-large-v3"),
    [groqWhisperPrompt2, setGroqWhisperPrompt2] = useGroqWhisperPrompt2(""),
    [flag, setFlag] = React.useState(false),
    callback = async () => {
      setIsDisabled(true);
      setState2(false);
      setState("");
      try {
        let response = await fetch(
          "https://api.groq.com/openai/v1/models/whisper-large-v3",
          {
            headers: {
              Authorization: `Bearer ${groqAPIKey2}`,
            },
            method: "GET",
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setState(
            (data.error && data.error.message) || i18n._(messageFWsBTs3),
          );
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setState(i18n._(messageFWsBTs3));
          setIsDisabled(false);
          return;
        }
        setState2(true);
      } catch (error) {
        setState(i18n._(messageFWsBTs3));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <ReactJsxRuntime.Fragment>
      {groqAPIKey2 ||
      chatRuntimeContext.serverHostConfig?.hasGroqAPIKey ? null : (
        <RedSmallBlock>
          <Trans id="ve-NlK" />
        </RedSmallBlock>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasGroqAPIKey && (
        <Stack space="2">
          <FieldLabel weight="semibold" fixed>
            <span className={groqAPIKey2 ? "" : "text-red-500"}>
              <Trans id="s6va97" />
            </span>
            : (
            <TextLink
              data-element-id="settings-groq-whisper-register-link"
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              variant="link"
            >
              <Trans id="JhXfkQ" />
            </TextLink>
            )
          </FieldLabel>
          <Stack layout="row" align="center" justify="center" gap="2">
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
              value={groqAPIKey2}
              onChange={(event) => setGroqAPIKey2(event.target.value)}
            />
            <Button
              data-element-id="settings-groq-whisper-check-key-button"
              onClick={() => callback()}
              type="submit"
              disabled={isDisabled}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="md"
              className="flex-shrink-0"
            >
              <span>
                <Trans id="hlKjs_" />
              </span>
            </Button>
          </Stack>
          {state ? <RedSmallNote>{state}</RedSmallNote> : null}
          {state2 ? (
            <GreenSmallBlock>
              <Trans id="eDPfNj" />
            </GreenSmallBlock>
          ) : null}
          <Stack textSize="xs" className="text-gray-500" my="4">
            <Trans id="YCZmv6" />
          </Stack>
        </Stack>
      )}
      <TrailingLinkButton
        data-element-id="settings-groq-whisper-advanced-button"
        onClick={() => setFlag(!flag)}
      >
        {flag ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </TrailingLinkButton>
      {flag && (
        <ReactJsxRuntime.Fragment>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="-bBKUL" />
            </FieldLabel>
            <Field
              as="select"
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              variant="ringGray"
              scale="selectCompact"
              rounded="md"
              layout="borderless"
              className="border-gray-300"
              value={groqWhisperModel2}
              onChange={(event) => setGroqWhisperModel2(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">
                Distil-Whisper English
              </option>
            </Field>
          </Stack>
          <Stack space="2" pb="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="YlQFre" />
            </FieldLabel>
            <Field
              data-element-id="settings-groq-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              variant="raised"
              scale="field"
              rounded="md"
              layout="none"
              autoComplete="off"
              value={groqWhisperPrompt2}
              onChange={(event) => setGroqWhisperPrompt2(event.target.value)}
            />
            <Text as="p" scale="xs" tone="captionGray">
              <Trans
                id="PyaHIt"
                components={{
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
            </Text>
          </Stack>
        </ReactJsxRuntime.Fragment>
      )}
    </ReactJsxRuntime.Fragment>
  );
}
