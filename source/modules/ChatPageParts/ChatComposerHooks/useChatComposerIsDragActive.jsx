import * as React from "react";
import {
  keyboardShortcuts,
  isChatFeatureEnabled,
  isWideViewport,
} from "../../ChatUtilities.jsx";
import { useDropzone } from "../../ChatPage.jsx";
import { chatComposerCallback } from "../ChatComposerHandlers/chatComposerCallback.jsx";
import { useLingui } from "@lingui/react";
import { useIsFirstRender } from "../../ui/InteractionHooks.jsx";
import * as NextRouter from "next/router";
import * as Lodash from "lodash";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { chatComposerMountEffect } from "../ChatComposerHandlers/chatComposerMountEffect.jsx";
export function useChatComposerIsDragActive({
  allowUserAPIKey,
  callback14,
  canUseTemporaryChats,
  chatFeatures,
  closePanel,
  fallbackCharacter,
  fallbackModel,
  fileUploadMaxTokens,
  inert,
  keyboardShortcuts6,
  managed,
  messages,
  persisted,
  selectedMultimodelIDs,
  setFallbackCharacter,
  setFallbackModel,
  setIsTemporaryChat,
  setSelectedMultimodelIDs,
  setState3,
  state3,
}) {
  let callback15 = (fallbackCharacter2) => {
    setFallbackCharacter(fallbackCharacter2);
    !persisted &&
      canUseTemporaryChats &&
      fallbackCharacter2?.temporaryChatByDefault &&
      setIsTemporaryChat(true);
    let value6 = fallbackModel;
    if (
      fallbackCharacter2?.isEnforceDefaultModel &&
      fallbackCharacter2?.defaultModel
    ) {
      setFallbackModel((value6 = fallbackCharacter2.defaultModel));
      setSelectedMultimodelIDs([value6]);
    }
    callback14({
      model: value6,
      character: fallbackCharacter2,
    });
  };
  let callback16 = React.useCallback(
    (fallbackModel2) => {
      setFallbackModel(fallbackModel2);
      callback14({
        model: fallbackModel2,
        character: fallbackCharacter,
      });
    },
    [fallbackCharacter, callback14],
  );
  let options = {
    ...keyboardShortcuts,
    ...keyboardShortcuts6,
  };
  let { getRootProps, isDragActive } = useDropzone({
    onDrop: React.useCallback(
      (value6) =>
        chatComposerCallback(
          {
            fileUploadMaxTokens,
            setState3,
            state3,
          },
          value6,
        ),
      [state3, fileUploadMaxTokens],
    ),
    noClick: true,
    multiple: true,
    disabled: inert || !isChatFeatureEnabled("uploadDocument", chatFeatures),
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
    closePanel();
    requestAnimationFrame(() => callback17(true));
  }, [closePanel, callback17]);
  let isMissing5 = managed && !allowUserAPIKey;
  let isMissing6 = !isMissing5;
  let isMissing7 = !isMissing5;
  let message2 = messages[messages.length - 1];
  let matches7 = selectedMultimodelIDs.length > 1;
  let matches8 =
    matches7 &&
    message2 &&
    message2.type === "tm_multi_responses" &&
    !message2.primaryResponseID &&
    selectedMultimodelIDs.length === message2.responses.length &&
    Lodash.default.isEmpty(
      Lodash.default.xor(
        selectedMultimodelIDs,
        message2.responses.map((response2) => response2.model),
      ),
    );
  return {
    callback15,
    callback16,
    callback17,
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
    query,
    ref6,
    ref7,
    text6,
  };
}
