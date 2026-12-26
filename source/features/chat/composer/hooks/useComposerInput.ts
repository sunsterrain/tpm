import type { ModelBranch } from "../../../../shared/types";
import type { Agent, Message } from "../../../../shared/types";
import { useCallback, useRef } from "react";
import { keyboardShortcuts } from "../../../settings/settingsDefaults.ts";
import { isWideViewport } from "../../../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { useDropzone } from "react-dropzone";
import { attachFiles } from "../actions/attachFiles.ts";
import { useLingui } from "@lingui/react";
import { useIsFirstRender } from "../../../../shared/hooks/InteractionHooks.ts";
import { useRouter } from "next/router";
import * as Lodash from "lodash";

export function useComposerInput({
  allowUserAPIKey,
  applyModelDefaults,
  canUseTemporaryChats,
  chatFeatures,
  closePanel,
  fallbackCharacter,
  fallbackModel,
  fileUploadMaxTokens,
  inert,
  customShortcuts,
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
}: {
  allowUserAPIKey: any;
  applyModelDefaults: any;
  canUseTemporaryChats: boolean;
  chatFeatures: any;
  closePanel: (...args: any[]) => any;
  fallbackCharacter: Agent;
  fallbackModel: string;
  fileUploadMaxTokens: any;
  inert: any;
  customShortcuts: any;
  managed: any;
  messages: Message[];
  persisted: boolean;
  selectedMultimodelIDs: string[];
  setFallbackCharacter: (value: any) => void;
  setFallbackModel: (value: any) => void;
  setIsTemporaryChat: (value: any) => void;
  setSelectedMultimodelIDs: (value: any) => void;
  setDraftAttachments: (value: any) => void;
  draftAttachments: any;
}) {
  const selectCharacter = (fallbackCharacter: Agent) => {
    setFallbackCharacter(fallbackCharacter);
    if (!persisted && canUseTemporaryChats && fallbackCharacter?.temporaryChatByDefault) {
      setIsTemporaryChat(true);
    }
    let activeModel = fallbackModel;
    if (fallbackCharacter?.isEnforceDefaultModel && fallbackCharacter?.defaultModel) {
      activeModel = fallbackCharacter.defaultModel;
      setFallbackModel(activeModel);
      setSelectedMultimodelIDs([activeModel]);
    }
    applyModelDefaults({
      model: activeModel,
      character: fallbackCharacter,
    });
  };
  const selectModel = useCallback(
    (fallbackModel: string) => {
      setFallbackModel(fallbackModel);
      applyModelDefaults({
        model: fallbackModel,
        character: fallbackCharacter,
      });
    },
    [fallbackCharacter, applyModelDefaults],
  );
  const shortcuts = {
    ...keyboardShortcuts,
    ...customShortcuts,
  };
  const { getRootProps, isDragActive } = useDropzone({
    onDrop: useCallback(
      (source: any) =>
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
  const textInputRef = useRef<any>(null);
  const composerAreaRef = useRef<any>(null);
  const composerContainerRef = useRef<any>(null);
  const isFirstRender = useIsFirstRender();
  const textFieldRef = useRef(false);
  const router = useRouter();
  const query = router.query;
  const canShowMultiResponseInfo = isChatFeatureEnabled("communityPrompts", chatFeatures);
  const focusTextInput = useCallback((forceFocus: any) => {
    if (forceFocus || isWideViewport()) {
      textInputRef.current?.focus();
    }
  }, []);
  const closePanelAndFocus = useCallback(() => {
    closePanel();
    requestAnimationFrame(() => focusTextInput(true));
  }, [closePanel, focusTextInput]);
  const usesManagedKeysOnly = managed && !allowUserAPIKey;
  const canUseOwnKeys = !usesManagedKeysOnly;
  const canUseOwnKeysInChat = !usesManagedKeysOnly;
  const lastMessage = messages[messages.length - 1];
  const isMultiModel = selectedMultimodelIDs.length > 1;
  const isMultiModelResponseShown =
    isMultiModel &&
    lastMessage &&
    lastMessage.type === "tm_multi_responses" &&
    !lastMessage.primaryResponseID &&
    selectedMultimodelIDs.length === lastMessage.responses!.length &&
    Lodash.default.isEmpty(
      Lodash.default.xor(
        selectedMultimodelIDs,
        lastMessage.responses!.map((response: ModelBranch) => response.model),
      ),
    );
  return {
    selectCharacter,
    selectModel,
    focusTextInput,
    composerAreaRef,
    composerContainerRef,
    getRootProps,
    closePanelAndFocus,
    i18n,
    canUseCommunityPrompts: canShowMultiResponseInfo,
    isDragActive,
    isFirstRender,
    usesManagedKeysOnly,
    canUseOwnKeys,
    canUseOwnKeysInChat,
    isMultiModel,
    isMultiModelResponseShown,
    lastMessage,
    options: shortcuts,
    query,
    textInputRef,
    textFieldRef,
    router,
  };
}
