import { DebouncedValueHook } from "../ui/DebouncedValueHook.jsx";
import "../Plugins.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
export const ParserOverridingErrorMessageView = ({
  value,
  parser,
  overridingErrorMessage,
}) => {
  let { i18n } = useLingui(),
    r = DebouncedValueHook(value, 300),
    [d, o] = React.useState("");
  return (React.useEffect(() => {
    try {
      o("");
      r && parser(r);
    } catch (error) {
      o(overridingErrorMessage || error.message);
    }
  }, [r]),
  d) ? (
    <div className="text-red-500 text-sm mt-1">
      {handleI18nMessage({
        i18n,
        message: d,
      })}
    </div>
  ) : null;
};
