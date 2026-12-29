import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui } from "@lingui/react";
import { useEffect, useState } from "react";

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
  const debouncedJson = useDebouncedValue(json, 300, "");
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
      <div className="text-red-500 text-sm mt-1">
        {handleI18nMessage({
          i18n,
          message: errorMessage,
        })}
      </div>
    );
  }
  return null;
};
