import { Trans } from "@lingui/react";

import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";

import type { ReactNode } from "react";

interface SpeechApiKeyFieldProps {
  title: ReactNode;
  elementIdPrefix: string;
  registerUrl: string;
  apiKey: string | number | string[];
  onChangeApiKey: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  onCheckKey: () => void;
  isDisabled: boolean;
  className: string;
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
  className,
  billingNote,
  errorMessage,
  isTestSuccessful,
}: SpeechApiKeyFieldProps) {
  return (
    <div className={className}>
      <label className="font-semibold shrink-0">
        <span className={apiKey ? "" : "text-red-500"}>{title}</span>: (
        <a
          data-element-id={`${elementIdPrefix}-register-link`}
          href={registerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline text-blue-500"
        >
          <Trans id="Register Here" />
        </a>
        )
      </label>
      <div className="flex items-center justify-center gap-2">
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
          className="gap-2 flex-shrink-0"
        >
          <span>
            <Trans id="Check Key" />
          </span>
        </ActionButton>
      </div>
      {errorMessage ? <div className="text-sm text-red-500">{errorMessage}</div> : null}
      {isTestSuccessful ? (
        <div className="text-sm text-green-500">
          <Trans id="🎉 Awesome. API Key is working!" />
        </div>
      ) : null}
      <div className="text-xs text-gray-500 my-4">{billingNote}</div>
    </div>
  );
}
