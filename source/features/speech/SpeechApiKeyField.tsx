import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ReactNode } from "react";

interface SpeechApiKeyFieldProps {
  title: ReactNode;
  elementIdPrefix: string;
  registerUrl: string;
  apiKey: string | number | string[];
  onChangeApiKey: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  onCheckKey: () => void;
  isDisabled: boolean;
  space: "1" | "2";
  billingNote: ReactNode;
  errorMessage: string | null;
  isTestSuccessful: boolean | null;
}

/** API key of a speech provider, with a sign-up link and a button that tests the key. */
export function SpeechApiKeyField({
  title,
  elementIdPrefix,
  registerUrl,
  apiKey,
  onChangeApiKey,
  onCheckKey,
  isDisabled,
  space,
  billingNote,
  errorMessage,
  isTestSuccessful,
}: SpeechApiKeyFieldProps) {
  return (
    <Stack space={space}>
      <FieldLabel weight="semibold" fixed>
        <Text tone={apiKey ? undefined : "error"}>{title}</Text>: (
        <TextLink
          data-element-id={`${elementIdPrefix}-register-link`}
          href={registerUrl}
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
          data-element-id={`${elementIdPrefix}-api-key-input`}
          type="password"
          disabled={isDisabled}
          placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
          variant="raised"
          autoComplete="off"
          value={apiKey}
          onChange={(event) => onChangeApiKey(event.target.value)}
        />
        <ActionButton
          data-element-id={`${elementIdPrefix}-check-key-button`}
          onClick={() => onCheckKey()}
          type="submit"
          disabled={isDisabled}
          gap="2"
          shrinkNone
        >
          <span>
            <Trans id="hlKjs_" /* Check Key */ />
          </span>
        </ActionButton>
      </CenteredRow>
      {errorMessage ? (
        <Text as="div" scale="sm" tone="error">
          {errorMessage}
        </Text>
      ) : null}
      {isTestSuccessful ? (
        <Text as="div" scale="sm" tone="successLight">
          <Trans id="eDPfNj" /* 🎉 Awesome. API Key is working! */ />
        </Text>
      ) : null}
      <Stack textSize="xs" tone="captionGray" my="4">
        {billingNote}
      </Stack>
    </Stack>
  );
}
