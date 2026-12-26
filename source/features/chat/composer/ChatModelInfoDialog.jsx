import { Text } from "../../../shared/ui/Text.jsx";
import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useChatPanels,
} from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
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
                <CenteredRow gap="2">
                  <div>
                    <ModelAndProviderIcons
                      size="medium"
                      model={modelInfoDialogModel}
                      defaultURL={activeBotAvatarURL}
                    />
                  </div>
                  <div>
                    <Stack textSize="base" weight="semibold">
                      {modelInfo.title}
                    </Stack>
                    <Text as="div" scale="xs" tone="captionGray">
                      {modelInfo.modelID}
                    </Text>
                  </div>
                </CenteredRow>
                <Stack mt="4">{modelInfo?.details}</Stack>
              </div>
            ) : (
              <div>
                {customBrandSection ? (
                  customBrandSection()
                ) : (
                  <Stack textAlign="center">
                    <Trans id="INI7x0" /* No information available */ />
                  </Stack>
                )}
              </div>
            )}
          </div>
        )
      ) : null}
    </AppDialog>
  );
}
