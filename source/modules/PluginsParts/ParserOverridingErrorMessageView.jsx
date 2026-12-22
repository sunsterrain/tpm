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
  const [text, setText] = useState("");
  useEffect(() => {
    try {
      setText("");
      if (DebouncedValueHookResult) {
        parser(DebouncedValueHookResult);
      }
    } catch (error) {
      setText(overridingErrorMessage || error.message);
    }
  }, [DebouncedValueHookResult]);
  if (text) {
    return (
      <Stack className="text-red-500" textSize="sm" mt="1">
        {handleI18nMessage({
          i18n,
          message: text,
        })}
      </Stack>
    );
  }
  return null;
};
