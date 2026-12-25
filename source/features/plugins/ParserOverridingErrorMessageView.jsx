import { useDebouncedState } from "../../shared/hooks/useDebouncedState.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

export const ParserOverridingErrorMessageView = ({
  json,
  parser,
  overridingErrorMessage,
}) => {
  const { i18n } = useLingui();
  const debouncedJson = useDebouncedState(json, 300);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    try {
      setErrorMessage("");
      if (debouncedJson) {
        parser(debouncedJson);
      }
    } catch (error) {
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
