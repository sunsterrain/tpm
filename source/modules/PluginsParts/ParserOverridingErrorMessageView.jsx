import { DebouncedValueHook } from "../ui/DebouncedValueHook.jsx";
import "../Plugins.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export const ParserOverridingErrorMessageView = ({
  value,
  parser,
  overridingErrorMessage,
}) => {
  let { i18n } = useLingui(),
    DebouncedValueHookResult = DebouncedValueHook(value, 300),
    [text, setText] = React.useState("");
  return (React.useEffect(() => {
    try {
      setText("");
      DebouncedValueHookResult && parser(DebouncedValueHookResult);
    } catch (error) {
      setText(overridingErrorMessage || error.message);
    }
  }, [DebouncedValueHookResult]),
  text) ? (
    <Stack className="text-red-500" textSize="sm" mt="1">
      {handleI18nMessage({
        i18n,
        message: text,
      })}
    </Stack>
  ) : null;
};
