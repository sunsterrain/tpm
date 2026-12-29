import type { Message } from "../../shared/types";
import { i18n } from "@lingui/core";

export const VIEWER_READY_EVENT = "tm-document-viewer-ready";
export const VIEWER_LOADED_EVENT = "tm-document-viewer-loaded";
export const VIEWER_PAGE_EVENT = "tm-document-viewer-page";
export const VIEWER_ERROR_EVENT = "tm-document-viewer-error";
export const toPositivePageCount = (pageCount: number) =>
  Number.isSafeInteger(pageCount) && pageCount > 0 ? pageCount : null;

export const COUNT_VALUE_PLACEHOLDER = "{value}";
export const countFormatCache = new Map<any, any>();
export function createCountTemplates({
  locale,
  renderCount,
}: {
  locale: string;
  renderCount: (count: number) => string;
}) {
  const pluralRules = new Intl.PluralRules(locale);
  const numberFormat = new Intl.NumberFormat([i18n.locale || "en", "en"]);
  const result: Record<string, any> = {};
  for (let index = 0; index <= 200; index++) {
    const pluralCategory = pluralRules.select(index);
    if (!result[pluralCategory]) {
      result[pluralCategory] = renderCount(index).replace(
        numberFormat.format(index),
        COUNT_VALUE_PLACEHOLDER,
      );
    }
  }
  return result;
}

export const postMessageToIframe = ({
  iframe,
  message,
  transfer,
}: {
  iframe: any;
  message: Message;
  transfer: any[];
}) => iframe?.contentWindow?.postMessage(message, "*", transfer);
