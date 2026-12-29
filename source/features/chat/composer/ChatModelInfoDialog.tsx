import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useChatPanels,
} from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";

import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { Trans } from "@lingui/react";

export function ChatModelInfoDialog() {
  const { allPlugins, chatFeatures, customBrandSection } = useWorkspaceOptions();
  const { canUseTemporaryChats } = useChatSession();
  const { fallbackCharacter, getModelInfo, responseModels, memories, activeBotAvatarURL } =
    useComposerModel();
  const { modelInfoDialogModel, setModelInfoDialogModel } = useChatPanels();

  const modelInfo = modelInfoDialogModel ? getModelInfo(modelInfoDialogModel) : undefined;
  return (
    <AppDialog
      data-element-id="chat-model-info-dialog"
      open={!!modelInfoDialogModel}
      setOpen={setModelInfoDialogModel}
      size={fallbackCharacter ? "lg" : undefined}
    >
      {modelInfoDialogModel ? (
        fallbackCharacter ? (
          <CurrentCharacter
            character={fallbackCharacter}
            installedPlugins={allPlugins}
            responseModels={responseModels}
            allowChange={false}
            showDetails={true}
            modelTitle={getModelInfo(fallbackCharacter.defaultModel)?.title}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={memories}
            canUseTemporaryChats={canUseTemporaryChats}
          />
        ) : (
          <div>
            {modelInfo && isChatFeatureEnabled("modelSettings", chatFeatures) ? (
              <div>
                <div className="flex items-center justify-center gap-2">
                  <div>
                    <ModelAndProviderIcons
                      size="medium"
                      model={modelInfoDialogModel}
                      defaultURL={activeBotAvatarURL}
                    />
                  </div>
                  <div>
                    <div className="text-base font-semibold">{modelInfo.title}</div>
                    <div className="text-xs text-gray-500">{modelInfo.modelID}</div>
                  </div>
                </div>
                <div className="mt-4">{modelInfo?.details}</div>
              </div>
            ) : (
              <div>
                {customBrandSection ? (
                  customBrandSection()
                ) : (
                  <div className="text-center">
                    <Trans id="No information available" />
                  </div>
                )}
              </div>
            )}
          </div>
        )
      ) : null}
    </AppDialog>
  );
}
