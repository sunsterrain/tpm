import { i18n } from "@lingui/core";
export function getLoginErrorMessage(value) {
  return (
    value?.userMessage ||
    i18n._({
      id: "yxD2XJ",
    })
  );
}
