import { DebouncedValueHook } from "../ui/DebouncedValueHook.jsx";
import { LinguiReact, DebouncedValueHookApi, ApiErrorTranslationsApi } from "../Plugins.jsx";
import * as React from "react";
export const ParserOverridingErrorMessageView = ({
  value,
  parser,
  overridingErrorMessage
}) => {
  let {
      i18n
    } = (0, LinguiReact.z)(),
    r = (0, DebouncedValueHook)(value, 300),
    [d, o] = (0, React.useState)("");
  return ((0, React.useEffect)(() => {
    try {
      o(""), r && parser(r);
    } catch (error) {
      o(overridingErrorMessage || error.message);
    }
  }, [r]), d) ? <div className={"text-red-500 text-sm mt-1"}>
      {(0, ApiErrorTranslationsApi.f)({
      i18n,
      message: d
    })}
    </div> : null;
};
