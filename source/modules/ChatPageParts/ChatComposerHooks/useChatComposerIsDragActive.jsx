import * as React from "react";
import {
  useClickOutside,
  useIsFirstRender,
} from "../../ui/InteractionHooks.jsx";
import { useChatComposerPart4 } from "./useChatComposerPart4.jsx";
import {
  keyboardShortcuts,
  isChatFeatureEnabled,
  isWideViewport,
  defaultModelParameters as ChatUtilities_defaultModelParameters,
  defaultSystemPrompt,
} from "../../ChatUtilities.jsx";
import { useDropzone, replaceFirstTextPart } from "../../ChatPage.jsx";
import { chatComposerCallback } from "../ChatComposerHandlers/chatComposerCallback.jsx";
import { useLingui } from "@lingui/react";
import * as NextRouter from "next/router";
import * as Lodash from "lodash";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { chatComposerMountEffect } from "../ChatComposerHandlers/chatComposerMountEffect.jsx";
import { useChatComposerMaxLength } from "./useChatComposerMaxLength.jsx";
import { useChatComposerPart5 } from "./useChatComposerPart5.jsx";
import { useChatComposerPart2 } from "./useChatComposerPart2.jsx";
import { chatComposerCallback2 } from "../ChatComposerHandlers/chatComposerCallback2.jsx";
import { chatComposerCallback3 } from "../ChatComposerHandlers/chatComposerCallback3.jsx";
import { OpenAIChatCompletionsAdapter } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import { i18n as CoreI18n } from "@lingui/core";
export function useChatComposerIsDragActive({
  canUseTemporaryChats,
  charactersByMessageLimitsResult,
  chatFeatures,
  closePanelResult,
  fallbackCharacterResult,
  isNewChat,
  messages,
  persisted,
  setIsTemporaryChat,
  setModelParameters,
  setState9,
  setStreaming3,
  setSystemMessage2,
}) {
  let divRef = React.useRef();
  let divRef2 = React.useRef();
  let divRef3 = React.useRef();
  let _ViewlSRef = React.useRef();
  let ref5 = React.useRef();
  let divRef4 = React.useRef();
  let buttonRef = React.useRef();
  let buttonRef2 = React.useRef();
  useClickOutside(divRef, () =>
    charactersByMessageLimitsResult.setFlag3(false),
  );
  useClickOutside(divRef2, (event) => {
    buttonRef2.current?.contains(event.target) ||
      charactersByMessageLimitsResult.setFlag4(false);
  });
  useClickOutside(divRef4, (event) => {
    buttonRef.current?.contains(event.target) ||
      charactersByMessageLimitsResult.setFlag6(false);
  });
  const part4 = useChatComposerPart4({
    ...fallbackCharacterResult,
    canUseTemporaryChats,
    divRef3,
    isNewChat,
    persisted,
    setIsTemporaryChat,
    setModelParameters,
    setState9,
    setStreaming3,
    setSystemMessage2,
  });
  let options = {
    ...keyboardShortcuts,
    ...charactersByMessageLimitsResult.keyboardShortcuts6,
  };
  let { getRootProps, isDragActive } = useDropzone({
    onDrop: React.useCallback(
      (value6) =>
        chatComposerCallback(
          {
            fileUploadMaxTokens:
              charactersByMessageLimitsResult.fileUploadMaxTokens,
            setState3: charactersByMessageLimitsResult.setState3,
            state3: charactersByMessageLimitsResult.state3,
          },
          value6,
        ),
      [
        charactersByMessageLimitsResult.state3,
        charactersByMessageLimitsResult.fileUploadMaxTokens,
      ],
    ),
    noClick: true,
    multiple: true,
    disabled:
      charactersByMessageLimitsResult.inert ||
      !isChatFeatureEnabled("uploadDocument", chatFeatures),
  });
  let { i18n } = useLingui();
  let ref6 = React.useRef(null);
  let divRef5 = React.useRef(null);
  let divRef6 = React.useRef(null);
  let isFirstRender = useIsFirstRender();
  let ref7 = React.useRef(false);
  let text6 = (0, NextRouter.useRouter)();
  let query = text6.query;
  let isChatFeatureEnabledResult3 = isChatFeatureEnabled(
    "communityPrompts",
    chatFeatures,
  );
  let callback17 = React.useCallback((value6) => {
    (value6 || isWideViewport()) && ref6.current?.focus();
  }, []);
  let handleClose = React.useCallback(() => {
    closePanelResult.closePanel();
    requestAnimationFrame(() => callback17(true));
  }, [closePanelResult.closePanel, callback17]);
  let isMissing5 =
    charactersByMessageLimitsResult.managed &&
    !charactersByMessageLimitsResult.allowUserAPIKey;
  let isMissing6 = !isMissing5;
  let isMissing7 = !isMissing5;
  let message2 = messages[messages.length - 1];
  let matches7 = fallbackCharacterResult.selectedMultimodelIDs.length > 1;
  let matches8 =
    matches7 &&
    message2 &&
    "tm_multi_responses" === message2.type &&
    !message2.primaryResponseID &&
    fallbackCharacterResult.selectedMultimodelIDs.length ===
      message2.responses.length &&
    Lodash.default.isEmpty(
      Lodash.default.xor(
        fallbackCharacterResult.selectedMultimodelIDs,
        message2.responses.map((response2) => response2.model),
      ),
    );
  return {
    _ViewlSRef,
    buttonRef,
    buttonRef2,
    callback17,
    divRef,
    divRef2,
    divRef3,
    divRef4,
    divRef5,
    divRef6,
    getRootProps,
    handleClose,
    i18n,
    isChatFeatureEnabledResult3,
    isDragActive,
    isFirstRender,
    isMissing5,
    isMissing6,
    isMissing7,
    matches7,
    matches8,
    message2,
    options,
    part4,
    query,
    ref5,
    ref6,
    ref7,
    text6,
  };
}
