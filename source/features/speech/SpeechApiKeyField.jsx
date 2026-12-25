import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";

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
}) {
  return (
    <Stack space={space}>
      <FieldLabel weight="semibold" fixed>
        <span className={apiKey ? "" : "text-red-500"}>{title}</span>: (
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
          className="flex-shrink-0"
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
