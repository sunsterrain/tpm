import { useDebouncedState } from "../../shared/hooks/useDebouncedState.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";

interface ParserOverridingErrorMessageViewProps {
  json: string | null;
  parser: (json: string) => void;
  overridingErrorMessage?: string;
}

export const ParserOverridingErrorMessageView = ({
  json,
  parser,
  overridingErrorMessage,
}: ParserOverridingErrorMessageViewProps) => {
  const { i18n } = useLingui();
  const debouncedJson = (useDebouncedState as any)(json, 300);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    try {
      setErrorMessage("");
      if (debouncedJson) {
        parser(debouncedJson);
      }
    } catch (error: any) {
      setErrorMessage(overridingErrorMessage || error.message);
    }
  }, [debouncedJson]);
  if (errorMessage) {
    return (
      <Stack tone="error" textSize="sm" mt="1">
        {handleI18nMessage({
          i18n,
          message: errorMessage,
        })}
      </Stack>
    );
  }
  return null;
};
