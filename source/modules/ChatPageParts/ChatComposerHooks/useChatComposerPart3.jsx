import * as React from "react";
import * as Lodash from "lodash";
import {
  keyboardShortcuts,
  isChatFeatureEnabled,
  isWideViewport,
  defaultExportSelections,
  countOutputSettingsChars,
} from "../../ChatUtilities.jsx";
import { useDropzone } from "../../ChatPage.jsx";
import { chatComposerCallback } from "../ChatComposerHandlers/chatComposerCallback.jsx";
import { useLingui } from "@lingui/react";
import { useIsFirstRender } from "../../ui/InteractionHooks.jsx";
import * as NextRouter from "next/router";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { chatComposerMountEffect } from "../ChatComposerHandlers/chatComposerMountEffect.jsx";
import JsCookieJsCookie from "js-cookie";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { getProviderApiType } from "../../ProviderCatalog.jsx";
import { mergeByName } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
export function useChatComposerPart3({
  callback3,
  callback4,
  divRef3,
  isNewChat,
  setModelParameters,
  setState9,
  setStreaming3,
  setSystemMessage2,
}) {
  let callback10 = React.useCallback((value6, value14 = true, value15) => {
    if (!divRef3.current) return;
    let value16 = value6;
    value16 || (value16 = divRef3.current.scrollHeight);
    divRef3.current.scrollTo({
      top: value16,
      behavior:
        (function () {
          try {
            return window.self !== window.top;
          } catch (error) {
            return true;
          }
        })() || !value14
          ? undefined
          : "smooth",
    });
  }, []);
  let callback11 = React.useCallback(
    (value6, value14) => {
      callback10(value6, false, value14);
    },
    [callback10],
  );
  let callback12 = React.useCallback(
    (value6 = "end", value14) => {
      let element = document.querySelectorAll(".response-block")[0];
      callback10(
        Math.max(
          element?.offsetTop -
            100 +
            (value6 === "end" ? element?.offsetHeight : 0),
          0,
        ),
        true,
        value14,
      );
    },
    [callback10],
  );
  let callback13 = React.useMemo(
    () =>
      Lodash.default.throttle(
        () => callback11(undefined, "throttle_scroll"),
        100,
      ),
    [callback11],
  );
  let callback14 = React.useCallback(
    ({ model: model3, character: character2 }) => {
      if (!isNewChat) {
        let {
          streaming: streaming4,
          reasoningEffort,
          thinkingOptions: thinkingOptions3,
        } = callback3(model3);
        streaming4 !== undefined && setStreaming3(streaming4);
        reasoningEffort !== undefined &&
          setModelParameters((previousModelParameters) => ({
            ...previousModelParameters,
            reasoningEffort,
          }));
        thinkingOptions3 !== undefined && setState9(thinkingOptions3);
        return;
      }
      let {
        streaming: streaming5,
        systemMessage: systemMessage3,
        thinkingOptions: thinkingOptions4,
        ...modelParameters2
      } = callback4({
        model: model3,
        character: character2,
      });
      setModelParameters(modelParameters2);
      setStreaming3(streaming5);
      setState9(thinkingOptions4);
      systemMessage3 !== undefined && setSystemMessage2(systemMessage3);
    },
    [callback3, callback4, isNewChat],
  );
  return {
    callback10,
    callback11,
    callback12,
    callback13,
    callback14,
  };
}
