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
  allowUserAPIKey?: boolean;
  applyModelDefaults: (value: { model: string; character: Agent | null }) => void;
  canUseTemporaryChats: boolean;
  chatFeatures: Record<string, any> | null | undefined;
  closePanel: () => void;
  fallbackCharacter: Agent | null;
  fallbackModel: string;
  fileUploadMaxTokens: any;
  inert: boolean;
  customShortcuts: any;
  managed?: boolean;
  messages: Message[];
  persisted: boolean;
  selectedMultimodelIDs: string[];
  setFallbackCharacter: (value: Agent | null) => void;
  setFallbackModel: (value: string) => void;
  setIsTemporaryChat: (value: boolean) => void;
  setSelectedMultimodelIDs: (value: string[]) => void;
  setDraftAttachments: (value: any) => void;
  draftAttachments: any;
}) {
  const selectCharacter = (fallbackCharacter: Agent | null) => {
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
      (source: unknown[]) =>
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
  const textInputRef = useRef<HTMLTextAreaElement | null>(null);
  const composerAreaRef = useRef<HTMLDivElement | null>(null);
  const composerContainerRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useIsFirstRender();
  const textFieldRef = useRef(false);
  const router = useRouter();
  const query = router.query;
  const canShowMultiResponseInfo = isChatFeatureEnabled("communityPrompts", chatFeatures);
  const focusTextInput = useCallback((forceFocus?: boolean) => {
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
