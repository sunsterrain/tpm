import { useDebouncedState } from "../ui/DebouncedValueHook.jsx";
import "../Plugins.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
export const ParserOverridingErrorMessageView = ({
  json,
  parser,
  overridingErrorMessage,
}) => {
  const { i18n } = useLingui();
  const DebouncedValueHookResult = useDebouncedState(json, 300);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    try {
      setErrorMessage("");
      if (DebouncedValueHookResult) {
        parser(DebouncedValueHookResult);
      }
    } catch (error) {
      setErrorMessage(overridingErrorMessage || error.message);
    }
  }, [DebouncedValueHookResult]);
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
