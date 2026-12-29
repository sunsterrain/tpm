import type { Composer, ComposerPage } from "../composerTypes.ts";
import { useMemo } from "react";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { chooseSideChatModel, chooseTitleModel } from "./modelChoice.ts";

/** Works out which models the chat, its titles and its side chats run on. */
export function useModelSelection({ composer, page }: { composer: Composer; page: ComposerPage }) {
  const { chatFeatures, orgModelSettings, useClientSideModel } = page;
  const { chatModel, composerInput, composerState, sideChatSettings, titleGenerationSettings } =
    composer;
  const { fallbackCharacter, getModelInfo, installedModels, modelInfo } = chatModel;
  const { selectCharacter, usesManagedKeysOnly } = composerInput;

  const availability = { installedModels, orgModelSettings };
  const showModelPicker =
    isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
    isChatFeatureEnabled("modelSettings", chatFeatures);
  const titleModel = chooseTitleModel({
    currentModel: modelInfo,
    preferredModel: getModelInfo(
      composerState.metadata?.chatTitleGenerationModel || titleGenerationSettings?.model,
    ),
    cheapFallback: getModelInfo(modelInfo.fastCheapFallback!),
    usesManagedKeysOnly,
    availability,
  });
  const sideChatModel = chooseSideChatModel({
    currentModel: modelInfo,
    preferredModel: getModelInfo(sideChatSettings?.model),
    canChooseModel: showModelPicker,
    usesManagedKeysOnly,
    availability,
  });
  const isTextToSpeechEnabled = useMemo(
    () =>
      isChatFeatureEnabled("textToSpeech", chatFeatures) &&
      fallbackCharacter?.speechSettings?.speechSource !== "disabled",
    [chatFeatures, fallbackCharacter],
  );
  const clearCharacter = async () => {
    selectCharacter(null);
  };

  return {
    clearCharacter,
    clientSideModel: useClientSideModel || !!chatModel.activeCustomModel,
    isTextToSpeechEnabled,
    showModelPicker,
    sideChatModel,
    titleModel,
  };
}
