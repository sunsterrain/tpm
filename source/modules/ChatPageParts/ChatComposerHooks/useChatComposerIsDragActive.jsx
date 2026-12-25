import { useCallback, useRef } from "react";
import {
  keyboardShortcuts,
  isChatFeatureEnabled,
  isWideViewport,
} from "../../ChatUtilities.jsx";
import { useDropzone } from "../../ChatPage.jsx";
import { attachFiles } from "../ChatComposerHandlers/attachFiles.jsx";
import { useLingui } from "@lingui/react";
import { useIsFirstRender } from "../../ui/InteractionHooks.jsx";
import { useRouter } from "next/router";
import * as Lodash from "lodash";
import "../../ui/MountEffectHook.jsx";
import "../ChatComposerHandlers/chatComposerMountEffect.jsx";
export function useChatComposerIsDragActive({
  allowUserAPIKey,
  applyModelDefaults,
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
  setDraftAttachments,
  draftAttachments,
}) {
  const selectCharacter = (fallbackCharacter) => {
    setFallbackCharacter(fallbackCharacter);
    if (
      !persisted &&
      canUseTemporaryChats &&
      fallbackCharacter?.temporaryChatByDefault
    ) {
      setIsTemporaryChat(true);
    }
    let fallbackModel2 = fallbackModel;
    if (
      fallbackCharacter?.isEnforceDefaultModel &&
      fallbackCharacter?.defaultModel
    ) {
      fallbackModel2 = fallbackCharacter.defaultModel;
      setFallbackModel(fallbackModel2);
      setSelectedMultimodelIDs([fallbackModel2]);
    }
    applyModelDefaults({
      model: fallbackModel2,
      character: fallbackCharacter,
    });
  };
  const selectModel = useCallback(
    (fallbackModel) => {
      setFallbackModel(fallbackModel);
      applyModelDefaults({
        model: fallbackModel,
        character: fallbackCharacter,
      });
    },
    [fallbackCharacter, applyModelDefaults],
  );
  const options = {
    ...keyboardShortcuts,
    ...keyboardShortcuts6,
  };
  const { getRootProps, isDragActive } = useDropzone({
    onDrop: useCallback(
      (source) =>
        attachFiles(
          {
            fileUploadMaxTokens,
            setDraftAttachments,
            draftAttachments,
          },
          source,
        ),
      [draftAttachments, fileUploadMaxTokens],
    ),
    noClick: true,
    multiple: true,
    disabled: inert || !isChatFeatureEnabled("uploadDocument", chatFeatures),
  });
  const { i18n } = useLingui();
  const textInputRef = useRef(null);
  const composerAreaRef = useRef(null);
  const composerContainerRef = useRef(null);
  const isFirstRender = useIsFirstRender();
  const textFieldRef = useRef(false);
  const router = useRouter();
  const query = router.query;
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "communityPrompts",
    chatFeatures,
  );
  const focusTextInput = useCallback((forceFocus) => {
    if (forceFocus || isWideViewport()) {
      textInputRef.current?.focus();
    }
  }, []);
  const handleClose = useCallback(() => {
    closePanel();
    requestAnimationFrame(() => focusTextInput(true));
  }, [closePanel, focusTextInput]);
  const usesManagedKeysOnly = managed && !allowUserAPIKey;
  const canUseOwnKeys = !usesManagedKeysOnly;
  const canUseOwnKeys2 = !usesManagedKeysOnly;
  const lastMessage = messages[messages.length - 1];
  const isMultiModel = selectedMultimodelIDs.length > 1;
  const isMultiModelResponseShown =
    isMultiModel &&
    lastMessage &&
    lastMessage.type === "tm_multi_responses" &&
    !lastMessage.primaryResponseID &&
    selectedMultimodelIDs.length === lastMessage.responses.length &&
    Lodash.default.isEmpty(
      Lodash.default.xor(
        selectedMultimodelIDs,
        lastMessage.responses.map((response) => response.model),
      ),
    );
  return {
    selectCharacter,
    selectModel,
    focusTextInput,
    composerAreaRef,
    composerContainerRef,
    getRootProps,
    handleClose,
    i18n,
    isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
    isDragActive,
    isFirstRender,
    usesManagedKeysOnly,
    canUseOwnKeys,
    canUseOwnKeysInChat: canUseOwnKeys2,
    isMultiModel,
    isMultiModelResponseShown,
    lastMessage,
    options,
    query,
    textInputRef,
    textFieldRef,
    router,
  };
}
